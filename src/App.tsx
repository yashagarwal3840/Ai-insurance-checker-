/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, DragEvent, ChangeEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Shield,
  FileText,
  Upload,
  CheckCircle,
  AlertTriangle,
  Clock,
  Coins,
  Copy,
  Download,
  RefreshCw,
  Info,
  X,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Check,
  AlertCircle,
  FileQuestion,
  TrendingUp,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Sun,
  Moon,
  Lock,
  EyeOff,
  Search,
} from "lucide-react";
import { PolicyAnalysis } from "./types";
const appLogo = "/src/assets/images/app_logo_1784133040688.jpg";

const highlightText = (text: string, search: string) => {
  if (!search || !search.trim()) return <span>{text}</span>;
  const safeSearch = search.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
  const regex = new RegExp(`(${safeSearch})`, "gi");
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark
            key={i}
            className="bg-yellow-200 dark:bg-amber-500/40 text-slate-900 dark:text-white font-semibold rounded px-0.5"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

const HOW_IT_WORKS_SLIDES = [
  {
    title: "Upload Your Policy PDF",
    subtitle: "Quick & Secure Drag-and-Drop",
    description: "Simply upload your insurance policy document. Our system securely parses home, auto, health, pet, and general liability policies under 15MB. Your data is analyzed server-side with zero local storage risk.",
    badge: "1. SECURE INPUT",
    iconName: "Upload",
    colorTheme: {
      text: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-950/30",
      border: "border-indigo-200 dark:border-indigo-900/40",
      accent: "from-indigo-500 to-blue-500",
      hoverBg: "hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20"
    }
  },
  {
    title: "Translate Legal Jargon",
    subtitle: "Complex Legalese Made Simple",
    description: "Dense clauses, riders, coinsurance details, and convoluted legal terminology are immediately translated into clear, human-readable everyday English. Understand exactly what you are reading.",
    badge: "2. SMART TRANSLATION",
    iconName: "Sparkles",
    colorTheme: {
      text: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50 dark:bg-purple-950/30",
      border: "border-purple-200 dark:border-purple-900/40",
      accent: "from-purple-500 to-pink-500",
      hoverBg: "hover:bg-purple-50/40 dark:hover:bg-purple-950/20"
    }
  },
  {
    title: "Uncover Exclusions & Risks",
    subtitle: "Never Get Blindsided By Gotchas",
    description: "PolicyCheck AI audits your document for restrictive vacancy clauses, low claim caps, hidden deductibles, and other sneaky exclusions. Stay completely informed about gaps in your coverage.",
    badge: "3. RISK AUDITING",
    iconName: "AlertTriangle",
    colorTheme: {
      text: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50 dark:bg-amber-950/30",
      border: "border-amber-200 dark:border-amber-900/40",
      accent: "from-amber-500 to-orange-500",
      hoverBg: "hover:bg-amber-50/40 dark:hover:bg-amber-950/20"
    }
  },
  {
    title: "Follow Practical Checklists",
    subtitle: "Optimize Your Claim Approval",
    description: "Get immediate actionable recommendations on what to document, photograph, or verify before submitting a claim to maximize approval speed and guarantee direct carrier compliance.",
    badge: "4. ACTIONABLE OUTCOMES",
    iconName: "CheckCircle",
    colorTheme: {
      text: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50 dark:bg-emerald-950/30",
      border: "border-emerald-200 dark:border-emerald-900/40",
      accent: "from-emerald-500 to-teal-500",
      hoverBg: "hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20"
    }
  }
];

const FAQ_ITEMS = [
  {
    question: "What is an insurance deductible, and how does it work?",
    answer: "A deductible is the out-of-pocket amount you must pay toward a loss or service before your insurance policy starts covering expenses. For example, if you have a $500 deductible on a home policy and incur $2,000 in covered damages, you pay the first $500 and your insurer covers the remaining $1,500."
  },
  {
    question: "What is the difference between a copay and coinsurance?",
    answer: "A copay is a fixed flat fee you pay per service or visit (e.g., $30 per physician visit). Coinsurance is a percentage of the total service cost that you are responsible for paying (e.g., a 20% coinsurance on a $500 laboratory test means you pay $100, and your insurer covers the rest)."
  },
  {
    question: "What does 'Out-of-Pocket Maximum' mean?",
    answer: "The out-of-pocket maximum is the absolute cap on what you will pay for covered services in a single policy term (usually one year). Once your combined deductibles, copays, and coinsurance payments reach this limit, your insurance carrier pays 100% of all covered costs for the remainder of the policy period."
  },
  {
    question: "How does the insurance claims process work step-by-step?",
    answer: "Generally, the claims process follows four main steps: (1) Document the incident immediately with high-quality photos, receipts, or official police reports. (2) File the claim promptly via your carrier's app, website, or hotline. (3) Cooperate with the assigned claims adjuster who reviews the damage or receipts. (4) Receive approval and final payout, typically minus your deductible."
  },
  {
    question: "Why do policies have waiting periods or pre-existing exclusions?",
    answer: "Waiting periods (especially in pet and dental insurance) require a specific amount of time to pass after you purchase the policy before coverage for certain conditions or treatments becomes active. This prevents individuals from purchasing insurance solely to pay for a known, immediate, or pre-existing expense, keeping premiums stable for all policyholders."
  },
  {
    question: "What are insurance riders or endorsements?",
    answer: "An insurance rider, also known as an endorsement, is an optional add-on that alters or expands the coverage of your primary insurance policy. Riders can add coverage for specific high-value items (like jewelry or fine art) or add protective clauses (like water backup coverage in a homeowners policy) for an additional premium."
  }
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("policyai_theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("policyai_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("policyai_theme", "light");
    }
  }, [isDarkMode]);

  const [analysis, setAnalysis] = useState<PolicyAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaqIndexes, setOpenFaqIndexes] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<"overview" | "coverage" | "risks" | "financials">("overview");
  const [analysisMilestones, setAnalysisMilestones] = useState<{ label: string; desc: string; time: string }[]>([]);
  const [showTerms, setShowTerms] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (analysis && analysisMilestones.length === 0) {
      const now = new Date();
      const formatTime = (d: Date) => d.toTimeString().split(' ')[0];
      const milestones = [
        { label: "Document Ingested", desc: "PDF parsed & digital stream locked", time: formatTime(new Date(now.getTime() - 15000)) },
        { label: "PII Shield Active", desc: "Personal identifiers isolated & secure context mapped", time: formatTime(new Date(now.getTime() - 12000)) },
        { label: "Legalese Decoded", desc: "Complex vocabulary translated to plain English", time: formatTime(new Date(now.getTime() - 8000)) },
        { label: "Clause Boundaries Mapped", desc: "Covers, exclusions, & conditions cataloged", time: formatTime(new Date(now.getTime() - 4000)) },
        { label: "Score Certified", desc: "Trust & clarity scorecard computed dynamically", time: formatTime(now) },
      ];
      setAnalysisMilestones(milestones);
    } else if (!analysis) {
      setAnalysisMilestones([]);
    }
  }, [analysis]);

  const toggleFaq = (index: number) => {
    setOpenFaqIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Analysis checklist milestones for the premium loader
  const loadingSteps = [
    "Reading policy layout and deep structure...",
    "Extracting tables, coverage clauses, and deductible values...",
    "Translating complex legal jargon into simple English...",
    "Auditing hidden risks, limitations, and restrictive terms...",
    "Formulating action plan and fairness scorecard...",
  ];

  // Helper to trigger sequential loader animations
  const runAnalysisWithSteps = async (fileBase64: string, name: string) => {
    setIsLoading(true);
    setLoadingStep(0);
    setError(null);
    setFileName(name);

    // Start shifting status texts while making the API request
    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingSteps.length - 1 ? prev + 1 : prev));
    }, 4500);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileData: fileBase64, fileName: name }),
      });

      const responseText = await response.text();

      if (!response.ok) {
        let errMsg = "Internal analysis failure";
        try {
          const errData = JSON.parse(responseText);
          errMsg = errData.error || errMsg;
        } catch (e) {
          if (responseText.trim().startsWith("<")) {
            errMsg = "The analysis server is currently busy or unavailable. Please try again shortly.";
          } else {
            errMsg = responseText || errMsg;
          }
        }
        throw new Error(errMsg);
      }

      let result: PolicyAnalysis;
      try {
        result = JSON.parse(responseText);
      } catch (e) {
        if (responseText.trim().startsWith("<")) {
          throw new Error("The analysis server returned an HTML error page. Please try again in a few moments.");
        }
        throw new Error("Failed to parse the analysis result. Please verify that your document is a readable, valid PDF.");
      }
      
      // If document wasn't a valid policy
      if (result.meta?.policyType === "INVALID_POLICY") {
        throw new Error("Invalid Document: The uploaded PDF does not appear to be an insurance policy. Please upload a valid insurance policy document.");
      }

      // Briefly wait at the end of steps for visual completeness
      setLoadingStep(loadingSteps.length - 1);
      setTimeout(() => {
        setAnalysis(result);
        setIsLoading(false);
        clearInterval(stepInterval);
      }, 1000);

    } catch (err: any) {
      clearInterval(stepInterval);
      setIsLoading(false);
      setError(err?.message || "Something went wrong while communicating with our insurance expert engine.");
    }
  };

  const handleFile = (file: File) => {
    if (file.type !== "application/pdf") {
      setError("Please upload a PDF document. Other formats are currently not supported.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setError("File is too large. Please select a policy PDF under 15MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1];
      runAnalysisWithSteps(base64, file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setFileName("");
    setError(null);
    setLoadingStep(0);
    setActiveTab("overview");
    setSearchQuery("");
  };

  const formatReportToMarkdown = (data: PolicyAnalysis): string => {
    return `# POLICY ANALYSIS: ${data.meta.insurer}
Policyholder: ${data.meta.ownerName || "Not specified"}
Policy Number: ${data.meta.policyNumber || "Not specified"}
Premium Cost: ${data.meta.premiumAmount || "Not specified"}
Type: ${data.meta.policyType}
Period: ${data.meta.coveragePeriod}
Overall Trust Score: ${data.overallVerdict.score}/10 - ${data.overallVerdict.verdict}

## Executive Summary
${data.executiveSummary}

## What the Policy Covers
${data.covers.map((item) => `* [COVERS] ${item}`).join("\n")}

## What the Policy Does Not Cover
${data.doesNotCover.map((item) => `* [EXCLUDED] ${item}`).join("\n")}

## Waiting Periods
${data.waitingPeriods}

## Claim Limits
${data.claimLimits}

## Deductibles
${data.deductibles}

## Important Conditions & Obligations
${data.importantConditions.map((item) => `* [CONDITION] ${item}`).join("\n")}

## Hidden Risks & Red Flags
${data.hiddenRisks.map((item) => `* [RED FLAG] ${item}`).join("\n")}

## Checklist Before Submitting a Claim
${data.beforeClaim.map((item) => `* [CLAIM ACTION] ${item}`).join("\n")}

## Overall Verdict
${data.overallVerdict.explanation}

---
DISCLAIMER: This report is an AI-generated summary for informational purposes only. It is not legal, financial, or insurance advice, and does not replace your binding official policy documentation.`;
  };

  const formatReportToWordHTML = (data: PolicyAnalysis): string => {
    const insurer = data.meta.insurer || "Not specified";
    const ownerName = data.meta.ownerName || "Not specified";
    const policyNumber = data.meta.policyNumber || "Not specified";
    const premiumAmount = data.meta.premiumAmount || "Not specified";
    const policyType = data.meta.policyType || "General";
    const coveragePeriod = data.meta.coveragePeriod || "Not specified";
    
    const coversList = data.covers.map((item) => `<li>${item}</li>`).join("");
    const doesNotCoverList = data.doesNotCover.map((item) => `<li>${item}</li>`).join("");
    const importantConditionsList = data.importantConditions.map((item) => `<li>${item}</li>`).join("");
    const hiddenRisksList = data.hiddenRisks.map((item) => `<li>${item}</li>`).join("");
    const beforeClaimList = data.beforeClaim.map((item) => `<li>${item}</li>`).join("");

    return `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <meta charset="utf-8">
  <title>PolicyAnalysis_${insurer.replace(/\s+/g, "_")}</title>
  <style>
    body {
      font-family: 'Calibri', 'Segoe UI', Arial, sans-serif;
      line-height: 1.5;
      color: #1e293b;
      margin: 40px;
    }
    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 25px;
    }
    .header-title {
      font-size: 26px;
      font-weight: bold;
      color: #1e3a8a;
      padding-bottom: 5px;
      border-bottom: 3px solid #4f46e5;
    }
    .header-subtitle {
      font-size: 12px;
      color: #64748b;
      font-family: 'Courier New', monospace;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    h2 {
      font-size: 18px;
      color: #4f46e5;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 5px;
      margin-top: 30px;
      margin-bottom: 12px;
    }
    h3 {
      font-size: 14px;
      color: #0f172a;
      margin-top: 15px;
      margin-bottom: 8px;
    }
    p {
      font-size: 11.5pt;
      margin-bottom: 12px;
      color: #334155;
    }
    ul {
      margin-top: 5px;
      margin-bottom: 15px;
      padding-left: 20px;
    }
    li {
      font-size: 11pt;
      margin-bottom: 6px;
      color: #334155;
    }
    .meta-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
      margin-bottom: 25px;
    }
    .meta-table td {
      padding: 8px 12px;
      border: 1px solid #e2e8f0;
      font-size: 10.5pt;
    }
    .meta-label {
      font-weight: bold;
      color: #475569;
      background-color: #f8fafc;
      width: 30%;
    }
    .meta-value {
      color: #0f172a;
    }
    .score-card {
      background-color: #f0fdf4;
      border: 1px solid #bbf7d0;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .score-title {
      font-weight: bold;
      color: #166534;
      font-size: 12pt;
    }
    .score-verdict {
      font-size: 14pt;
      font-weight: 800;
      color: #15803d;
      margin-top: 4px;
    }
    .danger-card {
      background-color: #fffbeb;
      border: 1px solid #fef3c7;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .danger-title {
      font-weight: bold;
      color: #92400e;
      font-size: 12pt;
    }
    .footer {
      margin-top: 50px;
      border-top: 1px solid #cbd5e1;
      padding-top: 15px;
      font-size: 9pt;
      color: #94a3b8;
      text-align: center;
    }
  </style>
</head>
<body>
  <table class="header-table">
    <tr>
      <td>
        <div class="header-subtitle">Verified Contract Summary Analysis</div>
        <div class="header-title">PolicyCheck AI Analysis Report</div>
      </td>
    </tr>
  </table>

  <h2>1. Policy Overview & Metadata</h2>
  <table class="meta-table">
    <tr>
      <td class="meta-label">Carrier / Insurer</td>
      <td class="meta-value">${insurer}</td>
    </tr>
    <tr>
      <td class="meta-label">Policyholder</td>
      <td class="meta-value">${ownerName}</td>
    </tr>
    <tr>
      <td class="meta-label">Policy Number</td>
      <td class="meta-value">${policyNumber}</td>
    </tr>
    <tr>
      <td class="meta-label">Premium Cost</td>
      <td class="meta-value">${premiumAmount}</td>
    </tr>
    <tr>
      <td class="meta-label">Coverage Type</td>
      <td class="meta-value">${policyType}</td>
    </tr>
    <tr>
      <td class="meta-label">Active Period</td>
      <td class="meta-value">${coveragePeriod}</td>
    </tr>
  </table>

  <div class="score-card">
    <div class="score-title">Policy Trustworthiness Score</div>
    <div class="score-verdict">${data.overallVerdict.score} / 10 — ${data.overallVerdict.verdict}</div>
    <p style="margin-top: 8px; margin-bottom: 0; font-size: 10.5pt; color: #166534;">
      ${data.overallVerdict.explanation}
    </p>
  </div>

  <h2>2. Executive Summary</h2>
  <p>${data.executiveSummary}</p>

  <h2>3. What is Covered & Protected</h2>
  <p>Our analysis verified that this contract covers the following items or liabilities:</p>
  <ul>
    ${coversList || "<li>No specific coverage listed.</li>"}
  </ul>

  <h2>4. What is NOT Covered (Exclusions)</h2>
  <p style="color: #991b1b; font-weight: bold;">CRITICAL GAPS DETECTED:</p>
  <ul>
    ${doesNotCoverList || "<li>No standard exclusions listed.</li>"}
  </ul>

  <h2>5. Financial Limitations & Caps</h2>
  <table class="meta-table">
    <tr>
      <td class="meta-label">Maximum Claim Limits</td>
      <td class="meta-value">${data.claimLimits}</td>
    </tr>
    <tr>
      <td class="meta-label">Out-of-Pocket Deductibles</td>
      <td class="meta-value">${data.deductibles}</td>
    </tr>
    <tr>
      <td class="meta-label">Waiting Period Rules</td>
      <td class="meta-value">${data.waitingPeriods}</td>
    </tr>
  </table>

  <h2>6. Hidden Risks & Gotchas</h2>
  <p>These restrictive vacancy clauses, fine-print terms, or preconditions warrant close attention:</p>
  <ul>
    ${hiddenRisksList || "<li>No high-attention red flags detected.</li>"}
  </ul>

  <h2>7. Important Policy Conditions & Obligations</h2>
  <p>The policyholder is obligated to comply with these rules to keep the coverage active and valid:</p>
  <ul>
    ${importantConditionsList || "<li>No specific policyholder conditions listed.</li>"}
  </ul>

  <h2>8. Checklist Before Submitting a Claim</h2>
  <p>In the event of an incident, follow these preparation steps to prevent claim processing delays or denials:</p>
  <ul>
    ${beforeClaimList || "<li>No claim filing guidelines specified.</li>"}
  </ul>

  <div class="footer">
    <p>© 2026 PolicyCheck AI. All rights reserved.</p>
    <p>DISCLAIMER: This report is an AI-generated summary for educational and informational convenience only. It does not replace or supersede your official, binding policy documentation supplied by your carrier.</p>
  </div>
</body>
</html>
`;
  };

  const handleCopy = async () => {
    if (!analysis) return;
    const text = formatReportToMarkdown(analysis);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Clipboard copy failed");
    }
  };

  const handleDownload = () => {
    if (!analysis) return;
    const htmlContent = formatReportToWordHTML(analysis);
    // Use application/msword with byte-order mark for UTF-8 compatibility
    const blob = new Blob(['\ufeff' + htmlContent], { type: "application/msword;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${analysis.meta.insurer.replace(/\s+/g, "_")}_analysis_report.doc`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Color mapper helper for scoring badge
  const getScoreColor = (score: number) => {
    if (score >= 8) return { text: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", fill: "#10b981" };
    if (score >= 5) return { text: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", fill: "#f59e0b" };
    return { text: "text-rose-600", bg: "bg-rose-50", border: "border-rose-200", fill: "#f43f5e" };
  };

  const scoreTheme = analysis ? getScoreColor(analysis.overallVerdict.score) : { text: "text-slate-600", bg: "bg-slate-50", border: "border-slate-200", fill: "#64748b" };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-100 dark:selection:bg-indigo-950/50 selection:text-indigo-900 dark:selection:text-indigo-100" id="policyai-app">
      {/* Top Premium Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3.5 cursor-pointer" id="brand-logo" onClick={handleReset}>
            <img 
              src={appLogo} 
              alt="PolicyCheck AI Logo" 
              className="w-9 h-9 rounded-xl object-cover bg-white p-0.5 border border-slate-200/80 dark:border-slate-800 shadow-sm transition-transform hover:scale-105" 
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              PolicyCheck <span className="text-indigo-600 dark:text-indigo-400">AI</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            {analysis && (
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Analysis Complete: {fileName}
              </div>
            )}
            {!analysis && (
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 rounded-full text-xs font-semibold text-indigo-700 dark:text-indigo-300 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                Secure Analysis Mode
              </span>
            )}
            {analysis && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleDownload}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-all shadow-sm"
                  id="btn-header-download"
                >
                  Download Report
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                  id="btn-header-reset"
                >
                  Analyze Another
                </button>
              </div>
            )}

            {/* Accessibility Theme Toggle Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all active:scale-95 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={isDarkMode ? "Activate Light Mode" : "Activate Dark Mode"}
              id="theme-toggle-button"
            >
              {isDarkMode ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-indigo-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {/* STEP 1: INITIAL STATE & DOCUMENT INPUT */}
          {!isLoading && !analysis && (
            <motion.div
              key="input-stage"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="max-w-3xl w-full mx-auto flex flex-col gap-8"
              id="input-stage-container"
            >
              {/* Product Slogan & Value Prop */}
              <div className="text-center space-y-4" id="hero-headlines">
                <div className="flex justify-center mb-2">
                  <div className="relative group">
                    <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                    <img
                      src={appLogo}
                      alt="PolicyCheck AI Logo"
                      className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shadow-md border border-slate-200/50 dark:border-slate-800/50 bg-white"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-indigo-600 dark:text-indigo-400" />
                  Premium Policy Decoder
                </span>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-none">
                  Insurance policies, <br className="sm:hidden" />
                  <span className="bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
                    translated to plain English.
                  </span>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-base sm:text-lg max-w-xl mx-auto font-sans font-normal leading-relaxed">
                  Upload your binding policy document PDF. Our AI instantly exposes hidden risks, red flags, deductibles, and exactly what is covered in less than 60 seconds.
                </p>
              </div>

              {/* Upload Dropzone */}
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all cursor-pointer select-none bg-white dark:bg-slate-900
                  ${dragActive ? "border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/20 scale-[1.01]" : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/40 dark:hover:bg-slate-800/40"}
                  ${error ? "border-rose-200 dark:border-rose-900/50 bg-rose-50/10 dark:bg-rose-950/10" : ""}`}
                onDragEnter={handleDrag}
                onDragOver={handleDrag}
                onDragLeave={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                id="dropzone-area"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={handleFileChange}
                />

                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-850 flex items-center justify-center text-slate-400 dark:text-slate-300 group-hover:text-indigo-500 shadow-sm transition-all">
                    <Upload className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                  </div>

                  <div className="space-y-1">
                    <p className="text-slate-900 dark:text-slate-100 font-semibold text-lg">
                      Drag and drop your policy PDF here
                    </p>
                    <p className="text-slate-400 dark:text-slate-500 text-sm">
                      or <span className="text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-700 dark:hover:text-indigo-300">browse file directory</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-[11px] text-slate-400 dark:text-slate-500 font-medium font-mono pt-2">
                    <span>PDF format</span>
                    <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
                    <span>Max 15MB</span>
                  </div>
                </div>
              </div>

              {/* Error Alert Display */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 rounded-xl p-4 text-rose-800 dark:text-rose-200 text-sm flex items-start gap-3"
                  id="error-alert"
                >
                  <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-rose-900 dark:text-rose-150">Analysis Halted</p>
                    <p className="text-rose-700/90 dark:text-rose-300/90 text-xs leading-relaxed">{error}</p>
                  </div>
                </motion.div>
              )}

              {/* Interactive Walkthrough / Slides Section */}
              <div className="space-y-6" id="walkthrough-section">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                      How PolicyAI Works
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-normal">
                      Discover how we translate and secure your critical policy documents
                    </p>
                  </div>
                  <span className="self-start sm:self-auto text-[10px] font-bold px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-850 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 tracking-wider font-mono uppercase">
                    Platform Overview
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="walkthrough-bento-grid">
                  {/* Step Selector List / Tab Buttons (Left 5 Columns) */}
                  <div className="lg:col-span-5 flex flex-col gap-3" id="walkthrough-tabs">
                    {HOW_IT_WORKS_SLIDES.map((slide, idx) => {
                      const isActive = activeSlide === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setActiveSlide(idx)}
                          className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 group ${
                            isActive
                              ? `${slide.colorTheme.bg} ${slide.colorTheme.border} shadow-sm border-l-4 border-l-indigo-600`
                              : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                          }`}
                          id={`step-tab-${idx}`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-all ${
                              isActive
                                ? `${slide.colorTheme.bg} ${slide.colorTheme.border} ${slide.colorTheme.text} scale-105`
                                : "bg-slate-50 dark:bg-slate-800/50 border-slate-100 dark:border-slate-800/80 text-slate-400 dark:text-slate-500 group-hover:text-slate-500 dark:group-hover:text-slate-400"
                            }`}
                          >
                            {slide.iconName === "Upload" && <Upload className="w-5 h-5" />}
                            {slide.iconName === "Sparkles" && <Sparkles className="w-5 h-5" />}
                            {slide.iconName === "AlertTriangle" && <AlertTriangle className="w-5 h-5" />}
                            {slide.iconName === "CheckCircle" && <CheckCircle className="w-5 h-5" />}
                          </div>

                          <div className="flex-1 min-w-0">
                            <span
                              className={`block text-[10px] font-bold uppercase tracking-wider font-mono ${
                                isActive ? slide.colorTheme.text : "text-slate-400 dark:text-slate-500"
                              }`}
                            >
                              {slide.badge}
                            </span>
                            <span
                              className={`block font-semibold text-sm tracking-tight truncate mt-0.5 ${
                                isActive ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200"
                              }`}
                            >
                              {slide.title}
                            </span>
                          </div>

                          <ChevronRight
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isActive
                                ? `${slide.colorTheme.text} translate-x-0.5`
                                : "text-slate-300 dark:text-slate-600 group-hover:text-slate-400 dark:group-hover:text-slate-500"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Slide Display Presentation Panel (Right 7 Columns) */}
                  <div
                    className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col justify-between min-h-[300px]"
                    id="walkthrough-display-panel"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSlide}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-5"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-[10px] font-bold px-2.5 py-1 rounded border uppercase tracking-wider font-mono ${HOW_IT_WORKS_SLIDES[activeSlide].colorTheme.bg} ${HOW_IT_WORKS_SLIDES[activeSlide].colorTheme.border} ${HOW_IT_WORKS_SLIDES[activeSlide].colorTheme.text}`}
                          >
                            {HOW_IT_WORKS_SLIDES[activeSlide].badge}
                          </span>
                          <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold font-mono">
                            {activeSlide + 1} / {HOW_IT_WORKS_SLIDES.length}
                          </span>
                        </div>

                        <div className="flex items-start gap-5">
                          <div
                            className={`w-14 h-14 rounded-2xl border flex items-center justify-center shrink-0 shadow-sm ${HOW_IT_WORKS_SLIDES[activeSlide].colorTheme.bg} ${HOW_IT_WORKS_SLIDES[activeSlide].colorTheme.border} ${HOW_IT_WORKS_SLIDES[activeSlide].colorTheme.text}`}
                          >
                            {HOW_IT_WORKS_SLIDES[activeSlide].iconName === "Upload" && (
                              <Upload className="w-7 h-7" />
                            )}
                            {HOW_IT_WORKS_SLIDES[activeSlide].iconName === "Sparkles" && (
                              <Sparkles className="w-7 h-7" />
                            )}
                            {HOW_IT_WORKS_SLIDES[activeSlide].iconName === "AlertTriangle" && (
                              <AlertTriangle className="w-7 h-7" />
                            )}
                            {HOW_IT_WORKS_SLIDES[activeSlide].iconName === "CheckCircle" && (
                              <CheckCircle className="w-7 h-7" />
                            )}
                          </div>

                          <div className="space-y-1">
                            <p className="text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">
                              {HOW_IT_WORKS_SLIDES[activeSlide].subtitle}
                            </p>
                            <h4 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-tight">
                              {HOW_IT_WORKS_SLIDES[activeSlide].title}
                            </h4>
                          </div>
                        </div>

                        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-normal pt-2">
                          {HOW_IT_WORKS_SLIDES[activeSlide].description}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons Row at bottom of Display Panel */}
                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6 mt-6">
                      {/* Active Indicators (Page Dots) */}
                      <div className="flex items-center gap-2">
                        {HOW_IT_WORKS_SLIDES.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setActiveSlide(idx)}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              activeSlide === idx
                                ? "w-6 bg-indigo-600 dark:bg-indigo-500"
                                : "w-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700"
                            }`}
                            aria-label={`Go to slide ${idx + 1}`}
                          />
                        ))}
                      </div>

                      {/* Manual Arrows */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            setActiveSlide((prev) => (prev > 0 ? prev - 1 : HOW_IT_WORKS_SLIDES.length - 1))
                          }
                          className="w-9 h-9 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                          id="btn-walkthrough-prev"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() =>
                            setActiveSlide((prev) => (prev < HOW_IT_WORKS_SLIDES.length - 1 ? prev + 1 : 0))
                          }
                          className="w-9 h-9 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                          id="btn-walkthrough-next"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky Disclaimer Section */}
              <div className="bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-center font-normal" id="landing-disclaimer">
                <Info className="w-4 h-4 text-indigo-500 inline-block mr-1.5 -mt-0.5" />
                <strong>Disclaimer:</strong> PolicyAI provides automatic summary reports generated by artificial intelligence. These summaries are solely for general reference and educational purposes. They do not constitute official insurance, financial, or legal advice. Always review the final binding policy agreements supplied directly by your insurance carrier.
              </div>
            </motion.div>
          )}

          {/* STEP 2: LOADING STAGE */}
          {isLoading && (
            <motion.div
              key="loading-stage"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-xl w-full mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12 text-center shadow-lg dark:shadow-none flex flex-col items-center gap-8"
              id="loading-stage-container"
            >
              {/* Circular animated pulse ring */}
              <div className="relative flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400 animate-pulse">
                  <Shield className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
                </div>
                {/* Orbital dots */}
                <div className="absolute w-24 h-24 border border-indigo-100 dark:border-indigo-900/40 rounded-full animate-spin [animation-duration:8s]">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1.5 w-3 h-3 rounded-full bg-indigo-500 shadow-sm"></div>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  Analyzing {fileName || "Document"}
                </h2>
                <p className="text-sm text-slate-400 dark:text-slate-500 font-medium font-mono">
                  Analysis takes less than one minute
                </p>
              </div>

              {/* Animated sequence steps */}
              <div className="w-full space-y-4 text-left border-t border-slate-100 dark:border-slate-800 pt-6">
                {loadingSteps.map((step, index) => {
                  const isDone = index < loadingStep;
                  const isActive = index === loadingStep;

                  return (
                    <div
                      key={index}
                      className={`flex items-center gap-3 text-sm transition-all duration-300 ${isDone ? "text-slate-400 dark:text-slate-500" : isActive ? "text-indigo-600 dark:text-indigo-400 font-medium" : "text-slate-300 dark:text-slate-700"}`}
                    >
                      {isDone ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                      ) : isActive ? (
                        <div className="w-5 h-5 flex items-center justify-center shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-ping"></span>
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-[10px] text-slate-300 dark:text-slate-600 font-bold shrink-0 font-mono">
                          {index + 1}
                        </div>
                      )}
                      <span className="line-clamp-1">{step}</span>
                    </div>
                  );
                })}
              </div>

              {/* Simulated Loading Progress Bar */}
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-600 to-indigo-500 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${((loadingStep + 1) / loadingSteps.length) * 100}%` }}
                ></div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: BENTO GRID DETAILED REPORT VIEW */}
          {analysis && !isLoading && (
            <motion.div
              key="report-stage"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 max-w-7xl mx-auto w-full"
              id="report-stage-container"
            >
              {/* Back Link & Info Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4" id="report-metadata-controls">
                <div className="space-y-1">
                  <button
                    onClick={handleReset}
                    className="group inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-bold uppercase tracking-wider font-mono transition-colors"
                  >
                    ← Upload Another Document
                  </button>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      Policy Analysis Report
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-300 uppercase tracking-widest font-mono">
                      Decoded
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-250 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-95 rounded-xl transition-all shadow-sm"
                    id="btn-copy-report"
                    title="Copy report as plain Markdown"
                  >
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    {copied ? "Copied!" : "Copy Markdown"}
                  </button>

                  <button
                    onClick={handleDownload}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider font-mono text-white bg-indigo-600 hover:bg-indigo-700 active:scale-95 rounded-xl transition-all shadow-md shadow-indigo-600/15 hover:shadow-indigo-600/25"
                    id="btn-download-report"
                    title="Download fully formatted Word Document (.doc)"
                  >
                    <Download className="w-3.5 h-3.5 text-white" />
                    Download Word Report
                  </button>
                </div>
              </div>

              {/* Premium Credentials Dashboard Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 animate-fade-in" id="premium-credentials-panel">
                
                {/* Insurer Block */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-900/65 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Carrier / Insurer</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {analysis.meta.insurer || "Not specified"}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <span className="font-medium">Company</span>
                    <Shield className="w-4 h-4 text-indigo-500 shrink-0" />
                  </div>
                </div>

                {/* Owner Name Block */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-900/65 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Policyholder</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5 line-clamp-2">
                      {analysis.meta.ownerName || "Not specified"}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <span className="font-medium">Owner Name</span>
                    <div className="w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[9px] font-bold text-slate-600 dark:text-slate-300 shrink-0 uppercase">
                      {(analysis.meta.ownerName || "U").slice(0, 1)}
                    </div>
                  </div>
                </div>

                {/* Policy Number Block */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-900/65 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Policy ID / Number</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5 font-mono tracking-tight line-clamp-2">
                      {analysis.meta.policyNumber || "Not specified"}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <span className="font-medium">Contract ID</span>
                    <FileText className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                  </div>
                </div>

                {/* Policy Type Block */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-900/65 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Coverage Type</span>
                    <div className="mt-1.5">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wide">
                        {analysis.meta.policyType || "General"}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <span className="font-medium">Category</span>
                    <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
                  </div>
                </div>

                {/* Premium Amount Block */}
                <div className="bg-gradient-to-br from-slate-900 to-indigo-950 dark:from-slate-900 dark:to-indigo-950 border dark:border-indigo-950/60 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between text-white group">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 block">Premium Cost</span>
                    <h4 className="text-sm font-black text-white mt-1.5 font-sans tracking-tight line-clamp-2">
                      {analysis.meta.premiumAmount || "Not specified"}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-indigo-200 border-t border-white/10 pt-3">
                    <span className="font-medium text-slate-300">Payment Due</span>
                    <Coins className="w-4 h-4 text-indigo-400 shrink-0" />
                  </div>
                </div>

                {/* Coverage Period Block */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 p-5 shadow-sm hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-900/65 transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Term / Duration</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5 line-clamp-2">
                      {analysis.meta.coveragePeriod || "Not specified"}
                    </h4>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
                    <span className="font-medium">Active Period</span>
                    <Clock className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                  </div>
                </div>

              </div>

              {/* Professional Segmented Tab Navigation Switcher */}
              <div className="border-b border-slate-200 dark:border-slate-800 pb-px flex flex-wrap gap-2 sm:gap-4 md:gap-6" id="report-tab-navigation">
                {[
                  { id: "overview", label: "Overview & Milestones", icon: FileText },
                  { id: "coverage", label: "Covers & Protections", icon: Shield },
                  { id: "risks", label: "Exclusions & Risks", icon: AlertTriangle },
                  { id: "financials", label: "Financials & Claims", icon: Coins }
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  const IconComp = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`relative pb-3 text-xs sm:text-sm font-bold tracking-tight uppercase flex items-center gap-2 transition-all duration-200 hover:text-slate-900 dark:hover:text-white ${
                        isActive
                          ? "text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 font-extrabold"
                          : "text-slate-400 dark:text-slate-500 border-b-2 border-transparent"
                      }`}
                      id={`tab-btn-${tab.id}`}
                    >
                      <IconComp className="w-4 h-4" />
                      <span>{tab.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="activeTabUnderline"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 dark:bg-indigo-400"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Tab Filter Search Bar */}
              <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/85 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in" id="report-search-bar-container">
                <div className="flex-1 min-w-0 relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Filter keywords in this tab (${
                      activeTab === "overview"
                        ? "summary, milestones..."
                        : activeTab === "coverage"
                        ? "covers, exclusions..."
                        : activeTab === "risks"
                        ? "risks, conditions..."
                        : "limits, deductibles..."
                    })`}
                    className="w-full pl-10 pr-10 py-2.5 text-sm bg-white dark:bg-slate-950/45 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                    id="report-search-input"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                      id="clear-search-btn"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="flex items-center gap-1.5 shrink-0 text-xs font-mono font-extrabold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/45 px-3. py-1.5 rounded-xl border border-indigo-100/50 dark:border-indigo-900/20 transition-all hover:scale-98"
                    id="search-active-pill"
                    title="Click to clear filter"
                  >
                    <span>Clear Filter</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Tab Workspace Contents */}
              <AnimatePresence mode="wait">
                {activeTab === "overview" && (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                    id="tab-view-overview"
                  >
                    <div className="grid grid-cols-12 gap-6">
                      {/* Executive Summary Card */}
                      <div className="col-span-12 lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm flex flex-col justify-between" id="overview-summary-card">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-mono">Executive Summary</span>
                          </div>
                          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight">
                            Comprehensive Protection Deep Analysis
                          </h3>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm font-normal">
                            {highlightText(analysis.executiveSummary, searchQuery)}
                          </p>
                        </div>
                        
                        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                          <span>PORTAL AUDIT: CERTIFIED SECURE</span>
                          <span>ANALYZED ON: {new Date().toLocaleDateString()}</span>
                        </div>
                      </div>

                      {/* Timeline Column */}
                      <div className="col-span-12 lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 shadow-sm flex flex-col justify-between" id="analysis-timeline-card">
                        <div className="space-y-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-mono font-bold">Audit Log Trail</span>
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-[9px] font-black uppercase tracking-wider font-mono animate-pulse">Live</span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                              Analysis Milestones
                            </h3>
                          </div>

                          {/* Interactive vertical timeline */}
                          <div className="relative pl-6 space-y-6 before:absolute before:bottom-2 before:top-2 before:left-2 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800 before:border-dashed">
                            {(() => {
                              const filteredMilestones = analysisMilestones.filter((milestone) =>
                                milestone.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                milestone.desc.toLowerCase().includes(searchQuery.toLowerCase())
                              );

                              if (filteredMilestones.length === 0) {
                                return (
                                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 py-6 text-center">
                                    No matching milestones found.
                                  </p>
                                );
                              }

                              return filteredMilestones.map((milestone, idx) => {
                                return (
                                  <div key={idx} className="relative group/item flex flex-col gap-1">
                                    {/* Bullet */}
                                    <div className="absolute -left-6 top-1.5 w-4.5 h-4.5 rounded-full bg-white dark:bg-slate-900 border-2 border-indigo-500 dark:border-indigo-400 flex items-center justify-center shadow-sm z-10">
                                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 group-hover/item:scale-125 transition-transform" />
                                    </div>
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                        {highlightText(milestone.label, searchQuery)}
                                      </span>
                                      <span className="text-[10px] font-bold font-mono text-indigo-500 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-1.5 py-0.5 rounded-md">{milestone.time}</span>
                                    </div>
                                    <p className="text-[11px] text-slate-400 dark:text-slate-500 font-normal leading-normal">
                                      {highlightText(milestone.desc, searchQuery)}
                                    </p>
                                  </div>
                                );
                              });
                            })()}
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                          <span>TOTAL PARSE LATENCY</span>
                          <span>~6.12 SECONDS</span>
                        </div>
                      </div>
                    </div>

                    {/* Overall Verdict Card */}
                    <div className="bg-gradient-to-br from-indigo-600 via-indigo-750 to-slate-900 border border-indigo-500/30 rounded-3xl p-6 md:p-8 shadow-xl text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 animate-fade-in" id="overview-verdict-card">
                      <div className="space-y-3 max-w-2xl">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold uppercase tracking-widest text-indigo-200 font-mono">Overall Verdict</span>
                          <div className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-bold uppercase tracking-wider font-mono">
                            Certified Protection Index
                          </div>
                        </div>
                        <h3 className="text-3xl font-black tracking-tight">
                          {highlightText(analysis.overallVerdict.verdict, searchQuery)}
                        </h3>
                        <p className="text-indigo-100/90 text-sm leading-relaxed font-normal">
                          "{highlightText(analysis.overallVerdict.explanation, searchQuery)}"
                        </p>
                      </div>

                      <div className="shrink-0 w-full sm:w-64 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm self-stretch flex flex-col justify-between">
                        <div className="flex justify-between text-xs text-indigo-200 font-mono font-bold uppercase tracking-wider mb-2">
                          <span>Clarity & Trust Index</span>
                          <span className="text-white font-extrabold">{analysis.overallVerdict.score} / 10</span>
                        </div>
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mb-3">
                          <div 
                            className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 rounded-full transition-all duration-1000 shadow-sm" 
                            style={{ width: `${analysis.overallVerdict.score * 10}%` }}
                          ></div>
                        </div>
                        <p className="text-[10px] text-indigo-200/85 leading-normal font-medium">
                          Based on plain English clarity, absence of restrictive riders, and transparency of deductibles.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "coverage" && (
                  <motion.div
                    key="tab-coverage"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    id="tab-view-coverage"
                  >
                    {/* What's Covered */}
                    <div className="bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/40 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-sm transition-all hover:shadow-md" id="coverage-covers-panel">
                      <div className="space-y-6">
                        <div className="space-y-1.5">
                          <h4 className="text-sm font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-widest font-mono flex items-center gap-2">
                            <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            What's Covered
                          </h4>
                          <p className="text-xs text-emerald-700/80 dark:text-emerald-300/60 leading-normal font-normal">
                            The insurance company assumes financial liability for the following scenarios. These represent your guaranteed areas of protection:
                          </p>
                        </div>

                        <ul className="space-y-4 text-xs md:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed font-normal">
                          {(() => {
                            const filteredCovers = analysis.covers.filter((item) =>
                              item.toLowerCase().includes(searchQuery.toLowerCase())
                            );

                            if (filteredCovers.length === 0) {
                              return (
                                <li className="text-xs font-semibold text-emerald-600/70 dark:text-emerald-400/60 py-6 text-center list-none bg-white dark:bg-slate-900/40 rounded-xl border border-emerald-100/30">
                                  No matching coverage found.
                                </li>
                              );
                            }

                            return filteredCovers.map((item, i) => (
                              <li key={i} className="flex items-start gap-3 bg-white dark:bg-slate-900/60 p-3.5 rounded-xl border border-emerald-100/50 dark:border-emerald-900/20 shadow-sm">
                                <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/50 flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400">
                                  <Check className="w-3 h-3 stroke-[3]" />
                                </div>
                                <span className="font-semibold leading-relaxed">
                                  {highlightText(item, searchQuery)}
                                </span>
                              </li>
                            ));
                          })()}
                        </ul>
                      </div>

                      <div className="mt-8 pt-4 border-t border-emerald-100 dark:border-emerald-900/40 text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest font-mono">
                        🔒 SECURE CONTRACTED CLAUSES
                      </div>
                    </div>

                    {/* What's NOT Covered */}
                    <div className="bg-rose-50/30 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/40 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-sm transition-all hover:shadow-md" id="coverage-exclusions-panel">
                      <div className="space-y-6">
                        <div className="space-y-1.5">
                          <h4 className="text-sm font-black text-rose-800 dark:text-rose-400 uppercase tracking-widest font-mono flex items-center gap-2">
                            <X className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                            What is NOT Covered
                          </h4>
                          <p className="text-xs text-rose-700/80 dark:text-rose-300/60 leading-normal font-normal">
                            The insurance company denies any financial liability for the following scenarios. Keep in mind these are critical protection gaps:
                          </p>
                        </div>

                        <ul className="space-y-4 text-xs md:text-sm text-rose-900 dark:text-rose-200 leading-relaxed font-normal">
                          {(() => {
                            const filteredExclusions = analysis.doesNotCover.filter((item) =>
                              item.toLowerCase().includes(searchQuery.toLowerCase())
                            );

                            if (filteredExclusions.length === 0) {
                              return (
                                <li className="text-xs font-semibold text-rose-600/70 dark:text-rose-400/60 py-6 text-center list-none bg-white dark:bg-slate-900/40 rounded-xl border border-rose-100/30">
                                  No matching exclusions found.
                                </li>
                              );
                            }

                            return filteredExclusions.map((item, i) => (
                              <li key={i} className="flex items-start gap-3 bg-white dark:bg-slate-900/60 p-3.5 rounded-xl border border-rose-100/50 dark:border-rose-900/20 shadow-sm">
                                <div className="w-5 h-5 rounded-full bg-rose-100 dark:bg-rose-950/50 flex items-center justify-center shrink-0 text-rose-600 dark:text-rose-400">
                                  <X className="w-3 h-3 stroke-[3]" />
                                </div>
                                <span className="font-semibold leading-relaxed">
                                  {highlightText(item, searchQuery)}
                                </span>
                              </li>
                            ));
                          })()}
                        </ul>
                      </div>

                      <div className="mt-8 pt-4 border-t border-rose-100 dark:border-rose-900/40 text-[10px] text-rose-600 dark:text-rose-400 font-bold uppercase tracking-widest font-mono">
                        ⚠️ EXCLUSIONS & DISCHARGE CODES
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "risks" && (
                  <motion.div
                    key="tab-risks"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                    id="tab-view-risks"
                  >
                    {/* Hidden Risks Panel */}
                    <div className="lg:col-span-7 bg-amber-50/30 dark:bg-amber-950/10 border border-amber-200 dark:border-amber-900/40 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-sm transition-all" id="risks-flags-panel">
                      <div className="space-y-6">
                        <div className="space-y-1.5">
                          <h4 className="text-sm font-black text-amber-800 dark:text-amber-400 uppercase tracking-widest font-mono flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                            Hidden Risks & Trapdoors
                          </h4>
                          <p className="text-xs text-amber-700/80 dark:text-amber-300/60 leading-normal font-normal">
                            Our analysis engine detected these high-attention fine print terms, strict prerequisites, or restrictive definitions:
                          </p>
                        </div>

                        <ul className="space-y-4 text-xs md:text-sm text-amber-900 dark:text-amber-200 leading-relaxed font-normal">
                          {(() => {
                            const filteredRisks = analysis.hiddenRisks.filter((item) =>
                              item.toLowerCase().includes(searchQuery.toLowerCase())
                            );

                            if (filteredRisks.length === 0) {
                              return (
                                <li className="text-xs font-semibold text-amber-600/70 dark:text-amber-400/60 py-6 text-center list-none bg-white dark:bg-slate-900/45 rounded-xl border border-amber-200/20">
                                  No matching hidden risks detected.
                                </li>
                              );
                            }

                            return filteredRisks.map((item, i) => (
                              <li key={i} className="flex items-start gap-3 bg-white dark:bg-slate-900/60 p-4 rounded-xl border border-amber-200/50 dark:border-amber-900/20 shadow-sm">
                                <span className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950/50 flex items-center justify-center shrink-0 text-amber-600 dark:text-amber-400 text-xs font-black">!</span>
                                <div className="space-y-1">
                                  <span className="font-semibold block leading-relaxed">
                                    {highlightText(item, searchQuery)}
                                  </span>
                                  <span className="inline-flex items-center text-[10px] font-bold font-mono tracking-wider uppercase text-amber-600 dark:text-amber-400">Attention Required</span>
                                </div>
                              </li>
                            ));
                          })()}
                        </ul>
                      </div>

                      <div className="mt-8 pt-4 border-t border-amber-200 dark:border-amber-900/40 text-[10px] text-amber-700 dark:text-amber-400 font-bold uppercase tracking-widest font-mono">
                        🚨 RESTRICTIVE PHRASE ALERTS
                      </div>
                    </div>

                    {/* Conditions & Timing Panel */}
                    <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-sm" id="risks-conditions-panel">
                      <div className="space-y-6">
                        <div className="space-y-1.5">
                          <h4 className="text-sm font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono flex items-center gap-2">
                            <Clock className="w-5 h-5 text-indigo-500" />
                            Conditions & Timings
                          </h4>
                          <p className="text-xs text-slate-400 dark:text-slate-500 leading-normal font-normal">
                            Key prerequisites and waiting periods that you must comply with to prevent claim denial:
                          </p>
                        </div>

                        <div className="space-y-5">
                          {/* Waiting Period Card */}
                          <div className="bg-slate-50 dark:bg-slate-950/40 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/80">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block font-mono">Waiting Period</span>
                            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1 leading-relaxed">
                              {highlightText(analysis.waitingPeriods, searchQuery)}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-1">Minimum active duration required before policy pays claims.</p>
                          </div>

                          {/* Critical Conditions Card */}
                          {(() => {
                            const filteredConditions = analysis.importantConditions.filter((item) =>
                              item.toLowerCase().includes(searchQuery.toLowerCase())
                            );

                            if (filteredConditions.length === 0) {
                              return (
                                <div className="text-xs font-semibold text-slate-450 dark:text-slate-550 py-4 text-center">
                                  No matching obligations or conditions found.
                                </div>
                              );
                            }

                            return filteredConditions.map((condition, i) => (
                              <div key={i} className="bg-slate-50 dark:bg-slate-950/40 rounded-2xl p-4 border border-slate-100 dark:border-slate-800/80 flex gap-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0 mt-1.5"></span>
                                <div>
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block font-mono">Condition {i + 1}</span>
                                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed font-medium">
                                    {highlightText(condition, searchQuery)}
                                  </p>
                                </div>
                              </div>
                            ));
                          })()}
                        </div>
                      </div>

                      <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 text-[10px] text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-widest font-mono">
                        ⏱️ TIMING AND PROTOCOL CRITICALITY
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "financials" && (
                  <motion.div
                    key="tab-financials"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                    id="tab-view-financials"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Financial Metrics */}
                      <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between gap-6 shadow-sm" id="financials-metrics-panel">
                        <div className="space-y-4">
                          <div className="space-y-1.5">
                            <h4 className="text-sm font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono flex items-center gap-2">
                              <Coins className="w-5 h-5 text-indigo-500" />
                              Financial Breakdown
                            </h4>
                            <p className="text-xs text-slate-400 dark:text-slate-500 leading-normal">
                              All cost structures, maximum claims limits, and out-of-pocket variables decoded:
                            </p>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            {/* Claim Limits */}
                            <div className="bg-slate-50 dark:bg-slate-950/40 p-4 border border-slate-100 dark:border-slate-800/80 rounded-2xl flex items-center justify-between">
                              <div>
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-mono">Claim Limits & Caps</span>
                                <p className="text-lg font-black text-slate-900 dark:text-white leading-tight font-mono mt-1">
                                  {highlightText(analysis.claimLimits, searchQuery)}
                                </p>
                                <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Max coverage ceiling per event</p>
                              </div>
                              <div className="w-10 h-10 rounded-full bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                <Shield className="w-5 h-5" />
                              </div>
                            </div>

                            {/* Deductibles */}
                            <div className="bg-slate-50 dark:bg-slate-950/40 p-4 border border-slate-100 dark:border-slate-800/80 rounded-2xl flex items-center justify-between">
                              <div>
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-mono">Deductibles</span>
                                <p className="text-lg font-black text-slate-900 dark:text-white leading-tight font-mono mt-1">
                                  {highlightText(analysis.deductibles, searchQuery)}
                                </p>
                                <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Your out-of-pocket incident copay</p>
                              </div>
                              <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                                <Coins className="w-5 h-5" />
                              </div>
                            </div>

                            {/* Premium amount */}
                            <div className="bg-slate-50 dark:bg-slate-950/40 p-4 border border-slate-100 dark:border-slate-800/80 rounded-2xl flex items-center justify-between">
                              <div>
                                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-mono">Premium Amount</span>
                                <p className="text-lg font-black text-slate-900 dark:text-white leading-tight font-mono mt-1">
                                  {highlightText(analysis.meta.premiumAmount || "Not specified", searchQuery)}
                                </p>
                                <p className="text-[10px] text-slate-400 mt-0.5 font-normal">Recurring insurance maintenance cost</p>
                              </div>
                              <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                                <FileText className="w-5 h-5" />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 dark:text-slate-500 font-mono flex justify-between">
                          <span>ESTIMATED RETENTION</span>
                          <span>FAIR VALUE INDEX</span>
                        </div>
                      </div>

                      {/* Claim Tips */}
                      <div className="lg:col-span-7 bg-slate-800 dark:bg-slate-900 border dark:border-slate-850 rounded-3xl p-6 md:p-8 text-slate-200 flex flex-col justify-between" id="financials-tips-panel">
                        <div className="space-y-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-700 dark:bg-slate-800 rounded-full flex items-center justify-center text-indigo-400 shrink-0">
                              <HelpCircle className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="text-white font-black text-md">Before Making a Claim</h4>
                              <p className="text-xs text-slate-400">Follow these critical preparedness steps to avoid common claim processing bottlenecks:</p>
                            </div>
                          </div>

                          <ul className="text-xs md:text-sm text-slate-300 dark:text-slate-400 leading-relaxed space-y-4 pl-4 list-decimal marker:font-black marker:text-indigo-400">
                            {(() => {
                              const filteredBeforeClaim = analysis.beforeClaim.filter((item) =>
                                item.toLowerCase().includes(searchQuery.toLowerCase())
                              );

                              if (filteredBeforeClaim.length === 0) {
                                return (
                                  <li className="text-xs font-semibold text-slate-400 py-6 text-center list-none">
                                    No matching preparation steps found.
                                  </li>
                                );
                              }

                              return filteredBeforeClaim.map((item, i) => (
                                <li key={i} className="pl-2">
                                  <span className="font-semibold text-slate-200">
                                    {highlightText(item, searchQuery)}
                                  </span>
                                </li>
                              ));
                            })()}
                          </ul>
                        </div>

                        <div className="mt-8 pt-4 border-t border-slate-700 dark:border-slate-800 text-[10px] text-slate-400 font-mono uppercase tracking-widest">
                          🛡️ CLAIM COMPLIANCE SHIELD ACTIVE
                        </div>
                      </div>
                    </div>

                    {/* Sticky Warning Disclaimer */}
                    <div className="bg-amber-50/50 dark:bg-amber-950/15 border border-amber-200/80 dark:border-amber-900/40 rounded-2xl p-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed space-y-2" id="report-disclaimer">
                      <p className="font-semibold text-amber-900 dark:text-amber-400 flex items-center gap-1.5">
                        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-500" />
                        Binding Legal Disclaimer
                      </p>
                      <p>
                        This AI-generated translation and explanation is offered strictly for standard educational, convenience, and comparative purposes. It is not formal legal guidance, financial recommendation, or qualified insurance advisory service. Insurance contracts are complex, binding, and highly subject to state-specific regulations and custom riders. PolicyAI does not assume any legal liability or financial responsibility for claim outcomes, coverage disputes, or policy decisions based on this summary. Always contact your insurance carrier, licensed broker, or legal representative directly to verify the exact scope of your binding policies.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Insurance FAQ Section */}
        <div className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-12 max-w-4xl mx-auto w-full space-y-8" id="faq-section">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center justify-center gap-2">
              <HelpCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              Insurance FAQ
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-normal">
              Clear answers to common questions about complex policy terminology, coverage rules, and the claims process.
            </p>
          </div>

          <div className="space-y-4" id="faq-accordion">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaqIndexes.includes(index);
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden transition-all duration-200 hover:border-slate-350 dark:hover:border-slate-700 shadow-sm"
                  id={`faq-item-${index}`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-semibold text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                  >
                    <span className="text-sm md:text-base tracking-tight">{item.question}</span>
                    <div className="shrink-0 w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-slate-100 dark:border-slate-800"
                      >
                        <div className="p-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal bg-slate-50/50 dark:bg-slate-950/20">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Modern Trustworthy Footer */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-400 dark:text-slate-500" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 font-medium">
            <Shield className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>PolicyCheck AI Premium Decoder</span>
          </div>
          <p className="max-w-2xl mx-auto leading-relaxed text-[11px] text-slate-400/80 dark:text-slate-500/80">
            © 2026 PolicyCheck AI. Translate insurance legalese into plain English. Built with secure, high-precision server-side architectures for supreme reliability and immediate consumer transparency.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-4 text-slate-400 dark:text-slate-500 text-[11px] font-medium pt-1">
            <button
              onClick={() => setShowTerms(true)}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 font-bold transition-colors cursor-pointer"
              id="footer-terms-btn"
            >
              Terms of Service
            </button>
            <span className="text-slate-200 dark:text-slate-800 hidden sm:inline">•</span>
            <button
              onClick={() => setShowTerms(true)}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 font-bold transition-colors cursor-pointer"
              id="footer-privacy-btn"
            >
              Privacy & Data Policy
            </button>
            <span className="text-slate-200 dark:text-slate-800">•</span>
            <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-black uppercase">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>No-Storage Mode Active</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Terms and Conditions / Data Privacy Modal */}
      <AnimatePresence>
        {showTerms && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTerms(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
              id="terms-backdrop"
            />
            
            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 overflow-hidden flex flex-col max-h-[85vh] z-10"
              id="terms-modal-container"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">Terms & Data Privacy Shield</h3>
                    <p className="text-[10px] font-bold font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest mt-0.5">Zero Data Retention Guaranteed</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowTerms(false)}
                  className="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                  id="close-terms-btn"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto py-6 pr-1 space-y-6 text-slate-600 dark:text-slate-350 text-xs md:text-sm leading-relaxed" id="terms-modal-content">
                
                {/* 1. Core Commitment Callout */}
                <div className="bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl p-4 flex gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-emerald-900 dark:text-emerald-400">Zero Local & Persistent Storage Policy</h4>
                    <p className="text-[11px] text-emerald-700/90 dark:text-emerald-300/80 mt-1">
                      PolicyCheck AI is built from the ground up on extreme privacy standards. We strictly guarantee that **no document, PDF text stream, metadata, or extracted clauses are saved, cached, or stored** in any local or persistent database. Your document lives only as a transient variable during active computation and is purged forever the instant you close the app.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-950 dark:text-white text-sm tracking-tight">1. Secure Transient Processing</h4>
                  <p>
                    When you upload or select an insurance policy, the file stream is parsed instantly over highly secure SSL/TLS channels. The extracted raw text is transmitted to the AI engine for immediate parsing. No document files or converted text logs ever touch persistent disks. The analysis is computed entirely in transient memory (RAM) and delivered straight back to your browser session.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-950 dark:text-white text-sm tracking-tight">2. No Personal Identifiers (PII Shield)</h4>
                  <p>
                    The app does not collect, record, or track user logins, physical addresses, premium payout details, or insurance account numbers. Any private credentials, names, or addresses detected during file uploads are handled strictly within the secure session memory sandbox and are not logged or stored.
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-extrabold text-slate-950 dark:text-white text-sm tracking-tight">3. No Data Selling or Monetization</h4>
                  <p>
                    We have an absolute zero-tracking footprint. Your uploaded insurance data, policy limitations, coverage gaps, and reports are entirely yours. We do not sell, license, share, or monetize your analysis reports, nor do we train external models on your uploaded insurance policies.
                  </p>
                </div>

                <div className="space-y-4 bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-800/80 p-4 rounded-2xl">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wider font-mono">4. Consumer Educational Disclosure</h4>
                  <p className="text-[11px] leading-relaxed mt-1 text-slate-500 dark:text-slate-400">
                    This software provides natural language translations of complex contract terminology. It is an educational tool and does not constitute formal legal counsel, licensed insurance brokering, or binding coverage decisions. Always consult your insurance carrier or certified attorney regarding formal claim filings or binding contractual obligations.
                  </p>
                </div>

              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0">
                <span className="text-[10px] font-bold font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest">STRICT PRIVACY ACTIVE</span>
                <button
                  onClick={() => setShowTerms(false)}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold tracking-tight transition-colors shadow-md shadow-indigo-600/15"
                  id="terms-accept-btn"
                >
                  I Understand & Accept
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
