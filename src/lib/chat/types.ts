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
  /** Questions de relance proposées sous la réponse */
  suggestions?: string[];
}

export interface ChatReply {
  content: string;
  sources: ChatSource[];
  suggestions?: string[];
}
