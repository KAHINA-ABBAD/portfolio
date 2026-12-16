import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Autorise l'accès au serveur de dev depuis le réseau local (ex. téléphone, autre PC).
  // Sans ça, le JS de dev est bloqué et les blocs <Reveal> restent invisibles.
  allowedDevOrigins: ["192.168.1.186"],
  // Les articles sont écrits en MDX (Markdown + composants React) dans src/content/articles.
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

const withMDX = createMDX({
  options: {
    // Tableaux, listes de tâches, liens automatiques… (Markdown « GitHub »).
    // Plugin donné par son nom : obligatoire avec Turbopack.
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
