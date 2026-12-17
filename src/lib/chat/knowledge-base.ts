/**
 * Base de connaissances d'Ada (étape 4 de son fonctionnement) : questions, réponses et
 * données structurées sur Kahina. Règles : ne jamais inventer, distinguer ce qui est
 * pratiqué en production de ce qui est pratiqué en projets, expliquer problème, solution
 * et résultat, et toujours proposer une question de relance.
 * Les règles complètes sont décrites dans docs/ada-persona.md.
 */
import { education } from "@/data/education";
import { experiences } from "@/data/experiences";
import { githubProfileUrl, githubProjects } from "@/data/github-projects";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { ASSISTANT_NAME } from "./persona";
import type { Lang, Recognizable } from "./nlu";
import type { ChatSource } from "./types";

export interface KnowledgeAnswer {
  /** Paragraphes de la réponse */
  text: string[];
  sources?: ChatSource[];
}

export interface KnowledgeEntry extends Recognizable {
  answer: Record<Lang, KnowledgeAnswer>;
  /** Questions de relance proposées sous la réponse */
  suggestions: Record<Lang, string[]>;
}

/* ---------- Questions proposées (boutons) ---------- */

export const QUESTIONS = {
  fr: {
    profile: "Présente-moi Kahina",
    why: "Pourquoi recruter Kahina ?",
    results: "Quels résultats concrets a-t-elle obtenus ?",
    softSkills: "Quelles sont ses soft skills ?",
    rag: "Comment est construit son assistant RAG ?",
    production: "A-t-elle déjà mis un modèle en production ?",
    tech: "Quels langages et technologies maîtrise-t-elle ?",
    specialisation: "Quelle est sa spécialisation actuelle ?",
    projectTypes: "Quels types de projets recherche-t-elle ?",
    consult: "Comment peut-on consulter ses projets ?",
    job: "Quel poste recherche-t-elle ?",
    github: "Quels projets a-t-elle sur GitHub ?",
    contact: "Comment la contacter ?",
    education: "Quelle est sa formation ?",
    experience: "Quelles sont ses expériences ?",
    nlp: "A-t-elle fait du NLP ?",
  },
  en: {
    profile: "Introduce Kahina",
    why: "Why hire Kahina?",
    results: "What concrete results has she achieved?",
    softSkills: "What are her soft skills?",
    rag: "How is her RAG assistant built?",
    production: "Has she put a model into production?",
    tech: "Which languages and technologies does she master?",
    specialisation: "What is her current specialisation?",
    projectTypes: "What kind of projects is she looking for?",
    consult: "How can I see her projects?",
    job: "What role is she looking for?",
    github: "What projects does she have on GitHub?",
    contact: "How can I contact her?",
    education: "What is her education?",
    experience: "What is her work experience?",
    nlp: "Has she worked on NLP?",
  },
} as const;

/** Questions affichées à l'ouverture de la conversation */
export const STARTER_QUESTIONS = [
  QUESTIONS.fr.profile,
  QUESTIONS.fr.why,
  QUESTIONS.fr.results,
  QUESTIONS.fr.softSkills,
  QUESTIONS.fr.rag,
  QUESTIONS.fr.production,
];

/** Relances : mêmes clés en français et en anglais */
type QuestionKey = keyof (typeof QUESTIONS)["fr"];
function follow(...keys: QuestionKey[]): Record<Lang, string[]> {
  return { fr: keys.map((key) => QUESTIONS.fr[key]), en: keys.map((key) => QUESTIONS.en[key]) };
}

/* ---------- Sources (liens sous les réponses) ---------- */

const src = {
  about: { fr: { label: "À propos", href: "/a-propos" }, en: { label: "About", href: "/a-propos" } },
  experience: {
    fr: { label: "Expériences", href: "/a-propos#experiences" },
    en: { label: "Experience", href: "/a-propos#experiences" },
  },
  education: {
    fr: { label: "Formation", href: "/a-propos#formation" },
    en: { label: "Education", href: "/a-propos#formation" },
  },
  skills: { fr: { label: "Compétences", href: "/competences" }, en: { label: "Skills", href: "/competences" } },
  projects: { fr: { label: "Projets", href: "/projets" }, en: { label: "Projects", href: "/projets" } },
  rag: {
    fr: { label: "Assistant IA RAG", href: "/projets/assistant-ia-rag" },
    en: { label: "RAG assistant", href: "/projets/assistant-ia-rag" },
  },
  ragTutorial: {
    fr: { label: "Tutoriel RAG", href: "/articles/assistant-rag-langchain-chromadb" },
    en: { label: "RAG tutorial", href: "/articles/assistant-rag-langchain-chromadb" },
  },
  articles: { fr: { label: "Articles", href: "/articles" }, en: { label: "Articles", href: "/articles" } },
  contact: { fr: { label: "Contact", href: "/contact" }, en: { label: "Contact", href: "/contact" } },
  github: { fr: { label: "GitHub", href: githubProfileUrl }, en: { label: "GitHub", href: githubProfileUrl } },
} satisfies Record<string, Record<Lang, ChatSource>>;

function sources(lang: Lang, ...keys: (keyof typeof src)[]): ChatSource[] {
  return keys.map((key) => src[key][lang]);
}

/* ---------- Données réutilisées ---------- */

const fullName = `${profile.firstName} ${profile.lastName}`;
const email = profile.contact.email;
const linkedin = profile.socials.find((link) => link.platform === "linkedin")?.url;
const bullets = (lines: string[]) => lines.map((line) => `• ${line}`).join("\n");
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const educationList = (lang: Lang) =>
  bullets(
    education.map((item) => {
      const status = item.status === "en-cours" ? (lang === "en" ? " (in progress)" : " (en cours)") : "";
      return `${[item.level, item.title].filter(Boolean).join(" ")}, ${item.school}${status}`;
    }),
  );

