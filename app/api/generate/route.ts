import { NextResponse } from "next/server";
import { generateAgentReply, PlainMessage } from "@/lib/agent";

export async function POST(request: Request) {
  try {
    const { messages, config } = (await request.json()) as {
      messages: PlainMessage[];
      config: string;
    };

    if (!messages?.length || !config) {
      return NextResponse.json({ error: "Missing payload" }, { status: 400 });
    }

    const reply = await generateAgentReply({ messages, config });
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("/api/generate failed", error);
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 });
  }
}
