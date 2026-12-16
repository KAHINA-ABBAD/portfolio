import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { PageHeader } from "@/components/ui/PageHeader";
import { AssistantVisual } from "@/components/headers/PageVisuals";
import { ASSISTANT_NAME } from "@/lib/chat/persona";
import { Highlight, Section } from "@/components/ui/Section";

export const metadata: Metadata = pageMetadata({
  title: "Assistant IA",
  description: "Posez vos questions sur le parcours, les compétences et les projets de Kahina HINNI, Ingénieure Data & Intelligence Artificielle.",
  path: "/assistant",
});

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
      <Section id="discussion" className="pt-12" next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}>
        <ChatPanel className="mx-auto max-w-3xl shadow-sm" heightClassName="h-[28rem] lg:h-80" initialQuestion={initialQuestion} />
      </Section>
    </>
  );
}
