import type { SkillCategory } from "./types";

/** Niveaux repris du CV (nombre de points pleins sur 5). */
export const skillCategories: SkillCategory[] = [
  {
    id: "genai",
    title: "GenAI & LLM Systems",
    description: "Conception d'assistants IA et de pipelines RAG.",
    skills: [
      { name: "RAG (Retrieval-Augmented Generation)", level: 4 },
      { name: "LangChain · ChromaDB · Embeddings", level: 4 },
      { name: "Prompt Engineering", level: 4 },
      { name: "Claude API (Anthropic)", level: 4 },
    ],
  },
  {
    id: "data-ml",
    title: "Data Engineering & ML",
    description: "Préparation des données, modélisation et apprentissage automatique.",
    skills: [
      { name: "Python (Pandas, NumPy)", level: 4 },
      { name: "SQL (SQLite, MySQL)", level: 4 },
      { name: "Feature Engineering · Scikit-learn", level: 3 },
      { name: "NLP · TensorFlow", level: 3 },
    ],
  },
  {
    id: "dataviz-mlops",
    title: "Data Viz & MLOps",
    description: "Restitution des résultats et mise en production.",
    skills: [
      { name: "Power BI & Power Query", level: 3 },
      { name: "Plotly, Matplotlib, Seaborn · Streamlit", level: 5 },
      { name: "Docker · CI/CD (Jenkins, GitLab)", level: 3 },
      { name: "APIs REST (FastAPI)", level: 4 },
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    description: "Savoir-être au service des équipes métier.",
    skills: [
      { name: "Communication & vulgarisation", level: 5 },
      { name: "Esprit d'équipe · Esprit critique", level: 5 },
      { name: "Autonomie & initiative", level: 5 },
    ],
  },
];
