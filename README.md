# Portfolio — Kahina HINNI

Portfolio de Kahina HINNI, Data Scientist & Engineer à Marseille.

**Site en ligne : [www.kahinahinni.fr](https://www.kahinahinni.fr)**

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)

## Fonctionnalités

- **Pages** : accueil, à propos (parcours, expériences, formation, centres d'intérêt), compétences,
  projets, articles, assistant IA et contact.
- **Articles** écrits en MDX (Markdown + composants React), avec blocs de code et tableaux.
- **Formulaire de contact** qui envoie un vrai e-mail via [Resend](https://resend.com), avec
  validation côté client et serveur et un champ piège anti-spam.
- **Référencement** : titres et descriptions par page, URL canoniques, `sitemap.xml`, `robots.txt`,
  image d'aperçu générée (Open Graph) et données structurées schema.org (Person, TechArticle).
- **Assistant IA** (version de démonstration) qui répond à partir des données du portfolio.
- **Design** sombre prune et rose, animations légères désactivées si le visiteur a choisi
  « réduire les animations », sections plein écran sur ordinateur.

## Stack

| Domaine | Outils |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Langage | TypeScript (strict) |
| Style | Tailwind CSS v4, polices Inter, Bricolage Grotesque et Syne |
| Contenu | MDX (`@next/mdx`, `remark-gfm`) |
| E-mails | API Resend |
| Qualité | ESLint, GitHub Actions |
| Hébergement | Vercel |

## Démarrer en local

Prérequis : Node.js 20.9 ou plus récent.

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev                  # http://localhost:3000
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | serveur de développement |
| `npm run build` | build de production |
| `npm run start` | lance le build de production |
| `npm run check` | vérification des types + lint |

## Variables d'environnement

| Variable | Obligatoire | Rôle |
| --- | --- | --- |
| `RESEND_API_KEY` | oui | clé API Resend pour le formulaire de contact |
| `CONTACT_TO_EMAIL` | oui | adresse qui reçoit les messages |
| `CONTACT_FROM_EMAIL` | non | expéditeur vérifié (par défaut l'adresse de test de Resend) |

En local, elles vont dans `.env.local` (jamais envoyé sur GitHub). En production, elles se
règlent dans Vercel : *Settings → Environment Variables*.

## Structure

```
src/
├── app/                  routes (App Router)
│   ├── api/contact/      envoi du formulaire de contact
│   ├── articles/         liste et page de chaque article
│   ├── sitemap.ts, robots.ts, opengraph-image.tsx   référencement
│   ├── projets/          liste et page de chaque projet
│   └── …                 a-propos, competences, assistant, contact
├── components/
│   ├── ui/               briques génériques (Section, PageHeader, ButtonLink, Icon…)
│   ├── layout/           en-tête, pied de page, fond
│   ├── motion/           animations (Reveal, FitScreen, SpotlightCard…)
│   ├── headers/          illustrations des en-têtes de page
│   └── about/ articles/ chat/ contact/ home/ projects/ skills/ timeline/
├── content/articles/     articles en MDX + index.ts
├── data/                 contenu typé : profil, expériences, formation, compétences, projets
├── lib/
│   ├── content.ts        accès au contenu (les pages ne lisent jamais data/ directement)
│   ├── seo.ts            métadonnées des pages et données structurées
│   ├── chat/             client et assistant de démonstration
│   └── site.ts           adresse du site, mots-clés, navigation
└── mdx-components.tsx    rendu des liens dans les articles
public/images/            photos des centres d'intérêt
```

## Modifier le contenu

- **Parcours, compétences, projets** : fichiers de `src/data/`.
- **Nouvel article** :
  1. créer `src/content/articles/mon-article.mdx` en commençant par
     `export const metadata = { title, description, date, category, tags, readingTime }` ;
  2. l'importer et l'ajouter à la liste dans `src/content/articles/index.ts`.

## Déploiement

Chaque envoi sur la branche `main` :

1. lance la vérification GitHub Actions (types, lint, build) ;
2. redéploie automatiquement le site sur Vercel.

## Évolutions prévues

- Assistant IA branché sur un vrai pipeline RAG (route `/api/chat`), seul
  `src/lib/chat/client.ts` est à modifier.
- Nom de domaine personnalisé et expéditeur e-mail vérifié.

---

© Kahina HINNI — le code peut servir d'inspiration ; les textes et le contenu personnel restent la
propriété de l'autrice.
