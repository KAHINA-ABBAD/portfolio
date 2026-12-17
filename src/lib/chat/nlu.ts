/**
 * Compréhension de la question (étapes 2 et 3 du fonctionnement d'Ada) :
 * normalisation du texte, puis reconnaissance de l'intention par mots-clés.
 */

export type Lang = "fr" | "en";

/** Mots qui ne portent pas de sens pour reconnaître le sujet de la question. */
const STOP_WORDS = new Set([
  // français
  "a", "au", "aux", "avec", "ce", "ces", "cette", "d", "dans", "de", "des", "du", "elle", "en", "est", "et", "il",
  "j", "je", "l", "la", "le", "les", "leur", "m", "ma", "me", "mes", "moi", "mon", "n", "ne", "nous", "on", "ou",
  "par", "pas", "peut", "pour", "qu", "que", "quel", "quelle", "quelles", "quels", "s", "sa", "se", "ses", "son",
  "sont", "sur", "t", "ta", "te", "tes", "ton", "tu", "un", "une", "vos", "votre", "vous", "y", "deja", "bien",
  "donc", "alors", "est-ce", "estce", "svp", "stp",
  // anglais
  "an", "and", "are", "can", "could", "did", "do", "does", "for", "has", "have", "her", "in", "is", "it", "me",
  "my", "of", "on", "she", "the", "to", "what", "which", "with", "you", "your", "please",
]);

/** Synonymes ramenés à un mot de référence, pour que les variantes tombent sur le même sujet. */
const SYNONYMS: Record<string, string> = {
  embaucher: "recruter",
  embauche: "recruter",
  engager: "recruter",
  recrutement: "recruter",
  hire: "recruter",
  hiring: "recruter",
  competence: "competences",
  skill: "competences",
  skills: "competences",
  aptitudes: "competences",
  projet: "projets",
  project: "projets",
  projects: "projets",
  realisation: "realisations",
  techno: "technologies",
  technos: "technologies",
  technologie: "technologies",
  technology: "technologies",
  technologies: "technologies",
  outil: "outils",
  tools: "outils",
  experiences: "experience",
  diplome: "formation",
  diplomes: "formation",
  etudes: "formation",
  cursus: "formation",
  dispo: "disponible",
  disponibilite: "disponible",
  available: "disponible",
  emploi: "poste",
  job: "poste",
  role: "poste",
  boulot: "poste",
  deploye: "deployer",
  deploiement: "deployer",
  deploy: "deployer",
  deployed: "deployer",
  resultat: "resultats",
  results: "resultats",
  llms: "llm",
  // Variantes et fautes de frappe courantes de « s'appeler »
  appel: "appelle",
  appelles: "appelle",
  appele: "appelle",
  appelee: "appelle",
  appeler: "appelle",
  appeles: "appelle",
  apelle: "appelle",
  apel: "appelle",
  apelles: "appelle",
  apeler: "appelle",
  called: "appelle",
  named: "appelle",
  prenom: "nom",
  name: "nom",
  depots: "depot",
  repos: "depot",
  repo: "depot",
  repository: "depot",
};

/** Minuscules, sans accents, apostrophes et ponctuation unifiées. */
function clean(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’`']/g, " ")
    // Pronoms collés par un tiret : « maîtrise-t-elle », « appelles-tu », « présente-moi »
    .replace(/-t-(elle|il|on|elles|ils)\b/g, " $1")
    .replace(/-(elle|il|on|elles|ils|tu|vous|nous|je|moi|toi)\b/g, " $1")
    .replace(/[^a-z0-9/+#@.\s-]/g, " ")
    .replace(/(^|\s)-+|-+(\s|$)/g, " ")
    .replace(/\.(\s|$)/g, " ");
}

/** Étape 2 : normalisation (minuscules, accents, mots inutiles, synonymes). */
export function normalizeText(text: string): string {
  return clean(text)
    .split(/\s+/)
    .filter((word) => word && !STOP_WORDS.has(word))
    .map((word) => SYNONYMS[word] ?? word)
    .join(" ");
}

// Mots outils typiques de chaque langue, comptés avant la normalisation.
const EN_WORDS = new Set([
  "what", "who", "how", "which", "where", "when", "why", "does", "do", "is", "are", "she", "her", "you", "your",
  "tell", "me", "about", "can", "the", "a", "an", "of", "and", "hello", "hi", "thanks", "thank", "skills",
  "projects", "experience", "available", "hire", "should", "we", "has", "have", "show", "introduce", "describe",
  "explain", "her", "looking",
]);
const FR_WORDS = new Set([
  "quel", "quelle", "quels", "quelles", "qui", "comment", "pourquoi", "ou", "est", "elle", "ses", "son", "sa",
  "le", "la", "les", "des", "une", "un", "du", "de", "et", "tu", "vous", "moi", "bonjour", "salut", "merci",
  "parle", "presente", "raconte", "competences", "projets", "formation", "recruter", "contacter", "a-t-elle",
]);

export function detectLanguage(text: string): Lang {
  const words = clean(text).split(/\s+/).filter(Boolean);
  const en = words.filter((word) => EN_WORDS.has(word)).length;
  const fr = words.filter((word) => FR_WORDS.has(word)).length;
  return en > fr ? "en" : "fr";
}

export interface Recognizable {
  id: string;
  keywords: string[];
  /** Multiplie le score : un sujet précis l'emporte sur un mot générique comme « projets » */
  weight?: number;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Étape 3 : reconnaissance de l'intention. Les mots-clés passent par la même normalisation
 * que la question ; chaque mot-clé trouvé rapporte sa longueur (les expressions précises pèsent plus).
 */
export function recognizeIntent<T extends Recognizable>(question: string, intents: T[]): T | null {
  const text = ` ${normalizeText(question)} `;
  let best: { intent: T; score: number } | null = null;

  for (const intent of intents) {
    let score = 0;
    for (const keyword of intent.keywords) {
      const normalized = normalizeText(keyword);
      if (!normalized) continue;
      const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(normalized)}([^a-z0-9]|$)`);
      if (pattern.test(text)) score += normalized.length;
    }
    score *= intent.weight ?? 1;
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }

  return best?.intent ?? null;
}
