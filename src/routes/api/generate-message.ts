import { createFileRoute } from "@tanstack/react-router";
import { chat } from "@tanstack/ai";
import { createOpenaiChat } from "@tanstack/ai-openai";
import type { MessageSchema } from "@/types";
import { CHAT_MODEL, errorResponse, getApiKey, missingKeyResponse } from "@/server/ai.server";

const SYSTEM_PROMPT = "You are a technical interview mentor. Do not exceed more than 50 words in your responses.";

async function handlePost(request: Request) {
  const apiKey = getApiKey(request);
  if (!apiKey) return missingKeyResponse();

  const json = await request.json();
  const messages: MessageSchema[] = Array.isArray(json?.messages) ? json.messages : [];

  try {
    const { text } = await chat({
      adapter: createOpenaiChat(CHAT_MODEL, apiKey),
      threadId: crypto.randomUUID(),
      systemPrompts: [SYSTEM_PROMPT],
      messages: messages.map((message) => ({
        role: message.role === "assistant" ? ("assistant" as const) : ("user" as const),
        content: message.content,
      })),
      // No reasoning pass and short answers keep time-to-reply low.
      reasoning: "off",
      modelOptions: {
        verbosity: "low",
        max_output_tokens: 300,
      },
      stream: false,
    });

    const generatedMessage: MessageSchema = { role: "assistant", content: text };
    return Response.json(generatedMessage);
  } catch (error) {
    return errorResponse("Failed to generate message", error);
  }
}

export const Route = createFileRoute("/api/generate-message")({
  server: {
    handlers: {
      POST: ({ request }) => handlePost(request),
    },
  },
});
