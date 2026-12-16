/**
 * Ada, l'assistante virtuelle du portfolio de Kahina.
 *
 * Aucun appel réseau, aucun LLM. Le fonctionnement suit cinq étapes :
 *   1. Question du visiteur (bouton prédéfini ou saisie libre)
 *   2. Normalisation du texte (minuscules, accents, mots inutiles, synonymes)  → nlu.ts
 *   3. Reconnaissance de l'intention (mots-clés)                                 → nlu.ts
 *   4. Base de connaissances (réponses et données structurées sur Kahina)        → knowledge-base.ts
 *   5. Réponse d'Ada (réponse prédéfinie + questions de relance)
 * Pourra être remplacée par l'appel à une route API (pipeline RAG + LLM).
 */
import { knowledgeBase, UNKNOWN } from "./knowledge-base";
import { detectLanguage, recognizeIntent } from "./nlu";
import type { ChatReply } from "./types";

export function getMockReply(question: string): ChatReply {
  const lang = detectLanguage(question);
  const entry = recognizeIntent(question, knowledgeBase) ?? UNKNOWN;
  const answer = entry.answer[lang];

  return {
    content: answer.text.join("\n\n"),
    sources: answer.sources ?? [],
    suggestions: entry.suggestions[lang],
  };
}
