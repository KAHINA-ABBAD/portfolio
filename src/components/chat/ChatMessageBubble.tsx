import Link from "next/link";
import { ASSISTANT_NAME } from "@/lib/chat/persona";
import type { ChatMessage } from "@/lib/chat/types";
import { cn } from "@/lib/cn";

export function ChatMessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <li className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isUser ? "rounded-br-sm bg-gradient-to-r from-rose to-orchid text-white" : "rounded-bl-sm bg-surface-muted text-fg-soft",
        )}
      >
        <span className="sr-only">{isUser ? "Vous :" : `${ASSISTANT_NAME} :`}</span>
        <p className="whitespace-pre-line">{message.content}</p>
        {message.sources && message.sources.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-1.5 border-t border-line pt-2">
            <span className="text-xs text-fg-subtle">Sources :</span>
            {message.sources.map((source) =>
              source.href.startsWith("http") ? (
                // Lien externe (GitHub…) : ouvert dans un nouvel onglet pour ne pas perdre la conversation
                <a
                  key={source.href}
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-blush-200 underline-offset-2 hover:underline"
                >
                  {source.label} ↗
                </a>
              ) : (
                <Link
                  key={source.href}
                  href={source.href}
                  className="text-xs font-medium text-blush-200 underline-offset-2 hover:underline"
                >
                  {source.label}
                </Link>
              ),
            )}
          </div>
        ) : null}
      </div>
    </li>
  );
}
