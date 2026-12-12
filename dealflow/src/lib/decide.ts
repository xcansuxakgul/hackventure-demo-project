/**
 * Eachlabs Decisions API wrapper
 * Falls back to demo data when the API is unreachable.
 */

type DecisionQuestion =
  | { type: "noul"; instructions: string; criteria?: { true: string; false: string } }
  | { type: "choice"; instructions: string; criteria: Record<string, string | null> }
  | { type: "score"; instructions: string; criteria: string[] };

export interface ClassifyResult {
  intent: { choice: string; confidence: number; probabilities: Record<string, number> };
  objection: { choice: string; confidence: number; probabilities: Record<string, number> };
  urgency: { score: number; legend: Record<number, string>; probabilities: Record<number, number> };
  buyingSignal: { score: number; legend: Record<number, string>; probabilities: Record<number, number> };
  approvalNeeded: { noul: number };
  usage?: { cost: number };
  fallback?: boolean;
}

export async function classifyEmail(
  emailText: string,
  customerInfo: Record<string, unknown>,
  opts: { model?: string; userId?: string } = {}
): Promise<ClassifyResult> {
  const API_KEY = (typeof import.meta !== 'undefined' ? (import.meta as Record<string, any>).env?.VITE_EACHLABS_API_KEY : undefined) as string | undefined;
  if (!API_KEY) {
    return getFallbackResult();
  }

  try {
    const res = await fetch("https://api.eachlabs.ai/v1/decisions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: opts.model || "typesafe/jev-1.13",
        state: { email: emailText, customer: customerInfo },
        questions: {
          intent: {
            type: "choice",
            instructions: "Classify the primary intent of this B2B sales email.",
            criteria: {
              quotation_request: "Requesting a price quote or proposal",
              negotiation: "Negotiating price or terms on an existing quote",
              renewal: "Renewing or extending a contract",
              complaint: "Quality or service complaint",
              purchase_order: "Submitting a purchase order",
              follow_up: "Following up on a previous conversation",
              other: "None of the above",
            },
          },
          objection: {
            type: "choice",
            instructions: "Identify the primary objection, if any.",
            criteria: {
              price: "Price or discount concerns",
              timing: "Delivery timeline or scheduling",
              technical: "Technical or quality issues",
              contractual: "Contract terms or conditions",
              none: "No clear objection",
              other: "Other objection",
            },
          },
          urgency: {
            type: "score",
            instructions: "Rate the email's urgency level.",
            criteria: ["Low: Can wait 48+ hours", "Medium: Needs response within 24 hours", "High: Needs immediate response"],
          },
          buying_signal: {
            type: "score",
            instructions: "Rate the buying signal strength on a 1-10 scale.",
            criteria: ["1-2: Low interest", "3-4: Mild interest", "5-6: Moderate interest", "7-8: Strong interest", "9-10: Ready to buy"],
          },
          approval_needed: {
            type: "noul",
            instructions: "Does this email require human approval before a response can be sent?",
            criteria: { true: "High value, policy exception, or complaint", false: "Routine, within policy limits" },
          },
        },
        safety_identifier: opts.userId || "demo-user-hash",
      }),
      signal: AbortSignal.timeout(15_000),
    });

    if (!res.ok) {
      return getFallbackResult();
    }

    const json = await res.json();
    return { ...json.answers, usage: json.usage };
  } catch {
    return getFallbackResult();
  }
}

function getFallbackResult(): ClassifyResult & { fallback: true } {
  return {
    intent: { choice: "quotation_request", confidence: 0.78, probabilities: { quotation_request: 0.78, negotiation: 0.12 } },
    objection: { choice: "timing", confidence: 0.62, probabilities: { timing: 0.62, price: 0.21 } },
    urgency: { score: 1, legend: { 0: "low", 1: "medium", 2: "high" }, probabilities: { 0: 0.1, 1: 0.7, 2: 0.2 } },
    buyingSignal: { score: 3, legend: { 0: "1-2", 1: "3-4", 2: "5-6", 3: "7-8", 4: "9-10" }, probabilities: { 0: 0.05, 1: 0.1, 2: 0.2, 3: 0.5, 4: 0.15 } },
    approvalNeeded: { noul: 0.72 },
    fallback: true,
  };
}
