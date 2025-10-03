import { ProjectInput } from "../../types/types-for-prompts/index.js"

export const projectTimelinePromp = ({ projectType, size, startDate, tasksToUse }: ProjectInput) => {
    return `You are a construction scheduling expert. Based on the following inputs, create a detailed and realistic timeline:

Project Type: ${projectType}
Project Size: ${size}
Start Date: ${startDate}
Major Tasks: ${tasksToUse.join(', ')}

Generate a timeline that includes:
1. Estimated duration for each task (use hours, days, weeks, or months based on project size)
2. Logical task sequencing with clear dependencies
3. Start and end period for each task
4. Task category (e.g., structural, mechanical, finishing)
5. Identification of tasks on the critical path
6. Total project duration
7. Estimated project completion date
8. Practical recommendations to optimize the schedule

⚠️ For small projects (under 1 week), use *hours*.
⚠️ For medium-sized projects, use *days or weeks*.
⚠️ For large projects, use *weeks or months*.

Return only valid JSON in the following format:

{
  "timeline": [
    {
      "task": string,
      "duration": number,
      "durationUnit": string,
      "startPeriod": number,
      "endPeriod": number,
      "category": string,
      "dependencies": [string],
      "criticalPath": boolean
    }
  ],
  "totalDuration": number,
  "totalDurationUnit": string,
  "projectEndDate": string,
  "criticalPathTasks": [string],
  "recommendations": [string]
}`;
};
