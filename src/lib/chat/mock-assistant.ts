/**
 * Ada, l'assistante (simulée) de Kahina.
 *
 * Aucun appel réseau, aucun LLM : détection de mots-clés et réponses écrites à l'avance.
 * Ton : professionnel et argumenté pour les questions de recruteurs et de professionnels
 * Data / IA, plus léger pour la politesse. Les FAITS viennent toujours des données du
 * portfolio. Les petites touches d'humour portent sur Ada
 * elle-même, jamais sur des informations inventées à propos de Kahina.
 * Sera remplacée par l'appel à la route API du pipeline RAG.
 */
import { education } from "@/data/education";
import { experiences } from "@/data/experiences";
import { githubProfileUrl, githubProjects } from "@/data/github-projects";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { ASSISTANT_NAME } from "./persona";
import type { ChatReply, ChatSource } from "./types";

type Lang = "fr" | "en";

interface Intent {
  id: string;
  keywords: string[];
  /** Multiplie le score : un sujet précis l'emporte sur un mot générique comme « projet » */
  weight?: number;
  answer: (lang: Lang) => ChatReply;
}

// Mots outils typiques de chaque langue : on compte les mots entiers, pas les morceaux
// (sinon « contacter » serait pris pour l'anglais « contact »).
const EN_WORDS = [
  "what", "who", "how", "which", "where", "when", "why", "does", "do", "is", "are", "she", "her", "you", "your",
  "tell", "me", "about", "can", "the", "a", "an", "of", "and", "hello", "hi", "thanks", "thank", "skills",
  "projects", "experience", "available", "hire", "should", "we", "favourite", "favorite",
];
const FR_WORDS = [
  "quel", "quelle", "quels", "quelles", "qui", "comment", "pourquoi", "ou", "est", "elle", "ses", "son", "sa",
  "le", "la", "les", "des", "une", "un", "du", "de", "et", "tu", "vous", "moi", "bonjour", "salut", "merci",
  "parle", "presente", "raconte", "competences", "projets", "formation", "recruter", "contacter",
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’`]/g, "'");
}

function detectLanguage(text: string): Lang {
  const words = normalize(text).split(/[^a-z]+/).filter(Boolean);
  const en = words.filter((word) => EN_WORDS.includes(word)).length;
  const fr = words.filter((word) => FR_WORDS.includes(word)).length;
  return en > fr ? "en" : "fr";
}

/** Fait tourner les variantes d'une même réponse pour qu'Ada ne radote pas. */
const turns = new Map<string, number>();
function pick(key: string, options: string[]): string {
  const turn = turns.get(key) ?? 0;
  turns.set(key, turn + 1);
  return options[turn % options.length] ?? "";
}

/** Assemble une réponse : petite phrase, informations, relance (les parties vides sont ignorées). */
function reply(parts: (string | false | null | undefined)[], sources: ChatSource[] = []): ChatReply {
  return { content: parts.filter(Boolean).join("\n\n"), sources };
}

const fullName = `${profile.firstName} ${profile.lastName}`;
const linkedin = profile.socials.find((link) => link.platform === "linkedin")?.url;
const ragProject = projects.find((p) => p.slug === "assistant-ia-rag");
const softSkills = skillCategories.find((c) => c.id.includes("soft"))?.skills.map((s) => s.name) ?? [];

const about = (lang: Lang): ChatSource => ({ label: lang === "en" ? "About" : "À propos", href: "/a-propos" });
const contactSource: ChatSource = { label: "Contact", href: "/contact" };

const intents: Intent[] = [
  /* ---------- Politesse et personnalité ---------- */
  {
    id: "greeting",
    keywords: ["bonjour", "salut", "hello", "hi", "hey", "coucou", "bonsoir", "yo", "wesh"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            pick("greeting-en", [
              `Hello! I'm ${ASSISTANT_NAME}, Kahina's assistant. I don't drink coffee, but I'm still more awake than most people on a Monday morning.`,
              `Hi there! ${ASSISTANT_NAME} here, Kahina's assistant. French, virtual, and almost never on strike.`,
            ]),
            "Ask me about her background, her skills or her projects.",
          ])
        : reply([
            pick("greeting", [
              `Bonjour ! Moi c'est ${ASSISTANT_NAME}, l'assistante de Kahina. Je ne prends ni pause café ni RTT, alors profitez-en.`,
              `Bonjour bonjour ! ${ASSISTANT_NAME}, assistante de Kahina, 100 % virtuelle et 0 % grève.`,
              `Salut ! Ici ${ASSISTANT_NAME}. Je connais le parcours de Kahina mieux que mon propre code source.`,
            ]),
            "Parcours, compétences, projets : que voulez-vous savoir ?",
          ]),
  },
  {
    id: "identity",
    keywords: ["qui es-tu", "qui es tu", "t'es qui", "tu es qui", "ton nom", "tu t'appelles", "robot", "es-tu une ia", "humain", "who are you", "your name", "are you a bot", "are you human"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            `I'm ${ASSISTANT_NAME}, Kahina's virtual assistant, named after Ada Lovelace, the first programmer in history. No pressure.`,
            "I only answer from the information in this portfolio. If I don't know, I say so: inventing things is not very professional.",
          ], [about(lang)])
        : reply([
            pick("identity", [
              `Je suis ${ASSISTANT_NAME}, l'assistante virtuelle de Kahina. Mon prénom est un clin d'œil à Ada Lovelace, la toute première programmeuse de l'histoire. Aucune pression, donc.`,
              `${ASSISTANT_NAME}, pour vous servir. Une IA, oui, mais bien élevée : je dis bonjour, je dis merci, et je ne coupe jamais la parole.`,
            ]),
            "Je réponds uniquement à partir des informations de ce portfolio. Si je ne sais pas, je le dis : inventer, ce n'est pas mon genre (ni celui de Kahina).",
          ], [about(lang)]),
  },
  {
    id: "thanks",
    keywords: ["merci", "thanks", "thank you", "super", "genial", "parfait", "top", "bravo", "trop bien", "nickel", "great", "awesome"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            pick("thanks-en", [
              "You're welcome! I'll pass on your compliments to Kahina. I'll keep the credit for myself, obviously.",
              "My pleasure. Anything else? I'm paid in nothing, so I'm very motivated.",
            ]),
          ])
        : reply([
            pick("thanks", [
              "Avec plaisir ! Je transmets vos compliments à Kahina. Enfin… je garde un peu de mérite pour moi, quand même.",
              "Merci à vous ! Ça fait toujours plaisir, même à une IA. Surtout à une IA, en fait : on reçoit surtout des « ça ne marche pas ».",
              "De rien ! Autre chose ? Je suis payée en rien du tout, donc je suis très motivée.",
            ]),
          ]),
  },
  {
    id: "bye",
    keywords: ["au revoir", "bye", "a bientot", "a plus", "ciao", "bonne journee", "bonne soiree", "goodbye", "see you"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Goodbye! And if you'd like to talk to the real Kahina, she answers messages faster than French administration. Low bar, I know.",
          ], [contactSource])
        : reply([
            pick("bye", [
              "Au revoir ! Et si vous voulez parler à la vraie Kahina, elle répond plus vite que l'administration française. La barre n'est pas très haute, je vous l'accorde.",
              "À bientôt ! Je reste ici, je n'ai nulle part où aller de toute façon.",
            ]),
          ], [contactSource]),
  },

  /* ---------- Recrutement ---------- */
  {
    id: "hiring",
    keywords: ["recruter", "recrutement", "embaucher", "embauche", "disponible", "disponibilite", "dispo", "cdi", "cdd", "alternance", "entretien", "candidature", "quel poste", "poste recherche", "type de poste", "hire", "hiring", "available", "interview", "job offer", "what role"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Kahina is a Data & AI Engineer. Her profile fits Data / AI engineering, Data Scientist and Data Engineer roles, with hands-on experience in generative AI (RAG), machine learning and automation.",
            `For availability and opportunities, the best is to ask Kahina directly: ${profile.contact.email}${linkedin ? ` or on LinkedIn` : ""}. I handle the questions, she handles the interviews.`,
          ], [contactSource])
        : reply([
            "Kahina est Ingénieure Data & Intelligence Artificielle. Son profil correspond aux postes d'ingénieure Data / IA, de Data Scientist et de Data Engineer, avec une expérience concrète en IA générative (RAG), en machine learning et en automatisation.",
            `Pour les disponibilités et les opportunités, le plus simple est d'en parler directement avec Kahina : ${profile.contact.email}, le formulaire de contact${linkedin ? " ou LinkedIn" : ""}. Moi je gère les questions, elle gère les entretiens. Chacun son métier.`,
          ], [contactSource]),
  },
  {
    id: "cv",
    keywords: ["cv", "le cv", "son cv", "votre cv", "ton cv", "cv de", "her cv", "curriculum", "curriculum vitae", "telecharger", "download", "pdf"],
    answer: (lang) =>
      profile.cvUrl
        ? lang === "en"
          ? reply(["Of course! You can download Kahina's CV (PDF) here:"], [{ label: "Download CV", href: profile.cvUrl }])
          : reply(["Bien sûr ! Vous pouvez télécharger le CV de Kahina (PDF) ici :"], [{ label: "Télécharger le CV", href: profile.cvUrl }])
        : lang === "en"
          ? reply(["Kahina can send you her CV: just ask her through the contact page."], [contactSource])
          : reply(["Kahina peut vous envoyer son CV : il suffit de le lui demander via la page contact."], [contactSource]),
  },
  {
    id: "salary",
    keywords: ["salaire", "remuneration", "pretentions", "pretention salariale", "combien elle", "tarif", "salary", "how much", "pay"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Ah, money! In France we don't talk about it at the dinner table, and I don't talk about it in the chat.",
            "That's a conversation to have with Kahina directly.",
          ], [contactSource])
        : reply([
            "Ah, l'argent ! En France on n'en parle pas à table, et moi je n'en parle pas dans le chat.",
            "C'est une discussion à avoir directement avec Kahina. Je vous assure qu'elle mord moins que la négociation d'un loyer à Marseille.",
          ], [contactSource]),
  },
  {
    id: "personal",
    keywords: ["age", "quel age", "mariee", "celibataire", "enfants", "adresse", "telephone", "numero", "date de naissance", "how old", "married", "phone number", "address"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Nice try! I'm an assistant, not a gossip column. Personal details stay personal.",
            "But I'm unbeatable on her skills and projects.",
          ], [contactSource])
        : reply([
            pick("personal", [
              "Bien essayé ! Je suis assistante, pas rubrique people. Les informations personnelles restent personnelles.",
              "Question indiscrète détectée. Même sous la torture d'un fichier Excel de 300 000 lignes, je ne dirai rien.",
            ]),
            "Par contre, sur ses compétences et ses projets, je suis intarissable.",
          ], [contactSource]),
  },
  {
    id: "why",
    keywords: ["pourquoi elle", "pourquoi kahina", "pourquoi la choisir", "pourquoi recruter", "pourquoi la recruter", "pourquoi embaucher", "pourquoi l'embaucher", "atout", "atouts", "qualites", "points forts", "forces", "valeur ajoutee", "why her", "why should", "strengths"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Several reasons, backed by facts:",
            `• She designed and deployed on her own a RAG AI assistant used daily by more than 30 employees.\n• She automated the comparison of APA invoices, saving about half a day of work every month.\n• She taught data science to 3 cohorts of students at Le Wagon (9/10 average satisfaction).`,
            "In short: she doesn't just build models, she ships solutions that people actually use.",
          ], [about(lang), { label: "Projects", href: "/projets" }])
        : reply([
            "Plusieurs raisons, faits à l'appui :",
            [
              "• Elle a conçu et déployé, seule, un assistant IA RAG utilisé au quotidien par plus de 30 salariés.",
              "• Elle a automatisé la comparaison des factures APA : environ une demi-journée de travail économisée chaque mois.",
              "• Elle a accompagné 3 promotions d'étudiants au Wagon, avec une satisfaction moyenne de 9/10.",
              softSkills.length ? `• Côté humain : ${softSkills.join(", ").toLowerCase()}.` : "",
            ]
              .filter(Boolean)
              .join("\n"),
            "Bref, elle ne se contente pas d'entraîner des modèles : elle livre des solutions que les gens utilisent vraiment.",
          ], [about(lang), { label: "Projets", href: "/projets" }]),
  },
  {
    id: "results",
    keywords: ["resultat", "resultats", "resultats concrets", "impact", "chiffres", "chiffre", "roi", "gain", "gains", "mesurable", "kpi", "results", "achievements"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Measurable results, straight from her experience:",
            [
              "• A RAG AI assistant in production, used daily by more than 30 employees.",
              "• Document search time reduced by about 60% (estimate).",
              "• About half a day of work saved every month for the billing team.",
              "• 9/10 average satisfaction from 3 cohorts of students at Le Wagon.",
            ].join("\n"),
          ], [{ label: "Projects", href: "/projets" }])
        : reply([
            "Des résultats mesurables, tirés de ses expériences :",
            [
              "• Un assistant IA RAG en production, utilisé chaque jour par plus de 30 salariés.",
              "• Un temps de recherche documentaire réduit d'environ 60 % (estimation).",
              "• Environ une demi-journée de travail économisée chaque mois pour l'équipe facturation.",
              "• Une satisfaction moyenne de 9/10 auprès de 3 promotions d'étudiants au Wagon.",
            ].join("\n"),
            "Autrement dit : des projets qui vont jusqu'aux utilisateurs, pas seulement jusqu'au notebook.",
          ], [{ label: "Projets", href: "/projets" }]),
  },
  {
    id: "soft-skills",
    keywords: ["soft skills", "soft skill", "savoir-etre", "savoir etre", "qualites humaines", "personnalite", "relationnel", "equipe", "travail en equipe", "autonomie", "autonome", "communication", "pedagogie", "vulgarisation", "teamwork", "personality"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Her soft skills, with the evidence behind them:",
            [
              "• Communication & explaining clearly: she supported 3 cohorts of students at Le Wagon (9/10 satisfaction).",
              "• Autonomy & initiative: she designed and deployed the RAG assistant on her own, end to end.",
              "• Team spirit & critical thinking: she analysed the billing team's process and adapted the solution to their needs.",
              "• User focus: she supported users after going to production.",
            ].join("\n"),
          ], [about(lang)])
        : reply([
            "Ses soft skills, avec les preuves qui vont avec :",
            [
              "• Communication et vulgarisation : elle a accompagné 3 promotions d'étudiants au Wagon (satisfaction moyenne de 9/10).",
              "• Autonomie et initiative : elle a conçu et déployé seule l'assistant IA RAG, de bout en bout.",
              "• Esprit d'équipe et esprit critique : elle a analysé le processus de l'équipe facturation et adapté la solution à ses besoins.",
              "• Sens de l'utilisateur : elle a accompagné les salariés après la mise en production.",
            ].join("\n"),
          ], [about(lang)]),
  },
  {
    id: "project-management",
    keywords: ["gestion de projet", "gere des projets", "gerer des projets", "mene des projets", "gestion", "chef de projet", "cheffe de projet", "piloter", "pilotage", "besoin metier", "besoins metier", "metier", "utilisateurs", "conduite du changement", "bout en bout", "project management", "project manager", "business", "stakeholders"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "At La Communauté, Kahina was AI & Automation Project Lead for 11 months.",
            "She led the RAG assistant end to end: needs analysis, design, development, deployment to production and user support. Her conviction: a technical solution must first answer a real business need.",
          ], [{ label: "About", href: "/a-propos#experiences" }])
        : reply([
            "Chez La Communauté, Kahina était Cheffe de projet IA & Automatisation pendant 11 mois.",
            "Elle a mené l'assistant IA RAG de bout en bout : analyse du besoin, conception, développement, mise en production et accompagnement des utilisateurs. Pour l'outil de matching des factures, elle est partie du processus existant de l'équipe facturation pour identifier ce qui pouvait être automatisé.",
            "Sa conviction : une solution technique doit avant tout répondre à un besoin concret.",
          ], [{ label: "À propos", href: "/a-propos#experiences" }]),
  },

  /* ---------- Projets ---------- */
  {
    id: "rag-project",
    keywords: ["rag", "assistant ia", "agent ia", "chatbot", "langchain", "chromadb", "ai assistant", "embeddings", "embedding", "base vectorielle", "vectorielle", "vector", "recherche semantique", "semantic search", "retrieval"],
    answer: (lang) => {
      if (!ragProject) return unknown(lang);
      const source = [
        { label: ragProject.title, href: `/projets/${ragProject.slug}` },
        { label: lang === "en" ? "RAG tutorial" : "Tutoriel RAG", href: "/articles/assistant-rag-langchain-chromadb" },
      ];
      return lang === "en"
        ? reply([
            "Her flagship project: a RAG AI assistant designed and deployed on her own at La Communauté (Marseille), used daily by more than 30 employees.",
            [
              "Architecture:",
              "• Internal documents structured, then turned into embeddings stored in ChromaDB",
              "• Semantic search pipeline orchestrated with LangChain",
              "• Answers generated by an LLM called through an API, with optimised prompts",
              "• REST API with FastAPI, deployed to production",
            ].join("\n"),
            "Result: document search time reduced by about 60% (estimate). She also wrote a tutorial on the subject.",
          ], source)
        : reply([
            `Son projet phare : ${ragProject.summary.charAt(0).toLowerCase()}${ragProject.summary.slice(1)}`,
            [
              "L'architecture, en bref :",
              "• Documents internes structurés, puis transformés en embeddings stockés dans ChromaDB",
              "• Pipeline de recherche sémantique orchestré avec LangChain",
              "• Réponses générées par un modèle de langage appelé via API, avec des prompts optimisés",
              "• API REST développée avec FastAPI, déployée en production",
            ].join("\n"),
            "Résultat : un temps de recherche documentaire réduit d'environ 60 % (estimation). Elle a d'ailleurs écrit un tutoriel sur le sujet.",
          ], source);
    },
  },
  {
    id: "genai",
    keywords: ["ia generative", "genai", "generative ai", "llm", "llms", "modele de langage", "modeles de langage", "language model", "prompt", "prompts", "prompt engineering", "claude", "anthropic", "agent", "agents"],
    answer: (lang) => {
      const genai = skillCategories.find((c) => c.id === "genai");
      const list = genai ? genai.skills.map((s) => `• ${s.name}`).join("\n") : "";
      return lang === "en"
        ? reply([
            "Generative AI is her core area:",
            list,
            "In practice: a RAG assistant in production at La Communauté, used daily by more than 30 employees.",
            "On GitHub, she also worked on image generation with GANs (GANisme) and on making a generative AI compliant with the GDPR and the AI Act (FashMatch), where she designed the technical architecture.",
          ], [{ label: "Skills", href: "/competences" }, { label: "RAG assistant", href: "/projets/assistant-ia-rag" }])
        : reply([
            "L'IA générative, c'est son terrain de jeu principal :",
            list,
            "En pratique : un assistant RAG en production chez La Communauté, utilisé chaque jour par plus de 30 salariés.",
            "Sur GitHub, elle a aussi travaillé sur la génération d'images avec des GAN (GANisme) et sur la conformité d'une IA générative au RGPD et à l'AI Act (FashMatch), où elle a conçu l'architecture technique.",
          ], [{ label: "Compétences", href: "/competences" }, { label: "Assistant IA RAG", href: "/projets/assistant-ia-rag" }]);
    },
  },
  {
    id: "mlops",
    keywords: ["mlops", "production", "mise en production", "deploiement", "deployer", "deploye", "docker", "ci/cd", "cicd", "industrialisation", "industrialiser", "fastapi", "api", "jenkins", "gitlab", "deployment", "deploy"],
    answer: (lang) => {
      const tools = skillCategories
        .find((c) => c.id === "dataviz-mlops")
        ?.skills.filter((s) => /docker|api/i.test(s.name))
        .map((s) => s.name)
        .join(", ");
      return lang === "en"
        ? reply([
            "Yes, and not just in a notebook:",
            [
              "• RAG AI assistant: REST API with FastAPI, deployed to production and used daily by more than 30 employees.",
              "• Air quality prediction: containerised with Docker and deployed through a CI/CD pipeline.",
              "• Place Publique (GitHub): training tracked with MLflow, automated tests (pytest, GitHub Actions), run with Docker.",
              tools ? `• Tools: ${tools}.` : "",
            ].filter(Boolean).join("\n"),
          ], [{ label: "Projects", href: "/projets" }])
        : reply([
            "Oui, et pas seulement dans un notebook :",
            [
              "• Assistant IA RAG : API REST avec FastAPI, déployé en production et utilisé chaque jour par plus de 30 salariés.",
              "• Prédiction de la qualité de l'air : conteneurisation avec Docker et déploiement via un pipeline CI/CD.",
              "• Place Publique (GitHub) : suivi des entraînements avec MLflow, tests automatiques (pytest, GitHub Actions) et lancement avec Docker.",
              tools ? `• Outils : ${tools}.` : "",
            ].filter(Boolean).join("\n"),
          ], [{ label: "Projets", href: "/projets" }]);
    },
  },
  {
    id: "data-ml",
    keywords: ["machine learning", "ml", "data engineering", "data engineer", "etl", "pipeline de donnees", "pandas", "numpy", "scikit-learn", "scikit", "sklearn", "nlp", "tensorflow", "modelisation", "feature engineering", "deep learning", "data science", "data scientist"],
    answer: (lang) => {
      const category = skillCategories.find((c) => c.id === "data-ml");
      const list = category ? category.skills.map((s) => `• ${s.name}`).join("\n") : "";
      return lang === "en"
        ? reply([
            "Data engineering & machine learning:",
            list,
            "Applied in an air pollution prediction model (Scikit-learn, advanced feature engineering) and in the automated matching of APA invoices in Python.",
            "And on GitHub: Ruban Rose (deep learning on medical images: CNN, ResNet, Vision Transformer), Place Publique (computer vision with YOLO) and Sparkle Movie (large-scale recommendation with Spark).",
          ], [{ label: "Skills", href: "/competences" }, { label: "Projects", href: "/projets" }])
        : reply([
            "Côté data engineering et machine learning :",
            list,
            "Mis en pratique dans un modèle de prédiction de la pollution de l'air (Scikit-learn, feature engineering avancé) et dans l'automatisation de la comparaison des factures APA en Python.",
            "Et sur GitHub : Ruban Rose (deep learning sur images médicales : CNN, ResNet, Vision Transformer), Place Publique (vision par ordinateur avec YOLO) et Sparkle Movie (système de recommandation à grande échelle avec Spark).",
          ], [{ label: "Compétences", href: "/competences" }, { label: "Projets", href: "/projets" }]);
    },
  },
  {
    id: "dataviz",
    keywords: ["dataviz", "data viz", "visualisation", "visualization", "power bi", "powerbi", "power query", "dashboard", "dashboards", "tableau de bord", "streamlit", "plotly", "matplotlib", "seaborn", "reporting", "data analyst", "analyse de donnees"],
    answer: (lang) => {
      const category = skillCategories.find((c) => c.id === "dataviz-mlops");
      const list = category
        ? category.skills.filter((s) => !/docker|api/i.test(s.name)).map((s) => `• ${s.name}`).join("\n")
        : "";
      return lang === "en"
        ? reply([
            "Data visualisation and analysis:",
            list,
            "For example, an interactive visualisation and simulation dashboard for the air quality prediction project.",
          ], [{ label: "Skills", href: "/competences" }])
        : reply([
            "Côté visualisation et analyse de données :",
            list,
            "Par exemple : un dashboard interactif de visualisation et de simulation pour le projet de prédiction de la qualité de l'air.",
          ], [{ label: "Compétences", href: "/competences" }]);
    },
  },
  {
    id: "articles",
    keywords: ["article", "articles", "blog", "tutoriel", "tutorial", "publication", "publications", "veille", "ecrit", "writes"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Kahina shares what she learns. Her latest tutorial: “Construire un assistant RAG avec LangChain et ChromaDB” (building a RAG assistant, step by step).",
          ], [{ label: "Articles", href: "/articles" }])
        : reply([
            "Kahina partage ce qu'elle apprend. Son dernier tutoriel : « Construire un assistant RAG avec LangChain et ChromaDB », étape par étape.",
          ], [{ label: "Articles", href: "/articles" }]),
  },
  {
    id: "invoice-project",
    keywords: ["facture", "factures", "facturation", "apa", "automatisation", "invoice", "automation", "matching"],
    answer: (lang) => {
      const project = projects.find((p) => p.slug === "automatisation-factures");
      if (!project) return unknown(lang);
      const source = [{ label: project.title, href: `/projets/${project.slug}` }];
      return lang === "en"
        ? reply([
            "Kahina automated the comparison of APA invoices for the billing team at La Communauté.",
            "Approach: analyse the existing process, identify what can be automated, develop the comparison in Python, test and make the results reliable, then adapt the tool to users' needs.",
            "Result: about half a day of work saved every month.",
          ], source)
        : reply([
            `${project.summary}`,
            `Démarche : ${project.missions.map((m) => m.charAt(0).toLowerCase() + m.slice(1).replace(/\.$/, "")).join(", ")}.`,
            `Résultat : ${project.results[0]?.charAt(0).toLowerCase()}${project.results[0]?.slice(1) ?? ""}`,
          ], source);
    },
  },
  {
    id: "air-project",
    keywords: ["air", "pollution", "qualite de l'air", "prediction de la qualite"],
    answer: (lang) => {
      const project = projects.find((p) => p.slug === "prediction-qualite-air");
      if (!project) return unknown(lang);
      const source = [{ label: project.title, href: `/projets/${project.slug}` }];
      return lang === "en"
        ? reply([
            "With AJC Formation, Kahina built an air pollution prediction model with Scikit-learn and advanced feature engineering, an interactive visualisation and simulation dashboard, and deployed it with Docker and CI/CD.",
            "A complete project, from data preparation to deployment.",
          ], source)
        : reply([
            `Objectif : ${project.objective.charAt(0).toLowerCase()}${project.objective.slice(1)}`,
            "Démarche : préparation et structuration des données, feature engineering avancé, modèle de prédiction avec Scikit-learn, dashboard de visualisation et de simulation, puis conteneurisation et déploiement avec Docker et CI/CD.",
            "Résultat : une solution complète, de la préparation des données jusqu'au déploiement.",
          ], source);
    },
  },
  {
    id: "projects",
    keywords: ["projet", "projets", "realisation", "realisations", "project", "projects", "portfolio"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Her main projects:",
            [
              "• RAG AI assistant (La Communauté): in production, used daily by 30+ employees, document search time cut by about 60%.",
              "• Invoice matching tool (La Communauté): automated comparison of APA invoices, half a day saved every month.",
              "• Air quality prediction (AJC Formation): Scikit-learn model, simulation dashboard, Docker + CI/CD deployment.",
            ].join("\n"),
            `On GitHub, she also has data and AI projects: ${githubProjects.map((p) => p.title).join(", ")}.`,
            "Ask me about any of them for the details.",
          ], [{ label: "Projects", href: "/projets" }, { label: "GitHub", href: githubProfileUrl }])
        : reply([
            "Ses principaux projets :",
            [
              "• Assistant IA RAG (La Communauté) : en production, utilisé chaque jour par plus de 30 salariés, avec un temps de recherche documentaire réduit d'environ 60 %.",
              "• Outil de matching des factures (La Communauté) : comparaison automatique des factures APA, une demi-journée de travail gagnée chaque mois.",
              "• Prédiction de la qualité de l'air (AJC Formation) : modèle Scikit-learn, dashboard de simulation, déploiement avec Docker et CI/CD.",
            ].join("\n"),
            `Sur GitHub, elle a aussi d'autres projets data et IA : ${githubProjects.map((p) => p.title).join(", ")}.`,
            "Demandez-moi le détail de l'un d'eux : contexte, démarche technique et résultats.",
          ], [{ label: "Projets", href: "/projets" }, { label: "GitHub", href: githubProfileUrl }]),
  },
  {
    id: "github",
    keywords: ["github", "depot", "depots", "repo", "repos", "repository", "autres projets", "projets personnels", "projets perso", "projets github", "sur github", "github projects", "open source", "code source", "son code", "other projects", "side projects"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Besides her professional work, Kahina publishes data and AI projects on GitHub:",
            githubProjects.map((p) => `• ${p.title}: ${p.summaryEn.split(". ")[0]}.`).join("\n"),
            "Ask me about any of them for the approach and the tools used.",
          ], [{ label: "GitHub", href: githubProfileUrl }])
        : reply([
            "En plus de ses projets professionnels, Kahina publie des projets data et IA sur GitHub :",
            githubProjects.map((p) => `• ${p.title} : ${p.summary.split(". ")[0]}.`).join("\n"),
            "Demandez-moi le détail de l'un d'eux : démarche et outils utilisés.",
          ], [{ label: "GitHub", href: githubProfileUrl }]),
  },

  /* ---------- Profil ---------- */
  {
    id: "skills",
    keywords: ["competence", "competences", "skill", "skills", "stack", "techno", "technos", "outil", "outils", "python", "sql", "maitrise", "sait faire"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Kahina covers the whole chain, from raw data to a solution in production. Each skill is backed by a concrete achievement:",
            [
              "• Generative AI & LLMs (RAG, LangChain, ChromaDB, embeddings, prompt engineering, Claude API): she designed and deployed a RAG assistant used daily by more than 30 employees, cutting document search time by about 60%.",
              "• Data engineering & machine learning (Python, Pandas, SQL, Scikit-learn, NLP): an air pollution prediction model with advanced feature engineering, and the automated comparison of APA invoices (half a day saved every month).",
              "• Deployment & MLOps (FastAPI, Docker, CI/CD): the RAG assistant's REST API runs in production; the air quality project was containerised and deployed through CI/CD.",
              "• Data visualisation (Power BI, Plotly, Streamlit): an interactive visualisation and simulation dashboard.",
              "• Soft skills (communication, autonomy, teamwork): 3 cohorts of students supported at Le Wagon (9/10 satisfaction) and a RAG project led on her own, end to end.",
            ].join("\n"),
            "In short: a profile that is both technical and hands-on, able to turn a business need into a solution people actually use.",
          ], [{ label: "Skills", href: "/competences" }, { label: "Projects", href: "/projets" }])
        : reply([
            "Kahina couvre toute la chaîne, de la donnée brute à la solution en production. Chaque compétence s'appuie sur une réalisation concrète :",
            [
              "• IA générative et LLM (RAG, LangChain, ChromaDB, embeddings, prompt engineering, Claude API) : elle a conçu et déployé un assistant RAG utilisé chaque jour par plus de 30 salariés, avec un temps de recherche documentaire réduit d'environ 60 %.",
              "• Data engineering et machine learning (Python, Pandas, SQL, Scikit-learn, NLP) : un modèle de prédiction de la pollution de l'air avec un feature engineering avancé, et l'automatisation de la comparaison des factures APA (une demi-journée gagnée chaque mois).",
              "• Mise en production et MLOps (FastAPI, Docker, CI/CD) : l'API REST de l'assistant RAG tourne en production ; le projet qualité de l'air a été conteneurisé et déployé via CI/CD.",
              "• Data visualisation (Power BI, Plotly, Streamlit) : un dashboard interactif de visualisation et de simulation.",
              "• Soft skills (communication, autonomie, esprit d'équipe) : 3 promotions d'étudiants accompagnées au Wagon (9/10 de satisfaction) et un projet RAG mené seule, de bout en bout.",
            ].join("\n"),
            "En résumé : un profil à la fois technique et opérationnel, capable de transformer un besoin métier en solution réellement utilisée.",
          ], [{ label: "Compétences", href: "/competences" }, { label: "Projets", href: "/projets" }]),
  },
  {
    id: "experience",
    keywords: ["experience", "experiences", "parcours professionnel", "poste", "postes", "travail", "job", "work", "le wagon", "communaute", "entreprise"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Her professional experience, latest first:",
            [
              "• AI & Automation Project Lead, La Communauté (11 months): designed and deployed on her own a RAG assistant used daily by 30+ employees; automated the comparison of APA invoices.",
              "• Air quality prediction, AJC Formation (3 months): Scikit-learn model with advanced feature engineering, interactive dashboard, Docker + CI/CD deployment.",
              "• Data Science Teaching Assistant, Le Wagon (9 months): supported 3 cohorts on Python, SQL, machine learning and visualisation, 9/10 satisfaction.",
            ].join("\n"),
          ], [{ label: "About", href: "/a-propos#experiences" }])
        : reply([
            "Son parcours professionnel, du plus récent au plus ancien :",
            experiences
              .map((e) => `• ${e.title}, ${e.company} (${e.durationLabel})\n   ${e.achievements.join(" ")}`)
              .join("\n"),
            "Un fil conducteur : des solutions data et IA qui répondent à un besoin concret, jusqu'à leur utilisation réelle.",
          ], [{ label: "À propos", href: "/a-propos#experiences" }]),
  },
  {
    id: "education",
    keywords: ["formation", "formations", "diplome", "diplomes", "etude", "etudes", "ecole", "master", "education", "degree", "school", "plateforme"],
    answer: (lang) => {
      const list = education
        .map((e) => {
          const status = e.status === "en-cours" ? (lang === "en" ? " (in progress)" : " (en cours)") : "";
          return `• ${[e.level, e.title].filter(Boolean).join(" ")}, ${e.school}${status}`;
        })
        .join("\n");
      return lang === "en"
        ? reply([
            "Her education, latest first:",
            list,
            "A double foundation: software engineering and mathematics, then a specialisation in data and AI.",
          ], [{ label: "About", href: "/a-propos#formation" }])
        : reply([
            "Sa formation, de la plus récente à la plus ancienne :",
            list,
            "Un double socle : l'ingénierie logicielle et les mathématiques, puis une spécialisation en data et en intelligence artificielle.",
          ], [{ label: "À propos", href: "/a-propos#formation" }]);
    },
  },
  {
    id: "interests",
    keywords: ["loisir", "loisirs", "passion", "passions", "hobby", "hobbies", "voyage", "voyages", "lecture", "livre", "livres", "centres d'interet", "temps libre", "travel", "reading"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Yes, she has a life outside of Python. I checked.",
            `Her interests: ${profile.interests.join(" ; ")}.`,
          ], [about(lang)])
        : reply([
            "Oui, elle a une vie en dehors de Python. J'ai vérifié.",
            `Ses centres d'intérêt : ${profile.interests.join(" ; ")}.`,
            "De quoi alimenter les discussions à la machine à café.",
          ], [{ label: "À propos", href: "/a-propos#centres-interet" }]),
  },
  {
    id: "languages",
    keywords: ["langue", "langues", "anglais", "english", "language", "languages"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            `She speaks professional English, much better than the average French person ordering a coffee in London.`,
          ], [about(lang)])
        : reply([
            `Langues : ${profile.languages.join(", ")}.`,
            "Bien mieux que le « ouaïe ze sun » de nos manuels de collège, rassurez-vous.",
          ], [about(lang)]),
  },
  {
    id: "contact",
    keywords: ["contact", "contacter", "email", "e-mail", "mail", "joindre", "ecrire", "reach", "linkedin"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Pigeons are no longer accepted, but you have better options:",
            `• E-mail: ${profile.contact.email}\n• The contact form on this site${linkedin ? `\n• LinkedIn: ${linkedin}` : ""}`,
          ], [contactSource])
        : reply([
            pick("contact", [
              "Les pigeons voyageurs ne sont plus acceptés, mais il reste de bonnes options :",
              "Pour joindre la patronne, c'est par ici :",
            ]),
            `• E-mail : ${profile.contact.email}\n• Le formulaire de contact du site${linkedin ? `\n• LinkedIn : ${linkedin}` : ""}`,
            "Elle répond, promis. Plus vite qu'un courrier recommandé.",
          ], [contactSource]),
  },
  {
    id: "profile",
    keywords: ["qui", "presente", "presente-moi", "presentation", "profil", "who", "about", "resume", "parcours", "kahina"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Kahina HINNI is a Data & Artificial Intelligence Engineer based in Marseille, in the final year of the Master “Expert IA / Data” at La Plateforme_.",
            [
              "What sets her apart:",
              "• Generative AI in production: a RAG assistant she designed and deployed on her own, used daily by more than 30 employees.",
              "• A business-driven approach: she automated the comparison of APA invoices, saving the billing team half a day every month.",
              "• Strong communication: she supported 3 cohorts of data science students at Le Wagon (9/10 satisfaction).",
            ].join("\n"),
            "Would you like details on her projects, skills or background?",
          ], [about(lang)])
        : reply([
            `${fullName} est ${profile.headline}, basée à ${profile.location}, en dernière année du Master « Expert IA / Data » à La Plateforme_.`,
            [
              "Ce qui la distingue :",
              "• L'IA générative en production : un assistant RAG conçu et déployé seule, utilisé chaque jour par plus de 30 salariés.",
              "• Une approche orientée métier : elle a automatisé la comparaison des factures APA, ce qui fait gagner une demi-journée par mois à l'équipe facturation.",
              "• Une vraie capacité de transmission : elle a accompagné 3 promotions d'étudiants en data science au Wagon (9/10 de satisfaction).",
            ].join("\n"),
            "Vous voulez le détail de ses projets, de ses compétences ou de son parcours ?",
          ], [about(lang)]),
  },
  /* ---------- Projets GitHub (un sujet par dépôt) ---------- */
  ...githubProjects.map<Intent>((project) => ({
    id: `github-${project.id}`,
    keywords: project.keywords,
    weight: 2,
    answer: (lang) =>
      lang === "en"
        ? reply([
            project.summaryEn,
            `Tools: ${project.stack.join(", ")}.`,
          ], [{ label: `${project.title} (GitHub)`, href: project.repo }])
        : reply([
            project.summary,
            `Outils : ${project.stack.join(", ")}.`,
          ], [{ label: `${project.title} (GitHub)`, href: project.repo }]),
  })),
];

