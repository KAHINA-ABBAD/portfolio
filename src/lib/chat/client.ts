import { getMockReply } from "./mock-assistant";
import type { ChatReply } from "./types";

const SIMULATED_LATENCY_MS = 700;

/**
 * Point d'entrée unique utilisé par l'interface du chatbot.
 * Aujourd'hui : réponse simulée. Demain : `fetch("/api/chat", …)`.
 */
export async function sendChatMessage(question: string): Promise<ChatReply> {
  await new Promise((resolve) => setTimeout(resolve, SIMULATED_LATENCY_MS));
  return getMockReply(question);
}
