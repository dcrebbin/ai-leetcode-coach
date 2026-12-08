import { createFileRoute } from "@tanstack/react-router";
import { generateTranscription } from "@tanstack/ai";
import { createOpenaiTranscription } from "@tanstack/ai-openai";
import { TRANSCRIPTION_MODEL, errorResponse, getApiKey, missingKeyResponse } from "@/server/ai.server";

async function handlePost(request: Request) {
  const apiKey = getApiKey(request);
  if (!apiKey) return missingKeyResponse();

  const formData = await request.formData();
  const audio = formData.get("file");
  if (!(audio instanceof Blob)) {
    return Response.json({ error: "Expected an audio file in the 'file' field" }, { status: 400 });
  }

  try {
    const result = await generateTranscription({
      adapter: createOpenaiTranscription(TRANSCRIPTION_MODEL, apiKey),
      threadId: crypto.randomUUID(),
      audio,
      language: "en",
    });
    return Response.json({ transcript: result.text });
  } catch (error) {
    return errorResponse("Failed to transcribe audio", error);
  }
}

export const Route = createFileRoute("/api/speech-to-text")({
  server: {
    handlers: {
      POST: ({ request }) => handlePost(request),
    },
  },
});
