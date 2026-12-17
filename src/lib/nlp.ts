import { normalizeSkill, NORMALIZED_SKILLS, resolveAlias, SKILL_DATABASE } from "./skills";

const STOPWORDS = new Set([
  "a", "about", "above", "after", "again", "against", "all", "am", "an", "and",
  "any", "are", "aren't", "as", "at", "be", "because", "been", "before", "being",
  "below", "between", "both", "but", "by", "can", "can't", "cannot", "could",
  "couldn't", "did", "didn't", "do", "does", "doesn't", "doing", "don't", "down",
  "during", "each", "few", "for", "from", "further", "had", "hadn't", "has",
  "hasn't", "have", "haven't", "having", "he", "he'd", "he'll", "he's", "her",
  "here", "here's", "hers", "herself", "him", "himself", "his", "how", "how's",
  "i", "i'd", "i'll", "i'm", "i've", "if", "in", "into", "is", "isn't", "it",
  "it's", "its", "itself", "let's", "me", "more", "most", "mustn't", "my",
  "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other",
  "ought", "our", "ours", "ourselves", "out", "over", "own", "same", "shan't",
  "she", "she'd", "she'll", "she's", "should", "shouldn't", "so", "some", "such",
  "than", "that", "that's", "the", "their", "theirs", "them", "themselves",
  "then", "there", "there's", "these", "they", "they'd", "they'll", "they're",
  "they've", "this", "those", "through", "to", "too", "under", "until", "up",
  "very", "was", "wasn't", "we", "we'd", "we'll", "we're", "we've", "were",
  "weren't", "what", "what's", "when", "when's", "where", "where's", "which",
  "while", "who", "who's", "whom", "why", "why's", "with", "won't", "would",
  "wouldn't", "you", "you'd", "you'll", "you're", "you've", "your", "yours",
  "yourself", "yourselves", "will", "shall", "may", "might", "can", "could",
  "resume", "cv", "curriculum", "vitae", "experience", "work", "education",
  "university", "college", "degree", "bachelor", "master", "phd", "school",
  "email", "phone", "address", "name", "contact", "profile", "summary",
  "objective", "references", "available", "upon", "request", "responsibilities",
  "responsible", "role", "position", "company", "project", "projects",
  "skills", "skill", "languages", "frameworks", "tools", "technologies",
  "certification", "certifications", "certified", "awards", "achievement",
  "achievements", "hobbies", "interests", "hobbies", "year", "years", "month",
  "months", "january", "february", "march", "april", "may", "june", "july",
  "august", "september", "october", "november", "december", "present",
  "current", "etc", "including", "include", "includes", "using", "used",
  "use", "uses", "ability", "strong", "excellent", "good", "team", "teamwork",
  "candidate", "job", "description", "requirements", "required", "preferred",
  "qualification", "qualifications", "looking", "join", "joining",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s/-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function removeStopwords(tokens: string[]): string[] {
  return tokens.filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

interface StemmerStep {
  (word: string): string;
}

const step1a: Record<string, string> = {
  "sses": "ss",
  "ies": "i",
  "ss": "ss",
  "s": "",
};

function stem(word: string): string {
  let w = word.toLowerCase();
  if (w.length <= 2) return w;

  // step 1a
  for (const [suffix, repl] of Object.entries(step1a)) {
    if (w.endsWith(suffix)) {
      w = w.slice(0, -suffix.length) + repl;
      break;
    }
  }
  // step 1b
  if (w.endsWith("eed")) {
    const stem = w.slice(0, -3);
    if (measure(stem) > 0) w = stem + "ee";
  } else if (w.endsWith("ed") || w.endsWith("ing")) {
    const suffix = w.endsWith("ed") ? "ed" : "ing";
    const stem = w.slice(0, -suffix.length);
    if (containsVowel(stem)) {
      w = stem;
      if (w.endsWith("at") || w.endsWith("bl") || w.endsWith("iz")) {
        w = w + "e";
      } else if (doubleConsonant(w) && !/lsz$/.test(w)) {
        w = w.slice(0, -1);
      } else if (measure(w) === 1 && cvc(w)) {
        w = w + "e";
      }
    }
  }
  // step 1c
  if (w.endsWith("y")) {
    const stem = w.slice(0, -1);
    if (containsVowel(stem)) w = stem + "i";
  }

  // step 4 - common suffixes
  const step4 = ["ational", "tional", "enci", "anci", "abli", "alli", "entli",
    "ousli", "alli", "ization", "ation", "ator", "alism", "iveness", "fulness",
    "ousness", "aliti", "iviti", "biliti", "logi", "ement", "ment", "ation",
    "ation", "able", "ible", "ance", "ence", "ate", "iti", "ous", "ive", "ize",
    "ise", "al", "er", "ic", "ity", "ive"];
  for (const suffix of step4) {
    if (w.endsWith(suffix)) {
      const stem = w.slice(0, -suffix.length);
      if (measure(stem) > 1) {
        w = stem;
      }
      break;
    }
  }

  return w;
}

function isVowel(c: string): boolean {
  return "aeiou".includes(c);
}

function containsVowel(word: string): boolean {
  return word.split("").some(isVowel);
}

function doubleConsonant(word: string): boolean {
  if (word.length < 2) return false;
  const last = word[word.length - 1];
  const second = word[word.length - 2];
  return last === second && !isVowel(last);
}

function cvc(word: string): boolean {
  if (word.length < 3) return false;
  const n = word.length;
  return (
    !isVowel(word[n - 3]) &&
    isVowel(word[n - 2]) &&
    !isVowel(word[n - 1]) &&
    !"wxy".includes(word[n - 1])
  );
}

function measure(word: string): number {
  let m = 0;
  let prevVowel = false;
  for (const c of word) {
    const v = isVowel(c);
    if (v && !prevVowel) m++;
    prevVowel = v;
  }
  return m;
}

export interface DocumentTokens {
  raw: string;
  tokens: string[];
  stems: string[];
  termFreq: Map<string, number>;
}

export function processDocument(text: string): DocumentTokens {
  const tokens = removeStopwords(tokenize(text));
  const stems = tokens.map(stem);
  const termFreq = new Map<string, number>();
  for (const s of stems) {
    termFreq.set(s, (termFreq.get(s) || 0) + 1);
  }
  return { raw: text, tokens, stems, termFreq };
}

export function computeIDF(documents: DocumentTokens[]): Map<string, number> {
  const docFreq = new Map<string, number>();
  const N = documents.length;
  for (const doc of documents) {
    for (const term of doc.termFreq.keys()) {
      docFreq.set(term, (docFreq.get(term) || 0) + 1);
    }
  }
  const idf = new Map<string, number>();
  for (const [term, df] of docFreq) {
    idf.set(term, Math.log((N + 1) / (df + 1)) + 1);
  }
  return idf;
}

export function computeTFIDF(
  doc: DocumentTokens,
  idf: Map<string, number>
): Map<string, number> {
  const total = doc.stems.length || 1;
  const tfidf = new Map<string, number>();
  for (const [term, freq] of doc.termFreq) {
    const tf = freq / total;
    const idfVal = idf.get(term) || 1;
    tfidf.set(term, tf * idfVal);
  }
  return tfidf;
}

export function cosineSimilarity(
  vecA: Map<string, number>,
  vecB: Map<string, number>
): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  const allTerms = new Set([...vecA.keys(), ...vecB.keys()]);
  for (const term of allTerms) {
    const a = vecA.get(term) || 0;
    const b = vecB.get(term) || 0;
    dot += a * b;
    magA += a * a;
    magB += b * b;
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export function extractSkills(text: string): string[] {
  const found = new Set<string>();
  const normalizedText = " " + text.toLowerCase().replace(/[^a-z0-9+#./\s-]/g, " ") + " ";

  for (const skill of SKILL_DATABASE) {
    const normalized = normalizeSkill(skill);
    const variants: string[] = [skill.toLowerCase()];
    if (skill.includes(" ")) {
      variants.push(skill.replace(/\s+/g, ""));
    }

    for (const v of variants) {
      const pattern = v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(^|[^a-z0-9])${pattern}([^a-z0-9]|$)`, "i");
      if (regex.test(normalizedText)) {
        found.add(skill);
        break;
      }
    }
  }

  // Also resolve aliases
  const tokens = tokenize(text);
  for (const token of tokens) {
    const resolved = resolveAlias(token);
    if (NORMALIZED_SKILLS.has(resolved)) {
      const original = SKILL_DATABASE.find(
        (s) => normalizeSkill(s) === resolved
      );
      if (original) found.add(original);
    }
  }

  return Array.from(found).sort();
}

export interface MatchResult {
  overallScore: number;
  tfidfScore: number;
  skillScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  jobSkills: string[];
  candidateSkills: string[];
}

export function computeMatch(
  jobText: string,
  resumeText: string,
  corpus: string[]
): MatchResult {
  const jobSkills = extractSkills(jobText);
  const candidateSkills = extractSkills(resumeText);

  const matchedSkills = jobSkills.filter((s) =>
    candidateSkills.some(
      (c) => normalizeSkill(c) === normalizeSkill(s)
    )
  );
  const missingSkills = jobSkills.filter(
    (s) => !candidateSkills.some((c) => normalizeSkill(c) === normalizeSkill(s))
  );

  const skillScore =
    jobSkills.length > 0 ? matchedSkills.length / jobSkills.length : 0;

  // TF-IDF + cosine similarity over corpus
  const allDocs = [jobText, ...corpus].map(processDocument);
  const idf = computeIDF(allDocs);
  const jobVec = computeTFIDF(allDocs[0], idf);

  const resumeIdx = allDocs.findIndex(
    (d, i) => i > 0 && d.raw === resumeText
  );
  const resumeDoc = processDocument(resumeText);
  const resumeVec = computeTFIDF(resumeDoc, idf);
  const tfidfScore = cosineSimilarity(jobVec, resumeVec);

  // Weighted combination
  const overallScore = Math.round(
    (skillScore * 0.55 + tfidfScore * 0.45) * 100
  );

  return {
    overallScore,
    tfidfScore: Math.round(tfidfScore * 100),
    skillScore: Math.round(skillScore * 100),
    matchedSkills,
    missingSkills,
    jobSkills,
    candidateSkills,
  };
}

export interface RankResult {
  fileName: string;
  candidateName: string;
  resumeText: string;
  match: MatchResult;
  rank: number;
}

export function rankCandidates(
  jobTitle: string,
  jobDescription: string,
  resumes: { fileName: string; text: string }[]
): RankResult[] {
  const fullJobText = jobTitle + " " + jobDescription;
  const corpus = resumes.map((r) => r.text);

  const results = resumes.map((r) => {
    const match = computeMatch(fullJobText, r.text, corpus);
    const candidateName = extractCandidateName(r.text) || r.fileName;
    return {
      fileName: r.fileName,
      candidateName,
      resumeText: r.text,
      match,
      rank: 0,
    };
  });

  results.sort((a, b) => b.match.overallScore - a.match.overallScore);
  results.forEach((r, i) => {
    r.rank = i + 1;
  });

  return results;
}

function extractCandidateName(text: string): string | null {
  const lines = text.split(/\n/).map((l) => l.trim()).filter(Boolean);
  // First non-empty line that looks like a name (2-4 words, no digits, not an email)
  for (const line of lines.slice(0, 10)) {
    if (line.includes("@")) continue;
    if (/\d/.test(line)) continue;
    const words = line.split(/\s+/);
    if (words.length >= 2 && words.length <= 4) {
      const capitalized = words.every(
        (w) => /^[A-Z][a-z]+$/.test(w) || /^[A-Z]+$/.test(w)
      );
      if (capitalized) {
        return line;
      }
    }
  }
  // fallback: first line
  if (lines.length > 0 && !lines[0].includes("@")) {
    return lines[0].substring(0, 50);
  }
  return null;
}
