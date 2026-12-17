import { useState, useCallback } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import JobInput from "@/components/JobInput";
import Processing from "@/components/Processing";
import Results from "@/components/Results";
import Workflow from "@/components/Workflow";
import Footer from "@/components/Footer";
import { rankCandidates } from "@/lib/nlp";
import type { AppPhase, RankedCandidate, ResumeData } from "@/lib/types";

function App() {
  const [phase, setPhase] = useState<AppPhase>("input");
  const [processStage, setProcessStage] = useState(0);
  const [candidates, setCandidates] = useState<RankedCandidate[]>([]);
  const [jobTitle, setJobTitle] = useState("");

  const handleAnalyze = useCallback(
    async (title: string, description: string, resumes: ResumeData[]) => {
      setJobTitle(title);
      setPhase("processing");
      setProcessStage(0);

      // Animate through NLP pipeline stages for visual feedback
      const stages = [0, 1, 2, 3, 4, 5];
      for (const stage of stages) {
        setProcessStage(stage);
        await new Promise((r) => setTimeout(r, 600));
      }

      // Actual NLP computation
      const results = rankCandidates(
        title,
        description,
        resumes.map((r) => ({ fileName: r.fileName, text: r.text }))
      );

      setCandidates(results as RankedCandidate[]);
      setProcessStage(6);
      await new Promise((r) => setTimeout(r, 400));
      setPhase("results");
    },
    []
  );

  const handleReset = useCallback(() => {
    setCandidates([]);
    setJobTitle("");
    setPhase("input");
    setProcessStage(0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white antialiased">
      <Header />

      {phase === "input" && (
        <main>
          <Hero />
          <JobInput onAnalyze={handleAnalyze} />
          <Workflow />
          <Footer />
        </main>
      )}

      {phase === "processing" && (
        <main className="pt-16">
          <Processing currentStage={processStage} />
        </main>
      )}

      {phase === "results" && (
        <main className="pt-16">
          <Results candidates={candidates} jobTitle={jobTitle} onReset={handleReset} />
          <Footer />
        </main>
      )}
    </div>
  );
}

export default App;
