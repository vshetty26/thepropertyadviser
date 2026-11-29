type Lead = {
  budget?: string | null;
  timeline?: string | null;
  createdAt: Date;
  siteVisits?: any[];
};

export type LeadScore = "HOT" | "WARM" | "COLD";

export type LeadScoreResult = {
  score: LeadScore;
  reason: string;
  factors: string[];
};

export function scoreLead(lead: Lead): LeadScoreResult {
  const factors: string[] = [];
  let score: LeadScore = "COLD";

  // Parse budget
  const budgetMax = parseBudgetMax(lead.budget);

  // HOT triggers
  if (budgetMax && budgetMax >= 10000000) {
    factors.push("Budget ≥ ₹1 Cr");
    score = "HOT";
  }

  if (
    lead.timeline === "WITHIN_1_MONTH" ||
    lead.timeline === "WITHIN_3_MONTHS"
  ) {
    factors.push(`Buying timeline: ${lead.timeline}`);
    score = "HOT";
  }

  // After hours enquiry (7 PM to 10 AM IST)
  const createdHour = lead.createdAt.getHours();
  if (createdHour >= 19 || createdHour < 10) {
    factors.push("Enquiry after office hours");
    score = "HOT";
  }

  // Site visit booked
  if (lead.siteVisits && lead.siteVisits.length > 0) {
    factors.push("Site visit booked");
    score = "HOT";
  }

  // WARM triggers (if not already HOT)
  if (score !== "HOT") {
    if (budgetMax && budgetMax >= 5000000 && budgetMax < 10000000) {
      factors.push("Budget ₹50L-1Cr");
      score = "WARM";
    }

    if (lead.timeline === "WITHIN_6_MONTHS") {
      factors.push("Buying timeline: 3-6 months");
      score = "WARM";
    }
  }

  // COLD (default)
  if (factors.length === 0) {
    factors.push("Insufficient information or low urgency");
  }

  return {
    score,
    reason: factors.join(", "),
    factors,
  };
}

export function parseBudgetMax(budget?: string | null): number | null {
  if (!budget) return null;

  // Handle formats: "80 lakh", "1 crore", "80L-1Cr", "80 lakh to 1 crore"
  const matches = budget.match(/(\d+(?:\.\d+)?)\s*(cr|crore|lakh|l)/gi);
  if (!matches) return null;

  let max = 0;
  for (const match of matches) {
    const parts = match.match(/(\d+(?:\.\d+)?)\s*(cr|crore|lakh|l)/i);
    if (!parts) continue;

    const amount = parseFloat(parts[1]);
    const unit = parts[2].toLowerCase();
    const multiplier = unit.startsWith("cr") ? 10000000 : 100000;
    const value = amount * multiplier;

    if (value > max) max = value;
  }

  return max;
}
