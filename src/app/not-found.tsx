import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-sm font-semibold text-blush-300">Erreur 404</p>
      <h1 className="mt-3 text-4xl font-bold">Page introuvable</h1>
      <p className="mt-4 text-fg-muted">La page que vous cherchez n&apos;existe pas ou a été déplacée.</p>
      <ButtonLink href="/" className="mt-8">
        Retour à l&apos;accueil
      </ButtonLink>
    </Container>
  );
}
