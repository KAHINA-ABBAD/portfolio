"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { ASSISTANT_NAME } from "@/lib/chat/persona";

// Le chat (et les données de l'assistante) n'est téléchargé qu'à l'ouverture de la bulle :
// la plupart des visiteurs ne l'ouvrent pas, inutile de le charger sur chaque page.
const ChatPanel = dynamic(() => import("./ChatPanel").then((mod) => mod.ChatPanel), {
  loading: () => <p className="rounded-b-2xl border border-t-0 border-line bg-surface-raised p-4 text-sm text-fg-muted">{ASSISTANT_NAME} arrive…</p>,
});

/** Bouton flottant présent sur toutes les pages, sauf la page dédiée à l'assistant. */
export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (pathname.startsWith("/assistant")) return null;

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open ? (
        <div
          id="chat-widget-panel"
          role="dialog"
          aria-label={`${ASSISTANT_NAME}, l'assistante de Kahina`}
          className="w-[calc(100vw-2rem)] max-w-sm shadow-2xl"
        >
          <div className="flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-rose to-orchid px-4 py-3 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <Icon name="sparkles" className="size-4" />
              {ASSISTANT_NAME} · l&apos;assistante de Kahina
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 hover:bg-white/10"
            >
              <Icon name="close" className="size-5" />
              <span className="sr-only">Fermer la discussion avec {ASSISTANT_NAME}</span>
            </button>
          </div>
          <ChatPanel className="rounded-t-none border-t-0" heightClassName="h-80" />
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="chat-widget-panel"
        data-ripple
        className="press group flex items-center gap-2 rounded-full bg-gradient-to-r from-rose to-orchid px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose/50"
      >
        <Icon name={open ? "close" : "chat"} className="size-5 group-hover:animate-wiggle" />
        <span>{open ? "Fermer" : `Demander à ${ASSISTANT_NAME}`}</span>
      </button>
    </div>
  );
}
