"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

// Sur ordinateur, le bouton « Me contacter » remplace le lien Contact ;
// sur mobile (pas de bouton), le lien reste dans le menu déroulant.
const NAV = siteConfig.nav;
const MOBILE_NAV = [...siteConfig.nav, { href: "/contact", label: "Contact", icon: "mail" as const }];

/** Barre de navigation : logo, liens (pastille rose sur la page active), bouton « Me contacter ». */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled ? "border-white/10 bg-surface/90 backdrop-blur-xl" : "border-transparent",
      )}
    >
      <Container className="flex h-20 items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="Accueil — Kahina HINNI">
          <Image
            src="/logo-kh.png"
            alt=""
            width={96}
            height={64}
            preload
            className="h-16 w-auto mix-blend-screen"
          />
        </Link>

        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex items-center gap-2">
            {NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "press block rounded-full px-4 py-2 text-sm font-medium",
                      active
                        ? "bg-gradient-to-r from-rose to-orchid text-white shadow-lg shadow-rose/30"
                        : "text-fg-soft hover:bg-white/10 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href="/contact"
          data-ripple
          aria-current={isActive(pathname, "/contact") ? "page" : undefined}
          className={cn(
            "press group hidden items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white lg:inline-flex",
            isActive(pathname, "/contact")
              ? "bg-gradient-to-r from-rose to-orchid shadow-lg shadow-rose/30"
              : "ring-1 ring-white/25 ring-inset hover:bg-white/10 hover:ring-blush-300",
          )}
        >
          <Icon name="mail" className="size-4 group-hover:animate-wiggle" />
          Me contacter
        </Link>

        <button
          type="button"
          className="press rounded-full p-2.5 text-white ring-1 ring-white/20 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
          <Icon name={open ? "close" : "menu"} className="size-5" />
        </button>
      </Container>

      {open ? (
        <Container className="pb-4 lg:hidden">
          <nav id="mobile-menu" aria-label="Navigation mobile" className="glass rounded-3xl p-2">
            <ul className="grid gap-1">
              {MOBILE_NAV.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "press flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium",
                        active ? "bg-gradient-to-r from-rose to-orchid text-white" : "text-fg-soft hover:bg-white/10",
                      )}
                    >
                      <Icon name={item.icon} className="size-5" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Container>
      ) : null}
    </header>
  );
}
