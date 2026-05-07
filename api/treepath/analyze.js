import OpenAI from "openai";
import { treepathKnowledge, treepathSystemPrompt } from "../../src/data/treepathSkill.js";
import { treepathResponseSchema } from "../../src/data/treepathSchema.js";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.OPENAI_API_KEY) {
    return response.status(500).json({ error: "OPENAI_API_KEY is not configured on the server." });
  }

  try {
    const { jdText, abilityInput } = request.body || {};
    if (!jdText || !abilityInput) {
      return response.status(400).json({ error: "jdText and abilityInput are required." });
    }

    const aiResponse = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-5-mini",
      input: [
        {
          role: "system",
          content: treepathSystemPrompt,
        },
        {
          role: "user",
          content: JSON.stringify(
            {
              task: "生成 TreePath 个人岗位解读、能力诊断、4 周行动路线和项目作品集建议。",
              jdText,
              abilityInput,
              knowledge: treepathKnowledge,
            },
            null,
            2,
          ),
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "treepath_analysis",
          strict: true,
          schema: treepathResponseSchema,
        },
      },
    });

    const output = JSON.parse(aiResponse.output_text);
    return response.status(200).json(output);
  } catch (error) {
    console.error(error);
    return response.status(500).json({
      error: error.message || "TreePath AI analysis failed.",
    });
  }
}
