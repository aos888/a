import OpenAI from "openai";
import { NextResponse } from "next/server";

type GenerateRequest = {
  industry?: string;
  problem?: string;
};

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      {
        error:
          "OPENAI_API_KEY is not configured. Add it to your environment before generating solutions.",
      },
      { status: 500 },
    );
  }

  try {
    const { industry, problem } = (await request.json()) as GenerateRequest;

    if (!industry || !problem || !problem.trim()) {
      return NextResponse.json(
        { error: "Both industry and problem are required." },
        { status: 400 },
      );
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      input: [
        {
          role: "system",
          content:
            "You are a DX consultant. Provide practical and concise digital transformation recommendations.",
        },
        {
          role: "user",
          content: `
Industry: ${industry}
Problem: ${problem.trim()}

Return a concise response with these sections:
1) Root causes
2) Recommended solution
3) 30-day action plan
4) KPIs to track
`,
        },
      ],
    });

    const solution = response.output_text?.trim();
    if (!solution) {
      return NextResponse.json(
        { error: "No solution text was returned by the model." },
        { status: 502 },
      );
    }

    return NextResponse.json({ solution });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unexpected error while generating a DX solution.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