const invoiceProject = projects.find((p) => p.slug === "automatisation-factures");
const airProject = projects.find((p) => p.slug === "prediction-qualite-air");

/* ---------- Base de connaissances ---------- */

export const knowledgeBase: KnowledgeEntry[] = [
  /* Échanges courants */
  {
    id: "greeting",
    keywords: ["bonjour", "salut", "hello", "hi", "hey", "coucou", "bonsoir", "good morning"],
    answer: {
      fr: {
        text: [
          `Bonjour, je suis ${ASSISTANT_NAME}, l'assistante virtuelle du portfolio de Kahina HINNI.`,
          "Je peux vous présenter son parcours, ses compétences techniques, ses projets et le type de poste qu'elle recherche.",
        ],
      },
      en: {
        text: [
          `Hello, I'm ${ASSISTANT_NAME}, the virtual assistant of Kahina HINNI's portfolio.`,
          "I can tell you about her background, her technical skills, her projects and the kind of role she is looking for.",
        ],
      },
    },
    suggestions: follow("profile", "why", "job"),
  },
  {
    id: "identity",
    keywords: ["qui es-tu", "qui es tu", "tu es qui", "ton nom", "tu t'appelles", "robot", "es-tu une ia", "humain", "ada", "who are you", "your name", "are you a bot", "are you human"],
    answer: {
      fr: {
        text: [
          `Je suis ${ASSISTANT_NAME}, l'assistante virtuelle du portfolio de Kahina HINNI. Mon prénom fait référence à Ada Lovelace, considérée comme la première programmeuse de l'histoire.`,
          "Je réponds uniquement à partir des informations de son portfolio. Si une information n'y figure pas, je vous le dis plutôt que de l'inventer.",
        ],
      },
      en: {
        text: [
          `I'm ${ASSISTANT_NAME}, the virtual assistant of Kahina HINNI's portfolio, named after Ada Lovelace, considered the first programmer in history.`,
          "I only answer from the information in her portfolio. If something isn't there, I say so rather than make it up.",
        ],
      },
    },
    suggestions: follow("profile", "results", "tech"),
  },
  {
    id: "name",
    weight: 2,
    keywords: ["ada", "appelle", "pourquoi ada", "appelle ada", "nom ada", "pourquoi nom", "ce nom", "ton nom", "origine du nom", "origine nom", "vient ton nom", "lovelace", "why ada", "why nom", "your nom come"],
    answer: {
      fr: {
        text: [
          `Je m'appelle ${ASSISTANT_NAME}, en hommage à Ada Lovelace, mathématicienne anglaise du XIXe siècle. En 1843, elle a écrit le premier algorithme destiné à être exécuté par une machine, la machine analytique de Charles Babbage : on la considère comme la première programmeuse de l'histoire.`,
          "Une pionnière de l'informatique, pour l'assistante d'une ingénieure Data & Intelligence Artificielle : le choix s'imposait.",
        ],
      },
      en: {
        text: [
          `My name is ${ASSISTANT_NAME}, a tribute to Ada Lovelace, a 19th-century English mathematician. In 1843 she wrote the first algorithm intended to be run by a machine, Charles Babbage's Analytical Engine, which makes her the first programmer in history.`,
          "A pioneer of computing, for the assistant of a Data & AI engineer: the choice made sense.",
        ],
      },
    },
    suggestions: follow("profile", "rag", "tech"),
  },
  {
    id: "thanks",
    keywords: ["merci", "thanks", "thank you", "super", "genial", "parfait", "top", "bravo", "nickel", "great", "awesome"],
    answer: {
      fr: { text: ["Avec plaisir. Souhaitez-vous en savoir plus sur un autre point ?"] },
      en: { text: ["You're welcome. Would you like to know more about something else?"] },
    },
    suggestions: follow("projectTypes", "consult", "contact"),
  },
  {
    id: "bye",
    keywords: ["au revoir", "bye", "a bientot", "a plus", "ciao", "bonne journee", "bonne soiree", "goodbye", "see you"],
    answer: {
      fr: {
        text: ["Merci de votre visite. Pour échanger directement avec Kahina, la page contact est à votre disposition."],
        sources: sources("fr", "contact"),
      },
      en: {
        text: ["Thank you for your visit. To talk to Kahina directly, the contact page is available."],
        sources: sources("en", "contact"),
      },
    },
    suggestions: follow("contact"),
  },

  /* Profil et recrutement */
  {
    id: "profile",
    keywords: ["qui", "presente", "presentation", "presenter", "profil", "parcours", "kahina", "introduce", "who", "about her"],
    answer: {
      fr: {
        text: [
          `${fullName} est un profil d'ingénieure Data & Intelligence Artificielle, formée en ingénierie logicielle et actuellement en dernière année du Master Expert IA & Data à La Plateforme_, à ${profile.location}.`,
          "Elle travaille sur des projets mêlant Data Engineering, développement Python et IA générative. Elle a notamment conçu un assistant documentaire RAG utilisé par plus de 30 collaborateurs.",
          "Elle aime particulièrement transformer des problématiques concrètes en solutions techniques fonctionnelles. Son objectif est aujourd'hui de rejoindre une équipe technique pour participer au développement de projets Data et IA.",
        ],
        sources: sources("fr", "about"),
      },
      en: {
        text: [
          `${fullName} is a Data & Artificial Intelligence Engineer, trained in software engineering and currently in the final year of the Master “Expert IA & Data” at La Plateforme_ in Marseille.`,
          "She works on projects combining data engineering, Python development and generative AI. In particular, she designed a RAG document assistant used by more than 30 employees.",
          "She especially enjoys turning concrete problems into working technical solutions. Her goal today is to join a technical team and build Data and AI projects.",
        ],
        sources: sources("en", "about"),
      },
    },
    suggestions: follow("why", "rag", "job"),
  },
  {
    id: "why",
    keywords: ["pourquoi recruter", "pourquoi", "pourquoi kahina", "pourquoi la choisir", "pourquoi embaucher", "atout", "atouts", "points forts", "forces", "valeur ajoutee", "why recruter", "why her", "why should", "strengths"],
    answer: {
      fr: {
        text: [
          "Kahina présente trois atouts :",
          bullets([
            "Une double compétence technique : développement logiciel et ingénierie Data / IA.",
            "Une expérience concrète : elle a déjà conçu et déployé des applications intégrant des technologies d'IA générative, dont un assistant RAG utilisé chaque jour par plus de 30 collaborateurs.",
            "Une capacité à transmettre : son expérience au Wagon lui a permis d'accompagner 3 promotions d'étudiants en Data Science (9/10 de satisfaction moyenne).",
          ]),
          "Elle ne se limite pas à la théorie : elle cherche à comprendre les besoins, concevoir une solution et la rendre exploitable.",
        ],
        sources: sources("fr", "about", "projects"),
      },
      en: {
        text: [
          "Kahina brings three strengths:",
          bullets([
            "A dual technical background: software development and Data / AI engineering.",
            "Hands-on experience: she has designed and deployed applications built on generative AI, including a RAG assistant used daily by more than 30 employees.",
            "The ability to teach: at Le Wagon she supported 3 cohorts of Data Science students (9/10 average satisfaction).",
          ]),
          "She doesn't stop at theory: she seeks to understand the need, design a solution and make it usable.",
        ],
        sources: sources("en", "about", "projects"),
      },
    },
    suggestions: follow("results", "softSkills", "job"),
  },
  {
    id: "results",
    keywords: ["resultats", "resultats concrets", "realisations", "impact", "chiffres", "chiffre", "roi", "gain", "gains", "mesurable", "kpi", "achievements", "achieved"],
    answer: {
      fr: {
        text: [
          "Parmi ses principales réalisations :",
          bullets([
            "Assistant RAG : conception d'un assistant documentaire utilisé par plus de 30 collaborateurs pour faciliter l'accès à la documentation interne, avec un temps de recherche documentaire réduit d'environ 60 % (estimation).",
            "Automatisation : développement d'une solution de comparaison des factures APA, qui fait gagner environ une demi-journée de travail par mois à l'équipe facturation.",
            "Machine Learning : projets de prédiction et d'analyse de données, comme la prédiction de la qualité de l'air ou le risque d'incendie par commune.",
            "NLP et Deep Learning : modèle de traduction automatique français-anglais avec une architecture GRU et le mécanisme d'attention de Bahdanau.",
            "Transmission : accompagnement de 3 promotions d'étudiants en Data Science, avec 9/10 de satisfaction moyenne.",
          ]),
          "Ces projets illustrent sa capacité à passer d'un problème concret à une réalisation technique.",
        ],
        sources: sources("fr", "projects", "github"),
      },
      en: {
        text: [
          "Her main achievements:",
          bullets([
            "RAG assistant: a document assistant used by more than 30 employees to access internal documentation, cutting document search time by about 60% (estimate).",
            "Automation: a tool comparing APA invoices, saving the billing team about half a day of work every month.",
            "Machine learning: prediction and data analysis projects, such as air quality prediction or fire risk per town.",
            "NLP and deep learning: a French-English machine translation model with a GRU architecture and Bahdanau attention.",
            "Teaching: 3 cohorts of Data Science students supported, with 9/10 average satisfaction.",
          ]),
          "These projects show her ability to go from a concrete problem to a technical solution.",
        ],
        sources: sources("en", "projects", "github"),
      },
    },
    suggestions: follow("rag", "nlp", "production"),
  },
  {
    id: "soft-skills",
    keywords: ["soft skills", "soft skill", "savoir-etre", "savoir etre", "qualites", "qualites humaines", "personnalite", "relationnel", "equipe", "travail en equipe", "autonomie", "autonome", "pedagogie", "adaptabilite", "communication", "teamwork", "personality"],
    answer: {
      fr: {
        text: [
          "Son parcours met particulièrement en évidence :",
          bullets([
            "Autonomie : elle a pris en charge la conception et le développement de l'assistant RAG, jusqu'à sa mise en production.",
            "Pédagogie : elle a accompagné 3 promotions d'étudiants en Data Science au Wagon (9/10 de satisfaction moyenne).",
            "Adaptabilité : elle a travaillé sur des domaines variés, du développement logiciel à l'IA générative, en passant par la vision par ordinateur et le NLP.",
            "Esprit d'analyse : elle décompose une problématique pour trouver la solution adaptée, comme pour l'automatisation des factures, partie de l'analyse du processus existant.",
            "Orientation métier : elle développe des outils qui répondent à de vrais besoins opérationnels, et accompagne les utilisateurs.",
          ]),
        ],
        sources: sources("fr", "about"),
      },
      en: {
        text: [
          "Her background particularly highlights:",
          bullets([
            "Autonomy: she took charge of the design and development of the RAG assistant, all the way to production.",
            "Teaching: she supported 3 cohorts of Data Science students at Le Wagon (9/10 average satisfaction).",
            "Adaptability: she has worked across many areas, from software development to generative AI, computer vision and NLP.",
            "Analytical mindset: she breaks a problem down to find the right solution, as with the invoice automation, which started from an analysis of the existing process.",
            "Business focus: she builds tools that meet real operational needs, and supports the users.",
          ]),
        ],
        sources: sources("en", "about"),
      },
    },
    suggestions: follow("why", "results", "experience"),
  },
  {
    id: "job",
    keywords: ["poste", "poste recherche", "type de poste", "objectif professionnel", "cdi", "cdd", "contrat", "disponible", "recruter", "candidature", "entretien", "mobilite", "teletravail", "remote", "aix", "montpellier", "ville", "localisation", "basee", "looking", "open to", "relocate"],
    answer: {
      fr: {
        text: [
          "Kahina recherche un poste en CDD ou en CDI dans les domaines suivants :",
          bullets(["Data Engineer", "AI Engineer", "Ingénieure IA générative", "Analytics Engineer", "Développement de solutions Data et IA"]),
          "Elle est ouverte aux opportunités à Marseille, Aix-en-Provence, Montpellier et en télétravail.",
          `Pour échanger sur une opportunité : ${email}, le formulaire de contact${linkedin ? " ou LinkedIn" : ""}.`,
        ],
        sources: sources("fr", "contact"),
      },
      en: {
        text: [
          "Kahina is looking for a fixed-term or permanent position (CDD or CDI) in the following areas:",
          bullets(["Data Engineer", "AI Engineer", "Generative AI Engineer", "Analytics Engineer", "Building Data and AI solutions"]),
          "She is open to opportunities in Marseille, Aix-en-Provence, Montpellier and remote.",
          `To discuss an opportunity: ${email}, the contact form${linkedin ? " or LinkedIn" : ""}.`,
        ],
        sources: sources("en", "contact"),
      },
    },
    suggestions: follow("projectTypes", "specialisation", "contact"),
  },
  {
    id: "project-types",
    keywords: ["types de projets", "type de projet", "quels projets recherche", "projets recherche", "projets interessent", "kind of projects", "projects looking", "projects interest"],
    answer: {
      fr: {
        text: [
          "Elle souhaite intervenir sur :",
          bullets([
            "la conception de pipelines Data ;",
            "le traitement et la valorisation des données ;",
            "l'intégration de solutions d'IA, notamment à base de LLM ;",
            "le développement d'applications intelligentes.",
          ]),
        ],
        sources: sources("fr", "projects"),
      },
      en: {
        text: [
          "She would like to work on:",
          bullets([
            "designing data pipelines;",
            "processing and adding value to data;",
            "integrating AI solutions, especially LLM-based ones;",
            "building intelligent applications.",
          ]),
        ],
        sources: sources("en", "projects"),
      },
    },
    suggestions: follow("specialisation", "job", "consult"),
  },
  {
    id: "specialisation",
    keywords: ["specialisation", "specialite", "specialiser", "specialization", "orientation", "cloud", "domaine de predilection", "focus", "expertise"],
    answer: {
      fr: {
        text: [
          "Kahina souhaite développer une expertise en Data Engineering et en Cloud, tout en conservant une spécialisation en IA générative.",
          "Elle s'intéresse particulièrement aux pipelines de données, à l'architecture des systèmes Data et à l'intégration de solutions basées sur les LLM.",
        ],
        sources: sources("fr", "skills"),
      },
      en: {
        text: [
          "Kahina wants to build expertise in Data Engineering and the Cloud, while keeping a specialisation in generative AI.",
          "She is particularly interested in data pipelines, data system architecture and integrating LLM-based solutions.",
        ],
        sources: sources("en", "skills"),
      },
    },
    suggestions: follow("tech", "projectTypes", "rag"),
  },
  {
    id: "salary",
    keywords: ["salaire", "remuneration", "pretentions", "pretention salariale", "tarif", "tjm", "salary", "how much", "pay"],
    answer: {
      fr: {
        text: ["Les questions de rémunération se discutent directement avec Kahina, selon le poste et le contexte."],
        sources: sources("fr", "contact"),
      },
      en: {
        text: ["Salary questions are best discussed directly with Kahina, depending on the role and context."],
        sources: sources("en", "contact"),
      },
    },
    suggestions: follow("job", "contact"),
  },
  {
    id: "personal",
    keywords: ["age", "quel age", "mariee", "celibataire", "enfants", "adresse", "telephone", "numero", "date de naissance", "how old", "married", "phone number", "address"],
    answer: {
      fr: {
        text: ["Je ne communique pas d'informations personnelles. En revanche, je peux vous présenter son parcours, ses compétences et ses projets."],
      },
      en: {
        text: ["I don't share personal information. However, I can tell you about her background, skills and projects."],
      },
    },
    suggestions: follow("profile", "tech", "contact"),
  },
  {
    id: "contact",
    keywords: ["contact", "contacter", "email", "e-mail", "mail", "joindre", "ecrire", "reach", "linkedin"],
    answer: {
      fr: {
        text: [
          "Vous pouvez contacter Kahina :",
          bullets([`par e-mail : ${email}`, "avec le formulaire de contact du site", ...(linkedin ? [`sur LinkedIn : ${linkedin}`] : [])]),
        ],
        sources: sources("fr", "contact"),
      },
      en: {
        text: [
          "You can contact Kahina:",
          bullets([`by e-mail: ${email}`, "through the contact form on this site", ...(linkedin ? [`on LinkedIn: ${linkedin}`] : [])]),
        ],
        sources: sources("en", "contact"),
      },
    },
    suggestions: follow("job"),
  },
  {
    id: "cv",
    keywords: ["cv", "curriculum", "curriculum vitae", "resume", "telecharger", "download", "pdf"],
    answer: {
      fr: {
        text: ["Le CV n'est pas proposé en téléchargement sur le site. Vous pouvez le demander directement à Kahina via la page contact."],
        sources: sources("fr", "contact"),
      },
      en: {
        text: ["The CV isn't available for download on the site. You can ask Kahina for it directly through the contact page."],
        sources: sources("en", "contact"),
      },
    },
    suggestions: follow("profile", "experience", "contact"),
  },

  /* Compétences */
  {
    id: "tech",
    keywords: ["langages", "langage de programmation", "technologies", "outils", "stack", "maitrise", "maitrise-t-elle", "programming", "languages", "javascript", "typescript"],
    answer: {
      fr: {
        text: [
          "Kahina travaille principalement avec Python et SQL pour la Data et l'IA. Son niveau varie selon les technologies et leur contexte d'utilisation :",
          bullets([
            "Utilisées en production (assistant RAG) : Python, FastAPI, LangChain, Docling, ChromaDB, modèles d'embeddings, API de LLM, authentification JWT.",
            "Pratiquées en projets de formation et personnels : SQL, Pandas, Scikit-learn, TensorFlow, deep learning (CNN, GRU, GAN), PySpark, YOLO, MLflow, Docker et CI/CD, Power BI, Streamlit.",
            "Également utilisées : JavaScript et TypeScript.",
          ]),
        ],
        sources: sources("fr", "skills", "projects"),
      },
      en: {
        text: [
          "Kahina mainly works with Python and SQL for Data and AI. Her level depends on the technology and how she has used it:",
          bullets([
            "Used in production (RAG assistant): Python, FastAPI, LangChain, Docling, ChromaDB, embedding models, LLM APIs, JWT authentication.",
            "Practised in training and personal projects: SQL, Pandas, Scikit-learn, TensorFlow, deep learning (CNN, GRU, GAN), PySpark, YOLO, MLflow, Docker and CI/CD, Power BI, Streamlit.",
            "Also used: JavaScript and TypeScript.",
          ]),
        ],
        sources: sources("en", "skills", "projects"),
      },
    },
    suggestions: follow("specialisation", "production", "github"),
  },
  {
    id: "skills",
    keywords: ["competences", "sait faire", "savoir-faire", "points techniques"],
    answer: {
      fr: {
        text: [
          "Kahina couvre la chaîne complète, de la donnée brute à la solution en production. Chaque domaine s'appuie sur une réalisation concrète :",
          bullets([
            "IA générative et LLM (RAG, LangChain, ChromaDB, embeddings, prompt engineering) : un assistant RAG en production, utilisé chaque jour par plus de 30 collaborateurs.",
            "Data engineering et machine learning (Python, SQL, Pandas, Scikit-learn) : prédiction de la qualité de l'air, automatisation de la comparaison des factures.",
            "Deep learning et NLP : traduction automatique (GRU, attention de Bahdanau), détection de cancer sur images médicales, génération d'images avec des GAN.",
            "Mise en production (FastAPI, Docker, CI/CD, MLflow) : l'API de l'assistant RAG en production, des projets conteneurisés et testés automatiquement.",
            "Data visualisation (Power BI, Plotly, Streamlit) : tableaux de bord interactifs.",
          ]),
        ],
        sources: sources("fr", "skills", "projects"),
      },
      en: {
        text: [
          "Kahina covers the whole chain, from raw data to a solution in production. Each area is backed by a concrete achievement:",
          bullets([
            "Generative AI and LLMs (RAG, LangChain, ChromaDB, embeddings, prompt engineering): a RAG assistant in production, used daily by more than 30 employees.",
            "Data engineering and machine learning (Python, SQL, Pandas, Scikit-learn): air quality prediction, automated invoice comparison.",
            "Deep learning and NLP: machine translation (GRU, Bahdanau attention), cancer detection on medical images, image generation with GANs.",
            "Deployment (FastAPI, Docker, CI/CD, MLflow): the RAG assistant's API in production, containerised and automatically tested projects.",
            "Data visualisation (Power BI, Plotly, Streamlit): interactive dashboards.",
          ]),
        ],
        sources: sources("en", "skills", "projects"),
      },
    },
    suggestions: follow("tech", "softSkills", "production"),
  },
  {
    id: "genai",
    keywords: ["ia generative", "genai", "generative ai", "llm", "modele de langage", "modeles de langage", "language model", "prompt", "prompts", "prompt engineering", "agent", "agents", "ai agents", "agents ia"],
    answer: {
      fr: {
        text: [
          "L'IA générative est au cœur de son profil.",
          bullets([
            "En production : un assistant RAG (LangChain, ChromaDB, embeddings, LLM via API) utilisé chaque jour par plus de 30 collaborateurs.",
            "En projets : génération d'images avec des GAN (GANisme) et conception de l'architecture d'une IA générative conforme au RGPD et à l'AI Act (FashMatch).",
          ]),
        ],
        sources: sources("fr", "rag", "github"),
      },
      en: {
        text: [
          "Generative AI is at the heart of her profile.",
          bullets([
            "In production: a RAG assistant (LangChain, ChromaDB, embeddings, LLM via API) used daily by more than 30 employees.",
            "In projects: image generation with GANs (GANisme) and the architecture of a generative AI made compliant with the GDPR and the AI Act (FashMatch).",
          ]),
        ],
        sources: sources("en", "rag", "github"),
      },
    },
    suggestions: follow("rag", "production", "specialisation"),
  },
  {
    id: "data-ml",
    keywords: ["machine learning", "ml", "data engineering", "data engineer", "etl", "pipeline de donnees", "pipelines", "pandas", "numpy", "scikit-learn", "scikit", "sklearn", "tensorflow", "modelisation", "feature engineering", "deep learning", "data science", "data scientist"],
    answer: {
      fr: {
        text: [
          "Data engineering et machine learning :",
          bullets([
            "Pratiqué en entreprise : préparation et structuration des données pour l'assistant RAG, automatisation de la comparaison des factures en Python.",
            "Pratiqué en projets : prédiction de la qualité de l'air (Scikit-learn, feature engineering avancé), score de risque d'incendie par commune, recommandation de films à grande échelle avec Spark.",
            "Deep learning : détection de cancer sur images médicales (CNN, ResNet, Vision Transformer), vision par ordinateur avec YOLO, traduction automatique avec GRU et attention.",
          ]),
        ],
        sources: sources("fr", "skills", "github"),
      },
      en: {
        text: [
          "Data engineering and machine learning:",
          bullets([
            "At work: preparing and structuring data for the RAG assistant, automating invoice comparison in Python.",
            "In projects: air quality prediction (Scikit-learn, advanced feature engineering), fire risk score per town, large-scale movie recommendation with Spark.",
            "Deep learning: cancer detection on medical images (CNN, ResNet, Vision Transformer), computer vision with YOLO, machine translation with GRU and attention.",
          ]),
        ],
        sources: sources("en", "skills", "github"),
      },
    },
    suggestions: follow("nlp", "production", "github"),
  },
  {
    id: "production",
    keywords: ["production", "mise en production", "mis en production", "mlops", "deployer", "docker", "ci/cd", "cicd", "industrialisation", "industrialiser", "fastapi", "api", "jwt", "mlflow", "jenkins", "gitlab"],
    answer: {
      fr: {
        text: [
          "Oui. Kahina a conçu et déployé un assistant documentaire basé sur une architecture RAG, utilisé par plus de 30 collaborateurs.",
          "Le projet ne s'arrête pas à un prototype : il comprend une API REST développée avec FastAPI, une authentification JWT, un système d'indexation vectorielle et une chaîne de recherche documentaire.",
          "Il lui a permis de travailler sur toutes les étapes d'une application IA : préparation des données, embeddings, retrieval, intégration du LLM et exposition du service.",
          "En projets, elle a aussi conteneurisé et déployé avec Docker et CI/CD (qualité de l'air), suivi des entraînements avec MLflow et automatisé les tests avec GitHub Actions (Place Publique).",
        ],
        sources: sources("fr", "rag", "projects"),
      },
      en: {
        text: [
          "Yes. Kahina designed and deployed a RAG-based document assistant used by more than 30 employees.",
          "It is more than a prototype: it includes a REST API built with FastAPI, JWT authentication, vector indexing and a document search chain.",
          "It let her work on every step of an AI application: data preparation, embeddings, retrieval, LLM integration and serving.",
          "In projects, she also containerised and deployed with Docker and CI/CD (air quality), tracked training with MLflow and automated tests with GitHub Actions (Place Publique).",
        ],
        sources: sources("en", "rag", "projects"),
      },
    },
    suggestions: follow("rag", "tech", "results"),
  },
  {
    id: "dataviz",
    keywords: ["dataviz", "data viz", "visualisation", "visualization", "power bi", "powerbi", "power query", "dashboard", "dashboards", "tableau de bord", "streamlit", "plotly", "matplotlib", "seaborn", "reporting", "data analyst", "analytics", "analyse de donnees"],
    answer: {
      fr: {
        text: [
          `Data visualisation : ${skillCategories.find((c) => c.id === "dataviz-mlops")?.skills.filter((s) => !/docker|api/i.test(s.name)).map((s) => s.name).join(", ") ?? "Power BI, Plotly, Streamlit"}.`,
          "Mise en pratique : un dashboard interactif de visualisation et de simulation (qualité de l'air), une cartographie interactive des incendies en France (Streamlit) et une analyse des ventes orientée décisions business.",
        ],
        sources: sources("fr", "skills", "github"),
      },
      en: {
        text: [
          "Data visualisation: Power BI & Power Query, Plotly, Matplotlib, Seaborn, Streamlit.",
          "In practice: an interactive visualisation and simulation dashboard (air quality), an interactive map of forest fires in France (Streamlit) and a sales analysis driving business decisions.",
        ],
        sources: sources("en", "skills", "github"),
      },
    },
    suggestions: follow("tech", "github"),
  },
  {
    id: "languages",
    weight: 2,
    keywords: ["langue", "langues", "anglais", "english", "speak", "spoken"],
    answer: {
      fr: { text: [`Langues : français et ${lowerFirst(profile.languages.join(", "))}.`], sources: sources("fr", "about") },
      en: { text: ["Languages: French and professional English."], sources: sources("en", "about") },
    },
    suggestions: follow("profile", "job"),
  },

  /* Parcours */
  {
    id: "experience",
    keywords: ["experience", "parcours professionnel", "travail", "work", "le wagon", "wagon", "communaute", "entreprise", "career"],
    answer: {
      fr: {
        text: [
          "Son parcours professionnel, du plus récent au plus ancien :",
          experiences.map((e) => `• ${e.title}, ${e.company} (${e.durationLabel})\n   ${e.achievements.join(" ")}`).join("\n"),
        ],
        sources: sources("fr", "experience"),
      },
      en: {
        text: [
          "Her professional experience, latest first:",
          bullets([
            "AI & Automation Project Lead, La Communauté (11 months): designed and deployed a RAG assistant used daily by 30+ employees; automated the comparison of APA invoices.",
            "Air quality prediction, AJC Formation (3 months): Scikit-learn model with advanced feature engineering, interactive dashboard, Docker + CI/CD deployment.",
            "Data Science Teaching Assistant, Le Wagon (9 months): supported 3 cohorts on Python, SQL, machine learning and visualisation, 9/10 satisfaction.",
          ]),
        ],
        sources: sources("en", "experience"),
      },
    },
    suggestions: follow("rag", "education", "softSkills"),
  },
  {
    id: "education",
    keywords: ["formation", "ecole", "master", "licence", "education", "degree", "school", "plateforme", "etudiante"],
    answer: {
      fr: {
        text: [
          "Sa formation, de la plus récente à la plus ancienne :",
          educationList("fr"),
          "Un double socle : l'ingénierie logicielle et les mathématiques, puis une spécialisation en Data et en Intelligence Artificielle.",
        ],
        sources: sources("fr", "education"),
      },
      en: {
        text: [
          "Her education, latest first:",
          educationList("en"),
          "A double foundation: software engineering and mathematics, then a specialisation in Data and Artificial Intelligence.",
        ],
        sources: sources("en", "education"),
      },
    },
    suggestions: follow("experience", "specialisation", "tech"),
  },
  {
    id: "interests",
    keywords: ["loisir", "loisirs", "passion", "passions", "hobby", "hobbies", "voyage", "voyages", "lecture", "livre", "livres", "centres d'interet", "temps libre", "travel", "reading"],
    answer: {
      fr: { text: [`Ses centres d'intérêt : ${profile.interests.join(" ; ")}.`], sources: sources("fr", "about") },
      en: {
        text: ["Her interests: personal development and reading; discovering the world (Ecuador, Jordan, Portugal, Germany, Spain)."],
        sources: sources("en", "about"),
      },
    },
    suggestions: follow("profile", "softSkills"),
  },
  {
    id: "articles",
    keywords: ["article", "articles", "blog", "tutoriel", "tutorial", "publication", "publications", "veille", "ecrit", "writes"],
    answer: {
      fr: {
        text: ["Kahina partage ce qu'elle apprend. Son dernier tutoriel : « Construire un assistant RAG avec LangChain et ChromaDB », étape par étape."],
        sources: sources("fr", "articles"),
      },
      en: {
        text: ["Kahina shares what she learns. Her latest tutorial: “Construire un assistant RAG avec LangChain et ChromaDB” (building a RAG assistant step by step, in French)."],
        sources: sources("en", "articles"),
      },
    },
    suggestions: follow("rag", "github"),
  },

  /* Projets */
  {
    id: "rag",
    weight: 2,
    keywords: ["rag", "assistant rag", "assistant ia", "assistant documentaire", "chatbot", "langchain", "chromadb", "docling", "embeddings", "embedding", "base vectorielle", "vectorielle", "recherche semantique", "retrieval", "chunks", "chunking"],
    answer: {
      fr: {
        text: [
          "Son assistant repose sur une architecture RAG (Retrieval-Augmented Generation), qui permet à un modèle de langage de répondre à partir d'une documentation interne. Il comprend plusieurs étapes :",
          [
            "1. Ingestion : extraction des documents avec Docling.",
            "2. Découpage : segmentation des documents en chunks.",
            "3. Vectorisation : transformation des textes en embeddings.",
            "4. Stockage : indexation des vecteurs dans ChromaDB.",
            "5. Recherche : récupération des passages pertinents selon la question.",
            "6. Génération : transmission du contexte récupéré au modèle de langage pour construire la réponse.",
          ].join("\n"),
          "Technologies : Python, LangChain, Docling, ChromaDB, FastAPI et modèles d'embeddings. L'application expose une API REST avec authentification JWT.",
          "Résultat : utilisé par plus de 30 collaborateurs, avec un temps de recherche documentaire réduit d'environ 60 % (estimation).",
        ],
        sources: sources("fr", "rag", "ragTutorial"),
      },
      en: {
        text: [
          "Her assistant is built on a RAG (Retrieval-Augmented Generation) architecture, which lets a language model answer from internal documentation. It has several steps:",
          [
            "1. Ingestion: document extraction with Docling.",
            "2. Splitting: documents segmented into chunks.",
            "3. Vectorisation: texts turned into embeddings.",
            "4. Storage: vectors indexed in ChromaDB.",
            "5. Retrieval: relevant passages fetched for the question.",
            "6. Generation: the retrieved context is passed to the language model to build the answer.",
          ].join("\n"),
          "Technologies: Python, LangChain, Docling, ChromaDB, FastAPI and embedding models. The application exposes a REST API with JWT authentication.",
          "Result: used by more than 30 employees, with document search time cut by about 60% (estimate).",
        ],
        sources: sources("en", "rag", "ragTutorial"),
      },
    },
    suggestions: follow("production", "results", "specialisation"),
  },
  {
    id: "invoices",
    weight: 2,
    keywords: ["facture", "factures", "facturation", "apa", "automatisation", "invoice", "invoices", "automation", "matching"],
    answer: {
      fr: {
        text: [
          `Problème : ${invoiceProject ? lowerFirst(invoiceProject.objective) : "automatiser une tâche répétitive de la facturation."}`,
          "Solution : analyse du processus existant, identification des tâches automatisables, développement en Python d'une comparaison automatique des factures APA, puis tests et adaptation aux besoins des utilisateurs.",
          "Résultat : environ une demi-journée de travail économisée chaque mois pour l'équipe facturation.",
        ],
        sources: invoiceProject ? [{ label: invoiceProject.title, href: `/projets/${invoiceProject.slug}` }] : sources("fr", "projects"),
      },
      en: {
        text: [
          "Problem: automate a repetitive part of the billing process and reduce the time spent on checks.",
          "Solution: analysis of the existing process, identification of what can be automated, a Python tool comparing APA invoices automatically, then testing and adapting it to users' needs.",
          "Result: about half a day of work saved every month for the billing team.",
        ],
        sources: invoiceProject ? [{ label: "Invoice matching tool", href: `/projets/${invoiceProject.slug}` }] : sources("en", "projects"),
      },
    },
    suggestions: follow("rag", "results"),
  },
  {
    id: "air",
    weight: 2,
    keywords: ["qualite de l'air", "qualite air", "pollution", "air quality", "prediction de la qualite"],
    answer: {
      fr: {
        text: [
          `Problème : ${airProject ? lowerFirst(airProject.objective) : "prédire la qualité de l'air."}`,
          "Solution : préparation des données, feature engineering avancé, modèle de prédiction avec Scikit-learn, dashboard de visualisation et de simulation, puis conteneurisation et déploiement avec Docker et CI/CD.",
          "Résultat : une solution complète, de la préparation des données jusqu'au déploiement.",
        ],
        sources: airProject ? [{ label: airProject.title, href: `/projets/${airProject.slug}` }] : sources("fr", "projects"),
      },
      en: {
        text: [
          "Problem: predict air quality from environmental data.",
          "Solution: data preparation, advanced feature engineering, a Scikit-learn prediction model, a visualisation and simulation dashboard, then containerisation and deployment with Docker and CI/CD.",
          "Result: a complete solution, from data preparation to deployment.",
        ],
        sources: airProject ? [{ label: "Air quality prediction", href: `/projets/${airProject.slug}` }] : sources("en", "projects"),
      },
    },
    suggestions: follow("production", "github"),
  },
  {
    id: "projects",
    keywords: ["projets", "portfolio", "realisations"],
    answer: {
      fr: {
        text: [
          "Ses projets professionnels :",
          bullets([
            "Assistant IA RAG (La Communauté) : en production, utilisé chaque jour par plus de 30 collaborateurs.",
            "Outil de matching des factures (La Communauté) : une demi-journée de travail gagnée chaque mois.",
            "Prédiction de la qualité de l'air (AJC Formation) : modèle Scikit-learn, dashboard, déploiement Docker et CI/CD.",
          ]),
          `Sur GitHub, d'autres projets Data et IA : ${githubProjects.map((p) => p.title).join(", ")}.`,
        ],
        sources: sources("fr", "projects", "github"),
      },
      en: {
        text: [
          "Her professional projects:",
          bullets([
            "RAG AI assistant (La Communauté): in production, used daily by more than 30 employees.",
            "Invoice matching tool (La Communauté): half a day of work saved every month.",
            "Air quality prediction (AJC Formation): Scikit-learn model, dashboard, Docker and CI/CD deployment.",
          ]),
          `On GitHub, more Data and AI projects: ${githubProjects.map((p) => p.title).join(", ")}.`,
        ],
        sources: sources("en", "projects", "github"),
      },
    },
    suggestions: follow("rag", "github", "consult"),
  },
  {
    id: "consult",
    keywords: ["consulter", "voir projets", "voir ses projets", "acceder", "trouver projets", "detail des projets", "see projets", "view projets", "where projets"],
    answer: {
      fr: {
        text: [
          "Chaque projet présenté dans son portfolio permet de découvrir la problématique, les technologies utilisées, les choix techniques et les résultats obtenus. Ses autres projets sont publics sur GitHub.",
          "Je peux aussi vous orienter vers le projet qui correspond le mieux à votre domaine : IA générative, NLP, vision par ordinateur, machine learning ou data engineering.",
        ],
        sources: sources("fr", "projects", "github"),
      },
      en: {
        text: [
          "Each project in her portfolio presents the problem, the technologies used, the technical choices and the results. Her other projects are public on GitHub.",
          "I can also point you to the project that best matches your field: generative AI, NLP, computer vision, machine learning or data engineering.",
        ],
        sources: sources("en", "projects", "github"),
      },
    },
    suggestions: follow("rag", "nlp", "github"),
  },
  {
    id: "github",
    keywords: ["github", "depot", "projets github", "sur github", "autres projets", "projets personnels", "projets perso", "open source", "code source", "son code", "other projets", "side projets"],
    answer: {
      fr: {
        text: [
          "En plus de ses projets professionnels, Kahina publie des projets Data et IA sur GitHub :",
          bullets(githubProjects.map((p) => `${p.title} : ${p.summary.split(". ")[0]}.`)),
        ],
        sources: sources("fr", "github"),
      },
      en: {
        text: [
          "Besides her professional work, Kahina publishes Data and AI projects on GitHub:",
          bullets(githubProjects.map((p) => `${p.title}: ${p.summaryEn.split(". ")[0]}.`)),
        ],
        sources: sources("en", "github"),
      },
    },
    suggestions: follow("nlp", "production", "consult"),
  },

  /* Un sujet par projet GitHub */
  ...githubProjects.map<KnowledgeEntry>((project) => ({
    id: `github-${project.id}`,
    weight: 2,
    keywords: project.keywords,
    answer: {
      fr: {
        text: [project.summary, `Outils : ${project.stack.join(", ")}.`],
        sources: [{ label: `${project.title} (GitHub)`, href: project.repo }],
      },
      en: {
        text: [project.summaryEn, `Tools: ${project.stack.join(", ")}.`],
        sources: [{ label: `${project.title} (GitHub)`, href: project.repo }],
      },
    },
    suggestions: follow("github", "tech", "results"),
  })),
];

/** Réponse quand aucune intention n'est reconnue */
export const UNKNOWN: Pick<KnowledgeEntry, "answer" | "suggestions"> = {
  answer: {
    fr: {
      text: [
        "Je n'ai pas encore cette information dans ma base de connaissances. En revanche, je peux vous présenter les projets, les compétences techniques ou le parcours de Kahina.",
      ],
    },
    en: {
      text: [
        "I don't have this information in my knowledge base yet. However, I can tell you about Kahina's projects, technical skills or background.",
      ],
    },
  },
  suggestions: follow("consult", "tech", "profile"),
};
