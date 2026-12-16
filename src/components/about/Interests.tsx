import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { TravelSlideshow } from "./TravelSlideshow";

/** Photo d'une pile de livres de développement personnel (Unsplash, licence libre). */
function BookPhoto() {
  return (
    <div className="relative h-56 overflow-hidden rounded-2xl ring-1 ring-white/10 lg:h-40">
      <Image
        src="/images/interets/livres-dev-perso.jpg"
        alt="Pile de livres de développement personnel"
        fill
        sizes="(min-width: 1024px) 34rem, 90vw"
        className="object-cover object-[center_30%] transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {/* Voile aux couleurs du site, qui s'efface au survol */}
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-tr from-plum-950/60 via-rose/10 to-orchid/20 transition-opacity duration-500 group-hover:opacity-0"
      />
    </div>
  );
}

/**
 * Centres d'intérêt illustrés. Le 1er intérêt (lecture) prend la photo de livres ;
 * le 2e (« Découverte du monde : pays, pays… ») prend le diaporama de voyage.
 */
export function Interests({ interests }: { interests: string[] }) {
  const [reading, travel] = interests;
  const [travelTitle, travelList] = (travel ?? "").split(":");
  const countries = (travelList ?? "")
    .split(",")
    .map((country) => country.trim())
    .filter(Boolean);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {reading ? (
        <Reveal>
          <article className="glass group flex h-full flex-col rounded-[2rem] p-8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-rose/15 sm:p-10 lg:p-7">
            <BookPhoto />
            <div className="mt-10 lg:mt-6">
              <p className="flex items-center gap-2 text-sm font-medium text-blush-300">
                <Icon name="sparkles" className="size-4" />
                Lecture
              </p>
              <h3 className="mt-2 text-2xl">{reading}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">
                Les livres de développement personnel nourrissent ma curiosité et ma façon d&apos;apprendre en continu.
              </p>
            </div>
          </article>
        </Reveal>
      ) : null}

      {travel ? (
        <Reveal delay={120}>
          <article className="glass group flex h-full flex-col rounded-[2rem] p-8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-orchid/15 sm:p-10 lg:p-7">
            <TravelSlideshow countries={countries} />
            <div className="mt-10 lg:mt-6">
              <p className="flex items-center gap-2 text-sm font-medium text-blush-300">
                <Icon name="pin" className="size-4" />
                Voyages
              </p>
              <h3 className="mt-2 text-2xl">{travelTitle?.trim()}</h3>
              <p className="mt-3 leading-relaxed text-fg-muted">
                {countries.length} pays découverts, et autant d&apos;occasions de m&apos;ouvrir à d&apos;autres cultures.
              </p>
            </div>
          </article>
        </Reveal>
      ) : null}
    </div>
  );
}
