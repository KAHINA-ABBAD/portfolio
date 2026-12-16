import Image from "next/image";
import Link from "next/link";
import { getProfile } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "./SocialLinks";

export async function Footer() {
  const profile = await getProfile();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-white/10 text-fg-muted">
      <Container className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Image src="/logo-kh.png" alt="" width={120} height={80} className="-ml-3 h-20 w-auto mix-blend-screen" />
          <p className="mt-4 font-name text-xl font-extrabold tracking-tight text-white">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="mt-1 text-sm">{profile.headline}</p>
          <p className="text-sm">{profile.location}</p>
        </div>

        <nav aria-label="Pied de page">
          <p className="mb-3 text-sm font-semibold text-white">Navigation</p>
          <ul className="grid grid-cols-2 gap-x-4 text-sm">
            {[...siteConfig.nav, { href: "/contact", label: "Contact" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-block py-2 transition-transform duration-200 hover:translate-x-1 hover:text-blush-300 md:py-1">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-sm font-semibold text-white">Me retrouver</p>
          <SocialLinks links={profile.socials} />
        </div>
      </Container>
      <div className="border-t border-white/10">
        {/* Marge basse sur mobile : le bouton flottant « Poser une question » ne cache pas le texte */}
        <Container className="pt-5 pb-24 text-xs text-fg-subtle md:pb-5">
          © {year} {profile.firstName} {profile.lastName}. Tous droits réservés.
        </Container>
      </div>
    </footer>
  );
}
