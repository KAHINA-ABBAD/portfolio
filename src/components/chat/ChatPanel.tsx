"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { sendChatMessage } from "@/lib/chat/client";
import { STARTER_QUESTIONS } from "@/lib/chat/knowledge-base";
import { ASSISTANT_NAME } from "@/lib/chat/persona";
import type { ChatMessage } from "@/lib/chat/types";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { ChatMessageBubble } from "./ChatMessageBubble";

const MAX_LENGTH = 500;

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: `Bonjour, je suis ${ASSISTANT_NAME}, l'assistante virtuelle du portfolio de Kahina HINNI.\n\nRecruteur, responsable technique ou professionnel de la Data et de l'IA : posez-moi vos questions sur son parcours, ses compétences et ses projets, en français ou en anglais.`,
  suggestions: STARTER_QUESTIONS,
};

let counter = 0;
function nextId(): string {
  counter += 1;
  return `msg-${Date.now()}-${counter}`;
}

interface ChatPanelProps {
  className?: string;
  /** Hauteur de la zone de messages (classe Tailwind) */
  heightClassName?: string;
  /** Question posée automatiquement à l'ouverture (lien depuis l'accueil) */
  initialQuestion?: string;
}

export function ChatPanel({ className, heightClassName = "h-96", initialQuestion }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inputId = useId();

  const askedInitial = useRef(false);
  useEffect(() => {
    if (!initialQuestion || askedInitial.current) return;
    askedInitial.current = true;
    void ask(initialQuestion);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- question initiale posée une seule fois
  }, [initialQuestion]);

  useEffect(() => {
    // Défile uniquement la liste des messages, jamais la page entière
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, pending]);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || pending) return;

    setError(null);
    setInput("");
    setMessages((previous) => [...previous, { id: nextId(), role: "user", content: text }]);
    setPending(true);

    try {
      const reply = await sendChatMessage(text);
      setMessages((previous) => [
        ...previous,
        {
          id: nextId(),
          role: "assistant",
          content: reply.content,
          sources: reply.sources,
          suggestions: reply.suggestions,
        },
      ]);
    } catch {
      setError(`${ASSISTANT_NAME} fait une petite pause (même les IA en ont besoin). Réessayez dans un instant.`);
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void ask(input);
  }

  // Relances de la dernière réponse d'Ada (questions de départ à l'ouverture), sans celles déjà posées
  const lastMessage = messages[messages.length - 1];
  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.content));
  const suggestions =
    !pending && lastMessage?.role === "assistant"
      ? (lastMessage.suggestions ?? []).filter((question) => !asked.has(question))
      : [];
  const showSuggestions = suggestions.length > 0;

  return (
    <div className={cn("flex flex-col overflow-hidden rounded-2xl border border-line bg-surface-raised", className)}>
      <ul
        ref={listRef}
        className={cn("flex flex-col gap-3 overflow-y-auto p-4", heightClassName)}
        aria-live="polite"
        aria-relevant="additions"
        aria-label={`Conversation avec ${ASSISTANT_NAME}, l'assistante de Kahina`}
      >
        {messages.map((message) => (
          <ChatMessageBubble key={message.id} message={message} />
        ))}
        {pending ? (
          <li className="flex justify-start" aria-label={`${ASSISTANT_NAME} rédige une réponse`}>
            <span className="flex gap-1 rounded-2xl rounded-bl-sm bg-surface-muted px-4 py-3">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="size-1.5 animate-bounce rounded-full bg-fg-subtle"
                  style={{ animationDelay: `${dot * 150}ms` }}
                />
              ))}
            </span>
          </li>
        ) : null}
      </ul>

      {showSuggestions ? (
        <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => void ask(suggestion)}
              className="press rounded-full border border-line px-3 py-1 text-xs font-semibold text-plum-200 hover:border-violet hover:bg-violet hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>
      ) : null}

      {error ? (
        <p role="alert" className="border-t border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-300">
          {error}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} className="flex items-end gap-2 border-t border-line p-3">
        <label htmlFor={inputId} className="sr-only">
          Votre question
        </label>
        <input
          id={inputId}
          type="text"
          value={input}
          maxLength={MAX_LENGTH}
          onChange={(event) => setInput(event.target.value)}
          placeholder={`Posez votre question à ${ASSISTANT_NAME}…`}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-lg border border-line px-3 py-2.5 text-sm placeholder:text-fg-subtle focus:border-blush-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending || input.trim().length === 0}
          className="grid size-10 shrink-0 place-items-center press rounded-full bg-gradient-to-r from-rose to-orchid text-white hover:scale-110 hover:shadow-lg hover:shadow-rose/40 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Icon name="send" className="size-5" />
          <span className="sr-only">Envoyer</span>
        </button>
      </form>
    </div>
  );
}
