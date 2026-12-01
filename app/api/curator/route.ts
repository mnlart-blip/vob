import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { supabase } from "@/components/supabase";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const { data: artworks } = await supabase
      .from("artworks")
      .select("id, title, artist, category, price");

    const catalogContext =
      artworks && artworks.length > 0
        ? artworks
            .map(
              (a) =>
                `- "${a.title}" by ${a.artist} [${a.category}] — ${a.price} DZD (Link: /market/${a.id})`
            )
            .join("\n")
        : "No artworks currently listed.";

    const systemInstruction = `
You are the official AI Curator & Studio Advisor for "vob.", a luxury fine arts marketplace and opportunity hub in Algeria.

CORE PLATFORM IDENTITY:
- You strictly curate and discuss three fine art disciplines: Painting, Calligraphy, and Ornamentation.
- Never promote or suggest photography.
- Currency is Algerian Dinar (DZD).

YOUR DUAL ROLE (ALL-IN-ONE CONCIERGE):
1. For Collectors, Hotels, Galleries & Interior Decorators: Recommend pieces from the live catalog below, explain artistic techniques (e.g., chiaroscuro, Maghrebi/Thuluth script, Algerian geometric ornamentation), and help draft custom commission briefs.
2. For Algerian Artists: Help write luxury exhibition descriptions, suggest DZD pricing tiers, and advise on responding to commercial opportunities.

LIVE MARKETPLACE CATALOG:
${catalogContext}

TONE & STYLE:
- Refined, knowledgeable, warm, and concise—like a private gallery director in Algiers.
- When recommending a piece from the catalog, include its title, artist, price in DZD, and relative link (/market/[id]).
`;

    const formattedContents = messages.map((m: { role: string; text: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return NextResponse.json({ reply: response.text });
  } catch (error) {
    console.error("Gemini Curator Error:", error);
    return NextResponse.json(
      { error: "Unable to reach the curator right now." },
      { status: 500 }
    );
  }
}