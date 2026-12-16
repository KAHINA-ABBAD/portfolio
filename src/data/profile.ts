import type { Profile } from "./types";

export const profile: Profile = {
  firstName: "Kahina",
  lastName: "HINNI",
  headline: "Ingénieure Data & Intelligence Artificielle",
  location: "Marseille",
  highlight: "Agent IA déployé en production, utilisé par plus de 30 salariés.",
  summary: [
    "Depuis mes premières expériences en informatique, ce qui m'attire particulièrement est la possibilité d'utiliser la technologie pour simplifier les tâches, faire gagner du temps et répondre concrètement aux besoins des utilisateurs.",
    "J'ai naturellement choisi de m'orienter vers la Data et l'Intelligence Artificielle, avec l'envie de concevoir des solutions utiles et adaptées aux problématiques des métiers.",
    "Actuellement en dernière année du Master « Expert IA / Data » à La Plateforme_, j'ai mis mes compétences en pratique chez La Communauté, où j'ai conçu et déployé en production un assistant IA basé sur une architecture RAG et automatisé la comparaison des factures APA.",
    "Ces expériences m'ont permis de gagner en autonomie et de comprendre qu'une solution technique doit avant tout répondre à un besoin concret.",
  ],
  languages: ["Anglais professionnel"],
  interests: [
    "Développement personnel & lecture",
    "Découverte du monde : Équateur, Jordanie, Portugal, Allemagne, Espagne",
  ],
  contact: {
    email: "hinnikahina@gmail.com",
  },
  socials: [
    { platform: "github", label: "GitHub", url: "https://github.com/KAHINA-ABBAD" },
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/kahina-hinni-marseille-data-ia-alternance-cdi-cdd/",
    },
    { platform: "email", label: "E-mail", url: "mailto:hinnikahina@gmail.com" },
  ],
  // Le CV du dossier contient une photo : à remplacer par une version sans photo.
  cvUrl: null,
};
