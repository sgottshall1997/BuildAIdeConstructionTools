import { PermitGuidanceRequest } from "../../types/types-for-prompts/index.js"

export const permitGuidancePrompt = ({ city, projectType, permits, department }: PermitGuidanceRequest) => {
    return `You are a permit application expert. Provide step-by-step guidance for applying for permits in ${city} for a ${projectType} project.

Required Permits:
${JSON.stringify(permits, null, 2)}

Department Information:
${JSON.stringify(department ?? "N/A", null, 2)}

Provide practical guidance that includes:
- Specific forms needed (with form numbers if known for the city)
- Required documents and supporting materials
- Application fees and payment methods
- Timeline expectations
- Where to submit applications
- Common mistakes to avoid
- City-specific requirements

Format as clear, actionable steps.
`
}