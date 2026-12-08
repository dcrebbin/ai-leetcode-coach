export interface MessageSchema {
  role: "assistant" | "user" | "system" | "question";
  content: string;
}
