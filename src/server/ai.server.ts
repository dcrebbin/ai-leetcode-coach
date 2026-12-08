// Server-only AI configuration shared by the API routes.
// Models were picked for low latency: the "luna" tier is OpenAI's fastest
// current chat tier, and reasoning is turned off so replies start immediately.
export const CHAT_MODEL = "gpt-6-luna";
export const TRANSCRIPTION_MODEL = "gpt-transcribe";
export const TTS_MODEL = "gpt-4o-mini-tts";
export const TTS_VOICE = "alloy";

export function getApiKey(request: Request): string | null {
  const apiKey = request.headers.get("x-api-key")?.trim();
  return apiKey ? apiKey : null;
}

export function missingKeyResponse() {
  return Response.json({ error: "Missing OpenAI API key" }, { status: 401 });
}

export function errorResponse(label: string, error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`${label}:`, message);
  return Response.json({ error: message }, { status: 502 });
}
