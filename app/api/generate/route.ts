import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { filmType, tone, duration, scenes } = await req.json();

    const durationMap: Record<string, string> = {
      short: "Create a tight, punchy 30-second to 1-minute montage plan with 8-12 cuts.",
      medium: "Create a 1-3 minute montage with clear narrative arc and 15-20 scene beat breakdowns.",
      long: "Create a comprehensive 3-5 minute montage with multi-act structure, 25+ cut decisions, and full audio cues.",
      trailer: "Create a theatrical trailer plan structured in acts: cold open, setup, confrontation, climax, hook. Include tag.",
    };

    const prompt = `You are an expert film editor and trailer director. Create a detailed film montage / trailer editing plan for:

**Content Type:** ${filmType}
**Tone:** ${tone}
**Duration:** ${duration}
**Source Footage:** ${scenes}

${durationMap[duration] || durationMap.medium}

Provide a complete editing plan including:
1. **Montage Title** — Evocative name for this piece
2. **Opening Hook** — Exact first shot/frame with rationale
3. **Pacing Arc** — Shot-by-shot breakdown (scene, shot type, duration, transition)
4. **Audio Design** — Suggested music tracks, sound effects, audio cues at key moments
5. **Color Grade Notes** — LUT/look direction per section
6. **Text/Title Overlays** — Suggested text placement, typography, timing
7. **Emotional Journey** — Beat map: tension, release, climax moments
8. **Ending / CTA** — How the piece concludes and leaves impact

Be specific with shot types (ECU, Wide, POV, Slow-mo), transitions (match cut, J-cut, L-cut, wipe), and timestamps.`;

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "API key not configured" }, { status: 500 });

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.85, max_tokens: 3000 }),
    });

    if (!response.ok) {
      const err = await response.text();
      return NextResponse.json({ error: `DeepSeek API error: ${err}` }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json({ montage: data.choices?.[0]?.message?.content || "No content generated." });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
