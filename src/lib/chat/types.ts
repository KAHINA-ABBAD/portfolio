export type ChatRole = "user" | "assistant";

export interface ChatSource {
  label: string;
  href: string;
}

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  sources?: ChatSource[];
}

export interface ChatReply {
  content: string;
  sources: ChatSource[];
}
