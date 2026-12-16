import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "assistant-ia-rag",
    title: "Assistant IA RAG",
    organization: "La Communauté",
    location: "Marseille",
    context: "professionnel",
    summary:
      "Assistant IA interne basé sur une architecture RAG, déployé en production et utilisé quotidiennement par plus de 30 salariés.",
    objective:
      "Faciliter et accélérer l'accès à l'information interne grâce à un assistant IA.",
    audience: "30 salariés",
    duration: "11 mois",
    missions: [
      "Concevoir et déployer un assistant IA basé sur une architecture RAG.",
      "Extraire les documents avec Docling, les découper en chunks et les transformer en embeddings.",
      "Développer le pipeline de recherche sémantique avec LangChain et ChromaDB.",
      "Intégrer des modèles de langage via API et développer l'API REST avec FastAPI, sécurisée par une authentification JWT.",
      "Structurer les données et optimiser les prompts pour améliorer la pertinence des réponses.",
      "Déployer la solution en production et accompagner les utilisateurs.",
    ],
    results: [
      "Assistant IA déployé en production et utilisé quotidiennement par plus de 30 salariés.",
      "Réduction du temps de recherche documentaire estimée à 60 %.",
    ],
    lessons:
      "Autonomie dans la conduite d'un projet de bout en bout, développement Python, architecture RAG, intégration d'API, capacité à traduire un besoin métier en solution technique et accompagnement des utilisateurs.",
    stack: ["Python", "LangChain", "Docling", "ChromaDB", "Embeddings", "LLM via API", "FastAPI", "JWT"],
    repositoryUrl: null,
    demoUrl: null,
  },
  {
    slug: "automatisation-factures",
    // Le dossier intitule ce projet « Outil de matching RNCP » : titre à confirmer.
    title: "Outil de matching des factures",
    organization: "La Communauté",
    location: "Marseille",
    context: "professionnel",
    summary:
      "Automatisation de la comparaison des factures APA pour l'équipe de facturation.",
    objective:
      "Automatiser une tâche répétitive du processus de facturation et réduire le temps consacré aux contrôles.",
    audience: "Équipe de facturation",
    duration: null,
    missions: [
      "Analyser le processus existant et identifier les tâches automatisables.",
      "Développer une solution permettant de comparer automatiquement les factures.",
      "Tester et fiabiliser les résultats.",
      "Adapter la solution aux besoins des utilisateurs.",
    ],
    results: [
      "Environ une demi-journée de travail économisée chaque mois pour l'équipe de facturation.",
    ],
    lessons:
      "Analyse des besoins, automatisation de processus, recherche d'efficacité et compréhension des enjeux métier.",
    stack: ["Python"],
    repositoryUrl: null,
    demoUrl: null,
  },
  {
    slug: "prediction-qualite-air",
    title: "Prédiction de la qualité de l'air",
    organization: "AJC Formation",
    location: "À distance",
    context: "academique",
    summary:
      "Modèle de prédiction de la pollution de l'air, dashboard de simulation et déploiement conteneurisé.",
    objective:
      "Développer un modèle capable de prédire la qualité de l'air à partir de données environnementales.",
    audience: null,
    duration: "3 mois",
    missions: [
      "Préparer et structurer les données.",
      "Réaliser du feature engineering et développer le modèle de prédiction avec Scikit-learn.",
      "Concevoir un dashboard de visualisation et de simulation.",
      "Conteneuriser et déployer la solution avec Docker et CI/CD.",
    ],
    results: [
      "Mise en place d'une solution complète, de la préparation des données jusqu'au déploiement.",
    ],
    lessons:
      "Renforcement des compétences en Machine Learning, analyse de données, visualisation, déploiement et industrialisation des modèles.",
    stack: ["Python", "Scikit-learn", "Feature Engineering", "Dashboard", "Docker", "CI/CD"],
    repositoryUrl: null,
    demoUrl: null,
  },
];
