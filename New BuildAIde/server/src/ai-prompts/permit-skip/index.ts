import { PermitGuidanceRequest } from "../../types/types-for-prompts/index.js"

export const permitSkip = ({ projectType, permits, city }: PermitGuidanceRequest) => {
    return `You are a building code compliance expert. Explain the consequences of skipping required permits for a ${projectType} project in ${city}.

Required Permits Being Skipped:
${JSON.stringify(permits, null, 2)}

Provide a comprehensive analysis covering:
- Legal consequences and potential fines
- Safety risks and liability issues
- Insurance implications
- Resale/property value impacts
- Code enforcement actions
- Retroactive permit requirements
- Cost of bringing work up to code

Be factual and informative while emphasizing the importance of proper permitting. Include city-specific enforcement policies if known.`
}