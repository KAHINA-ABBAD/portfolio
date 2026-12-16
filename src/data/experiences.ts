import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    id: "la-communaute",
    title: "Cheffe de projet IA & Automatisation",
    company: "La Communauté",
    location: "Marseille",
    durationLabel: "Oct. 2025 — Sept. 2026 · 11 mois",
    achievements: [
      "Conception et déploiement, seule, d'un assistant IA utilisé par plus de 30 salariés au quotidien.",
      "Réduction d'une demi-journée de travail pour l'équipe facturation grâce à l'automatisation de la comparaison des factures APA / La Communauté.",
      "Réduction du temps de recherche documentaire estimée à 60 % grâce au système RAG.",
    ],
  },
  {
    id: "ajc-qualite-air",
    title: "Prédiction de la qualité de l'air",
    company: "AJC Formation",
    location: "À distance",
    durationLabel: "Déc. 2024 — Fév. 2025 · 3 mois",
    achievements: [
      "Construction d'un modèle prédictif de pollution (Scikit-learn) avec feature engineering avancé.",
      "Livraison d'un dashboard interactif de visualisation et mise en production via Docker + CI/CD.",
    ],
  },
  {
    id: "le-wagon",
    title: "Assistante professeur Data Science",
    company: "Le Wagon",
    location: "Marseille",
    durationLabel: "Nov. 2022 — Juil. 2023 · 9 mois",
    achievements: [
      "Accompagnement de 3 promotions d'étudiants sur Python, SQL, machine learning et visualisation.",
      "Taux de satisfaction moyen de 9/10 sur les retours étudiants.",
    ],
  },
];
