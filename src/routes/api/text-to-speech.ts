import { createFileRoute } from "@tanstack/react-router";
import { generateSpeech } from "@tanstack/ai";
import { createOpenaiSpeech } from "@tanstack/ai-openai";
import { TTS_MODEL, TTS_VOICE, errorResponse, getApiKey, missingKeyResponse } from "@/server/ai.server";

async function handlePost(request: Request) {
  const apiKey = getApiKey(request);
  if (!apiKey) return missingKeyResponse();

  const { text } = await request.json();
  if (typeof text !== "string" || text.trim() === "") {
    return Response.json({ error: "Expected some text to speak" }, { status: 400 });
  }

  try {
    const result = await generateSpeech({
      adapter: createOpenaiSpeech(TTS_MODEL, apiKey),
      threadId: crypto.randomUUID(),
      text,
      voice: TTS_VOICE,
      format: "mp3",
    });
    return new Response(Buffer.from(result.audio, "base64"), {
      headers: { "Content-Type": "audio/mpeg" },
    });
  } catch (error) {
    return errorResponse("Failed to generate speech", error);
  }
}

export const Route = createFileRoute("/api/text-to-speech")({
  server: {
    handlers: {
      POST: ({ request }) => handlePost(request),
    },
  },
});
