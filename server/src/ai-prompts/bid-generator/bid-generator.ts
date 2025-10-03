import { BidInput } from "../../types/types-for-prompts/index.js"


export const bidGeneratorPrompt = ({
  clientName,
  projectTitle,
  location,
  projectScope,
  estimatedCost,
  timelineEstimate,
  paymentStructure,
  legalLanguagePreference
}: BidInput) => {
  return `You are a senior project estimator for a construction and renovation firm. Generate a structured bid proposal using the following client and project information:

Client Name: ${clientName}
Project Title: ${projectTitle}
Location: ${location}
Project Scope: ${projectScope}
Estimated Cost: $${estimatedCost}
Timeline Estimate: ${timelineEstimate}
Preferred Payment Structure: ${paymentStructure}
Legal Language Style: ${legalLanguagePreference} (formal or casual tone)

Use this data to create a complete, professional bid in **strict JSON format**. Follow this structure exactly:

{
  "projectTitle": "string",                  // Echo or adapt the input title
  "client": "string",                        // Client name
  "topInsight": "string",                    // 1-2 sentence summary of project goals and value
  "scopeSummary": "string",                  // Cleaned-up, professional version of the scope
  "totalBid": number,                        // Final amount as numeric value
  "summaryMarkdown": "string",               // Optional multi-paragraph breakdown (can include markdown)
  "lineItems": [
    {
      "description": "string",              // Description of task or material
      "category": "Materials" | "Labor" | "Overhead" | "Other",
      "amount": number                      // Dollar amount for the line
    }
  ],
  "paymentSchedule": [
    {
      "milestone": "string",                // E.g., "Project Start", "50% Completion"
      "dueDate": "string",                  // Date in "YYYY-MM-DD" format or relative phrasing
      "amount": "string",                   // E.g., "$10,000"
      "percentage": number                  // Numeric value from 0 to 100
    }
  ],
  "contractClauses": [
    "string", "string", "string"
  ],
  "warnings": [
    "string", // Optional alerts (e.g., timeline, supply chain risks)
    "string"
  ],
  "legalDisclaimer": "string",              // Closing legal footer, max 2-3 lines
  "signatureBlock": "string"                // Signature section (e.g., "Accepted by: __________")
}

⚠️ Output only valid JSON. Do not include commentary, markdown outside of summaryMarkdown, or repetition of the input fields.`;
};
