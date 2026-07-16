import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import "dotenv/config";

// Lazy initialize Gemini client with proper User-Agent header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Resilient helper with exponential backoff and dynamic fallback model list
async function generateContentWithFallback(
  ai: any,
  params: { contents: any; config: any }
): Promise<any> {
  const models = ["gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-flash-latest"];
  let lastError: any = null;

  for (const model of models) {
    let retries = 2; // Retry twice per model for general load issues
    let delayMs = 1000;
    const backoffFactor = 2;

    while (retries >= 0) {
      try {
        console.log(`[PolicyAI] Attempting generation using model: ${model} (Retries remaining: ${retries})`);
        const result = await ai.models.generateContent({
          model,
          contents: params.contents,
          config: params.config,
        });
        return result;
      } catch (error: any) {
        lastError = error;
        const errorStr = String(error?.message || error || "").toLowerCase();

        const isRateLimit =
          error?.status === "RESOURCE_EXHAUSTED" ||
          error?.statusCode === 429 ||
          errorStr.includes("429") ||
          errorStr.includes("quota") ||
          errorStr.includes("exhausted");

        const isTransient =
          error?.status === "UNAVAILABLE" ||
          error?.statusCode === 503 ||
          errorStr.includes("503") ||
          errorStr.includes("demand") ||
          errorStr.includes("unavailable") ||
          errorStr.includes("busy");

        if (isRateLimit) {
          console.log(
            `[PolicyAI Info] Model "${model}" hit a rate/quota boundary. Auto-switching to next model in sequence...`
          );
          break; // Break the retries loop for the current model, moving to the next model immediately
        } else if (retries > 0 && isTransient) {
          console.log(
            `[PolicyAI Info] Model "${model}" busy/temporarily loaded. Re-routing in ${delayMs}ms...`
          );
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          delayMs *= backoffFactor;
          retries--;
        } else {
          console.log(
            `[PolicyAI Info] Model "${model}" completed attempt cycle. Moving to secondary processor...`
          );
          break; // Break the inner loop to try the next model
        }
      }
    }
  }

  // All models failed, throw the last received error
  throw lastError;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Increase payload limit for base64 PDFs
  app.use(express.json({ limit: "25mb" }));

  // Primary Endpoint: Policy Analysis
  app.post("/api/analyze", async (req, res) => {
    try {
      const { fileData, fileName } = req.body;

      if (!fileData) {
        return res.status(400).json({ error: "Missing policy document data" });
      }

      const ai = getGeminiClient();

      // Prepare PDF for Gemini
      const pdfPart = {
        inlineData: {
          mimeType: "application/pdf",
          data: fileData, // Base64 string
        },
      };

      const systemInstruction = `You are PolicyAI, an elite, highly precise insurance policy analyst and consumer advocate.
Your goal is to translate complex insurance policies into simple, clear, everyday English so that a person without any legal or insurance background can understand it completely.

Guidelines:
1. Provide a comprehensive, highly detailed, and thoroughly descriptive Executive Summary to give the user a clear high-level understanding of the policy, while keeping the bullet points in other sections brief, punchy, and highly scannable.
2. Be fully objective. NEVER invent information or make assumptions. If some information is not mentioned in the policy (e.g. waiting periods are not listed, or deductibles are not specified), clearly output "Not specified in the policy" or "Not found" or "Not specified".
3. Translate all industry jargon (e.g., co-insurance, out-of-pocket maximums, riders) into clear, friendly explanations.
4. Identify any hidden risks, gotchas, or red flags (e.g., pre-existing condition exclusions, hidden service limits, tricky cancellation policies).
5. VALIDATION: If the uploaded document is NOT an insurance policy document (e.g. it is a resume, a recipe, an unrelated image, or random text), set the "policyType" in the meta object to "INVALID_POLICY" and explain this in the "executiveSummary".

Response Schema fields:
- meta: Type of policy, insurance provider, coverage period, policyholder/owner name, policy number, and premium cost/frequency.
- executiveSummary: Comprehensive, in-depth high-level overview and description of the policy, its coverage breadth, key details, and general purpose.
- covers: Main covered items/scenarios.
- doesNotCover: Main exclusions/uncovered items.
- waitingPeriods: Waiting periods before coverage kicks in.
- claimLimits: Maximum payout per event/year.
- deductibles: Out-of-pocket costs required first.
- importantConditions: Important policyholder obligations.
- hiddenRisks: Tricky clauses or hidden red flags.
- beforeClaim: Checklist of what to do right before making a claim.
- overallVerdict: Visual rating score out of 10, verdict title, and concise explanation.`;

      const response = await generateContentWithFallback(ai, {
        contents: {
          parts: [
            pdfPart,
            {
              text: `Analyze this insurance policy document and provide a simple, trustworthy, clear breakdown. Adhere strictly to the requested JSON response schema.`,
            },
          ],
        },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              meta: {
                type: Type.OBJECT,
                properties: {
                  policyType: {
                    type: Type.STRING,
                    description: "The type of insurance (e.g., 'Health Insurance', 'Auto Insurance', 'Pet Insurance', 'Homeowners Insurance'). Set to 'INVALID_POLICY' if the document is not an insurance policy.",
                  },
                  insurer: {
                    type: Type.STRING,
                    description: "The name of the insurance company or provider.",
                  },
                  coveragePeriod: {
                    type: Type.STRING,
                    description: "The duration of the coverage (e.g., '12 Months', 'Monthly', 'Not specified').",
                  },
                  ownerName: {
                    type: Type.STRING,
                    description: "The full name of the policyholder or owner listed in the policy. If not found, write 'Not specified' or 'Not found'.",
                  },
                  policyNumber: {
                    type: Type.STRING,
                    description: "The specific policy number or account identifier. If not found, write 'Not specified' or 'Not found'.",
                  },
                  premiumAmount: {
                    type: Type.STRING,
                    description: "The premium cost and payment frequency (e.g., '$85 / Month', 'Not specified').",
                  },
                },
                required: ["policyType", "insurer", "coveragePeriod", "ownerName", "policyNumber", "premiumAmount"],
              },
              executiveSummary: {
                type: Type.STRING,
                description: "A highly comprehensive, thorough, and descriptive executive summary of the policy. It must describe in detail what this policy is about, its target audience/assets, its primary coverage level, general suitability, and key highlights or structural terms the policyholder should immediately understand. Aim for a rich, friendly 4-7 sentence description that serves as a highly informative, complete, standalone policy overview.",
              },
              covers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 3-5 main things covered in plain English.",
              },
              doesNotCover: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "List of 3-5 major exclusions or gotchas that are NOT covered.",
              },
              waitingPeriods: {
                type: Type.STRING,
                description: "Any waiting periods. Use simple words. If none, write 'No waiting period specified'.",
              },
              claimLimits: {
                type: Type.STRING,
                description: "Payout caps, co-insurance limits, or annual maximums.",
              },
              deductibles: {
                type: Type.STRING,
                description: "The deductible amount the user must pay first.",
              },
              importantConditions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2-4 key requirements to keep the policy active or to avoid claim denial.",
              },
              hiddenRisks: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2-4 hidden terms, subtle wording limitations, or red flags.",
              },
              beforeClaim: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "2-4 action steps to take before submitting a claim (e.g. photos, pre-authorization).",
              },
              overallVerdict: {
                type: Type.OBJECT,
                properties: {
                  score: {
                    type: Type.INTEGER,
                    description: "A fairness score from 1 (very bad/restrictive) to 10 (very fair/friendly).",
                  },
                  verdict: {
                    type: Type.STRING,
                    description: "A short verdict label (e.g., 'Standard but Restrictive', 'Highly Favorable', 'Tricky Exclusions').",
                  },
                  explanation: {
                    type: Type.STRING,
                    description: "A clear, simple justification of the score and final advice.",
                  },
                },
                required: ["score", "verdict", "explanation"],
              },
            },
            required: [
              "meta",
              "executiveSummary",
              "covers",
              "doesNotCover",
              "waitingPeriods",
              "claimLimits",
              "deductibles",
              "importantConditions",
              "hiddenRisks",
              "beforeClaim",
              "overallVerdict",
            ],
          },
        },
      });
 
      const reportData = JSON.parse(response.text || "{}");
      return res.json(reportData);
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      const errorStr = String(error?.message || error || "").toLowerCase();
      const isTransient =
        error?.status === "UNAVAILABLE" ||
        error?.status === "RESOURCE_EXHAUSTED" ||
        error?.statusCode === 503 ||
        error?.statusCode === 429 ||
        errorStr.includes("503") ||
        errorStr.includes("429") ||
        errorStr.includes("demand") ||
        errorStr.includes("unavailable") ||
        errorStr.includes("exhausted") ||
        errorStr.includes("busy");

      if (isTransient) {
        return res.status(503).json({
          error: "The AI service is currently experiencing very high demand. This is usually temporary. Please try submitting your policy again in a few moments.",
          details: error?.message || error,
        });
      }

      return res.status(500).json({
        error: "Failed to analyze policy document. Please make sure it's a readable, valid PDF.",
        details: error?.message || error,
      });
    }
  });

  // Vite Middleware Integration for Dev / Static Serving for Prod
  if (process.env.NODE_ENV !== "production") {
    // Dynamic import for vite to keep it strictly out of production build paths
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
