import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { AssistantVisual } from "@/components/headers/PageVisuals";
import { ASSISTANT_NAME } from "@/lib/chat/persona";
import { Highlight, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Assistant IA",
  description: "Posez vos questions sur le parcours, les compétences et les projets de Kahina HINNI, Ingénieure Data & Intelligence Artificielle.",
  path: "/assistant",
});

/** Les cinq étapes d'une réponse d'Ada (voir src/lib/chat/mock-assistant.ts) */
const HOW_IT_WORKS = [
  { title: "Question du visiteur", text: "Un bouton de question prédéfinie ou une saisie libre, en français ou en anglais." },
  { title: "Normalisation du texte", text: "Minuscules, accents retirés, mots inutiles supprimés, synonymes regroupés." },
  { title: "Reconnaissance de l'intention", text: "Les mots-clés de la question sont comparés aux intentions connues." },
  { title: "Base de connaissances", text: "Réponses et données structurées sur le parcours, les compétences et les projets." },
  { title: `Réponse d'${ASSISTANT_NAME}`, text: "Une réponse prédéfinie, ses sources, et des questions pour aller plus loin." },
];

interface AssistantPageProps {
  searchParams: Promise<{ q?: string | string[] }>;
}

export default async function AssistantPage({ searchParams }: AssistantPageProps) {
  const { q } = await searchParams;
  const initialQuestion = typeof q === "string" ? q.slice(0, 500) : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Assistant IA"
        title={
          <>
            Je vous présente <Highlight>{ASSISTANT_NAME}</Highlight>, mon assistante.
          </>
        }
        description={
          <p>
            Elle connaît mon parcours, mes compétences et mes projets, et répond aux questions des recruteurs comme des professionnels de la Data et de l&apos;IA, exemples et chiffres à l&apos;appui.
            Si elle ne sait pas, elle le dit plutôt que d&apos;inventer.
          </p>
        }
        visual={<AssistantVisual />}
        next={{ href: "#discussion", label: `Discuter avec ${ASSISTANT_NAME}` }}
      />
      <Section id="discussion" className="pt-12" next={{ href: "#fonctionnement", label: `Comment fonctionne ${ASSISTANT_NAME}` }}>
        <ChatPanel className="mx-auto max-w-3xl shadow-sm" heightClassName="h-[28rem] lg:h-80" initialQuestion={initialQuestion} />
      </Section>
      <Section
        id="fonctionnement"
        eyebrow="Sous le capot"
        title={
          <>
            Comment fonctionne <Highlight>{ASSISTANT_NAME}</Highlight>
          </>
        }
        description="Pas de boîte noire : chaque réponse suit le même chemin, et repose uniquement sur des informations vérifiées."
        next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}
      >
        <ol className="grid gap-4 md:grid-cols-5">
          {HOW_IT_WORKS.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 80} className="glass relative rounded-2xl p-5">
              <span className="font-display text-sm font-semibold text-blush-300">0{index + 1}</span>
              <h3 className="mt-2 text-lg leading-snug">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
    </>
  );
}
