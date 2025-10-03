import OpenAI from "openai";
import { ChatMessage } from "../types/types-for-prompts/index.js";

export const openaiInstance = async ({ messages, formatJSON = true }: { messages: ChatMessage[], formatJSON: boolean }) => {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
            messages: messages,
            temperature: 0.2,
            response_format: { type: formatJSON ? "json_object" : "text" },
        });

        const result = formatJSON ? JSON.parse(response.choices[0].message.content || '{}') : response.choices[0].message.content;
        return result;
    } catch (error: any) {
        console.error("OpenAI API error:", {
            message: error.message,
            stack: error.stack,
            inputMessages: messages,
            formatJSON,
        });
        throw error;

    }

}