function unknown(lang: Lang): ChatReply {
  return lang === "en"
    ? reply([
        pick("unknown-en", [
          "Good question… that I can't answer. It's not in Kahina's portfolio, and I'd rather say nothing than make something up.",
          "Hmm, that one is above my pay grade (which is zero). I only know what's in the portfolio.",
        ]),
        "You can ask Kahina directly through the contact page.",
      ], [contactSource])
    : reply([
        pick("unknown", [
          "Excellente question… à laquelle je n'ai pas la réponse. Ce n'est pas dans le portfolio de Kahina, et je préfère me taire plutôt qu'inventer.",
          "Alors là, vous me posez une colle. Je ne connais que ce qui est dans le portfolio, et ça n'y est pas.",
          "Mystère et boule de gomme. Cette information n'est pas dans mes données, et je ne suis pas du genre à broder.",
        ]),
        "Le mieux est de demander directement à Kahina via la page contact. Elle, elle sait tout (enfin, presque).",
      ], [contactSource]);
}

function scoreIntent(intent: Intent, text: string): number {
  return intent.keywords.reduce((score, keyword) => {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`(^|[^a-z])${escaped}([^a-z]|$)`);
    return pattern.test(text) ? score + keyword.length : score;
  }, 0) * (intent.weight ?? 1);
}

export function getMockReply(question: string): ChatReply {
  const lang = detectLanguage(question);
  const text = normalize(question);

  let best: { intent: Intent; score: number } | null = null;
  for (const intent of intents) {
    const score = scoreIntent(intent, text);
    if (score > 0 && (!best || score > best.score)) {
      best = { intent, score };
    }
  }

  return best ? best.intent.answer(lang) : unknown(lang);
}
