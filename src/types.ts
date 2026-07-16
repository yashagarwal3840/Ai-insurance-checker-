export interface PolicyAnalysis {
  meta: {
    policyType: string;
    insurer: string;
    coveragePeriod: string;
    ownerName: string;
    policyNumber: string;
    premiumAmount: string;
  };
  executiveSummary: string;
  covers: string[];
  doesNotCover: string[];
  waitingPeriods: string;
  claimLimits: string;
  deductibles: string;
  importantConditions: string[];
  hiddenRisks: string[];
  beforeClaim: string[];
  overallVerdict: {
    score: number;
    verdict: string;
    explanation: string;
  };
}
