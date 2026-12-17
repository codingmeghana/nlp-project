export interface ResumeData {
  fileName: string;
  text: string;
  fileSize: number;
}

export interface RankedCandidate {
  fileName: string;
  candidateName: string;
  resumeText: string;
  match: {
    overallScore: number;
    tfidfScore: number;
    skillScore: number;
    matchedSkills: string[];
    missingSkills: string[];
    jobSkills: string[];
    candidateSkills: string[];
  };
  rank: number;
}

export type AppPhase = "input" | "processing" | "results";
