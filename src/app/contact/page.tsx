import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactVisual } from "@/components/headers/PageVisuals";
import { Highlight, Section } from "@/components/ui/Section";
import { getProfile } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contacter Kahina HINNI, Ingénieure Data & Intelligence Artificielle à Marseille.",
  path: "/contact",
});

export default async function ContactPage() {
  const profile = await getProfile();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Une question, une <Highlight>collaboration</Highlight>&nbsp;?
          </>
        }
        description={
          <p>Une question sur mon parcours ou sur l&apos;un de mes projets&nbsp;? Écrivez-moi.</p>
        }
        visual={<ContactVisual />}
        next={{ href: "#ecrire", label: "M'écrire" }}
      />
      <Section id="ecrire" next={{ href: "#haut", label: "Revenir en haut", direction: "up" }}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold">Coordonnées</h2>
              <ul className="mt-5 space-y-4 text-fg-soft">
                <li className="flex items-center gap-3">
                  <Icon name="mail" className="size-5 text-blush-300" />
                  <a href={`mailto:${profile.contact.email}`} className="hover:text-fg hover:underline">
                    {profile.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Icon name="pin" className="size-5 text-blush-300" />
                  {profile.location}
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-semibold">Réseaux</h2>
              <SocialLinks links={profile.socials} className="mt-3" />
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
