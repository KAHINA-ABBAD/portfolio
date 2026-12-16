/**
 * Ada, l'assistante (simulée) de Kahina.
 *
 * Aucun appel réseau, aucun LLM : détection de mots-clés et réponses écrites à l'avance.
 * Ton : humour à la française (second degré, autodérision, une pointe de Marseille),
 * mais les FAITS viennent toujours des données du portfolio. L'humour porte sur Ada
 * elle-même, jamais sur des informations inventées à propos de Kahina.
 * Sera remplacée par l'appel à la route API du pipeline RAG.
 */
import { education } from "@/data/education";
import { experiences } from "@/data/experiences";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { ASSISTANT_NAME } from "./persona";
import type { ChatReply, ChatSource } from "./types";

type Lang = "fr" | "en";

interface Intent {
  id: string;
  keywords: string[];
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
  {
    id: "joke",
    keywords: ["blague", "drole", "humour", "rigoler", "rire", "joke", "funny", "make me laugh"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            pick("joke-en", [
              "Why did the data scientist break up with the spreadsheet? Too many unresolved issues… and way too many merged cells.",
              "A SQL query walks into a bar, goes up to two tables and asks: “Can I JOIN you?”",
            ]),
            "Now, if you want something truly impressive: ask me about Kahina's RAG assistant.",
          ])
        : reply([
            pick("joke", [
              "Pourquoi les data scientists n'aiment pas la nature ? Trop de valeurs aberrantes… et pas assez de Wi-Fi.",
              "Une requête SQL entre dans un bar, s'approche de deux tables et demande : « Je peux faire une jointure avec vous ? »",
              "C'est l'histoire d'un modèle en surapprentissage. Il connaissait toutes les blagues par cœur… mais n'en comprenait aucune nouvelle.",
              "Vous savez pourquoi Python est le langage préféré de Kahina ? Parce qu'avec lui, même les erreurs sont indentées proprement.",
            ]),
            "Bon, je ne quitte pas mon emploi pour faire du stand-up. Une vraie question sur Kahina ?",
          ]),
  },

  /* ---------- Recrutement ---------- */
  {
    id: "hiring",
    keywords: ["recruter", "recrutement", "embaucher", "embauche", "disponible", "disponibilite", "dispo", "cdi", "cdd", "alternance", "entretien", "candidature", "hire", "hiring", "available", "interview", "job offer"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Ah, a serious question! Let me straighten my pixels.",
            `For availability and opportunities, the best is to ask Kahina directly: ${profile.contact.email}${linkedin ? ` or on LinkedIn` : ""}. I handle the questions, she handles the interviews.`,
          ], [contactSource])
        : reply([
            pick("hiring", [
              "Ah, une question sérieuse ! Je redresse mes pixels.",
              "Vous êtes au bon endroit. Enfin presque : je ne suis que l'assistante.",
            ]),
            `Pour les disponibilités et les opportunités, le plus simple est d'en parler directement avec Kahina : ${profile.contact.email}, le formulaire de contact${linkedin ? " ou LinkedIn" : ""}. Moi je gère les questions, elle gère les entretiens. Chacun son métier.`,
          ], [contactSource]),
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
            "I'm biased, I admit it. But the facts aren't:",
            `• She designed and deployed on her own a RAG AI assistant used daily by more than 30 employees.\n• She automated the comparison of APA invoices, saving about half a day of work every month.\n• She taught data science to 3 cohorts of students at Le Wagon (9/10 average satisfaction).`,
            "In short: she doesn't just build models, she ships solutions that people actually use.",
          ], [about(lang), { label: "Projects", href: "/projets" }])
        : reply([
            "Je suis de parti pris, je l'avoue. Mais les faits, eux, ne le sont pas :",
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

  /* ---------- Projets ---------- */
  {
    id: "rag-project",
    keywords: ["rag", "assistant ia", "agent ia", "chatbot", "langchain", "chromadb", "ai assistant", "llm"],
    answer: (lang) => {
      if (!ragProject) return unknown(lang);
      const source = [{ label: ragProject.title, href: `/projets/${ragProject.slug}` }];
      return lang === "en"
        ? reply([
            "Ah, my big sister! The project I'm a bit jealous of.",
            "At La Communauté (Marseille), Kahina designed and deployed on her own a RAG-based AI assistant used daily by more than 30 employees. She built the semantic search pipeline with LangChain and ChromaDB, integrated LLMs through an API and developed the REST API with FastAPI. Estimated reduction in document search time: 60%.",
          ], source)
        : reply([
            pick("rag", [
              "Ah, ma grande sœur ! Le projet dont je suis un peu jalouse, je l'avoue.",
              "Le projet phare. Celui dont on parle encore à la machine à café (enfin, j'imagine, je n'y ai pas accès).",
            ]),
            `${ragProject.summary} Kahina a développé le pipeline de recherche sémantique avec LangChain et ChromaDB, intégré des modèles de langage via API et développé l'API REST avec FastAPI.`,
            "Résultat : un temps de recherche documentaire réduit d'environ 60 %. À Marseille on exagère tout… sauf ce chiffre.",
          ], source);
    },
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
            "The kind of project that makes accountants cry… with joy.",
            "Kahina automated the comparison of APA invoices for the billing team at La Communauté. It saves about half a day of work each month.",
          ], source)
        : reply([
            "Le genre de projet qui fait pleurer les comptables… de joie.",
            `${project.summary} ${project.results[0] ?? ""}`,
            "Une demi-journée par mois, c'est un long déjeuner en terrasse de gagné. Ou du travail plus intéressant, au choix.",
          ], source);
    },
  },
  {
    id: "air-project",
    keywords: ["air", "pollution", "qualite de l'air", "scikit", "prediction", "machine learning", "ml"],
    answer: (lang) => {
      const project = projects.find((p) => p.slug === "prediction-qualite-air");
      if (!project) return unknown(lang);
      const source = [{ label: project.title, href: `/projets/${project.slug}` }];
      return lang === "en"
        ? reply([
            "Predicting air pollution: more reliable than the weather forecast, and that's saying something.",
            "With AJC Formation, Kahina built an air pollution prediction model with Scikit-learn and advanced feature engineering, an interactive visualisation and simulation dashboard, and deployed it with Docker and CI/CD.",
          ], source)
        : reply([
            "Prédire la pollution de l'air : un exercice plus fiable que la météo du week-end, c'est dire.",
            `${project.objective} Kahina a réalisé le feature engineering, le modèle avec Scikit-learn, un dashboard de visualisation et de simulation, puis le déploiement avec Docker et CI/CD.`,
          ], source);
    },
  },
  {
    id: "projects",
    keywords: ["projet", "projets", "realisation", "realisations", "project", "projects", "portfolio"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Grab a coffee, here's the menu:",
            projects.map((p) => `• ${p.title} (${p.organization})`).join("\n"),
            "Ask me about any of them, I won't spoil the ending.",
          ], [{ label: "Projects", href: "/projets" }])
        : reply([
            pick("projects", [
              "Installez-vous, voici la carte du jour :",
              "Au menu, trois projets, zéro PowerPoint de 80 slides :",
            ]),
            projects.map((p) => `• ${p.title} (${p.organization})`).join("\n"),
            "Demandez-moi le détail de l'un d'eux, je vous fais la visite guidée.",
          ], [{ label: "Projets", href: "/projets" }]),
  },

  /* ---------- Profil ---------- */
  {
    id: "skills",
    keywords: ["competence", "competences", "skill", "skills", "stack", "techno", "technos", "outil", "outils", "python", "sql", "maitrise", "sait faire"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Her toolbox is better organised than my memory:",
            skillCategories.map((c) => `• ${c.title}: ${c.skills.map((s) => s.name).join(", ")}`).join("\n"),
          ], [{ label: "Skills", href: "/competences" }])
        : reply([
            pick("skills", [
              "Sa boîte à outils est mieux rangée que mon cache mémoire :",
              "Accrochez-vous, la liste est plus longue qu'un menu de brasserie :",
            ]),
            skillCategories.map((c) => `• ${c.title} : ${c.skills.map((s) => s.name).join(", ")}`).join("\n"),
          ], [{ label: "Compétences", href: "/competences" }]),
  },
  {
    id: "experience",
    keywords: ["experience", "experiences", "parcours professionnel", "poste", "postes", "travail", "job", "work", "le wagon", "communaute", "entreprise"],
    answer: (lang) =>
      lang === "en"
        ? reply([
            "Her professional path, in chronological disorder (latest first):",
            experiences.map((e) => `• ${e.title}, ${e.company} (${e.durationLabel})`).join("\n"),
          ], [{ label: "About", href: "/a-propos#experiences" }])
        : reply([
            pick("experience", [
              "Son parcours professionnel, du plus récent au plus ancien (comme les fromages, ça se bonifie) :",
              "Voici le CV version express, sans la police Comic Sans :",
            ]),
            experiences.map((e) => `• ${e.title}, ${e.company} (${e.durationLabel})`).join("\n"),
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
        ? reply(["A good student, and it shows:", list], [{ label: "About", href: "/a-propos#formation" }])
        : reply([
            pick("education", [
              "Côté études, elle n'a pas fait semblant :",
              "Des diplômes, il y en a. Et pas des diplômes de pétanque (quoique, à Marseille, ça compte) :",
            ]),
            list,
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
    keywords: ["contact", "contacter", "email", "e-mail", "mail", "joindre", "ecrire", "reach", "linkedin", "github"],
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
            "Let me introduce my boss (she didn't pay me to say nice things, I'm just honest):",
            "Kahina HINNI is a Data Scientist & Engineer in the final year of the Master “Expert IA / Data” at La Plateforme_ in Marseille. She designed and deployed a RAG AI assistant used by more than 30 employees.",
          ], [about(lang)])
        : reply([
            pick("profile", [
              "Je vous présente ma patronne. Elle ne m'a pas payée pour dire du bien d'elle : je suis juste honnête.",
              "Kahina en version courte, parce qu'on n'a pas toute la journée (enfin moi si, mais vous non) :",
            ]),
            `${fullName} est ${profile.headline.replace(" | ", " et ")}, basée à ${profile.location}, en dernière année du Master « Expert IA / Data » à La Plateforme_. ${profile.highlight}`,
            "Vous voulez le détail de ses projets, de ses compétences ou de son parcours ?",
          ], [about(lang)]),
  },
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
  }, 0);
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
