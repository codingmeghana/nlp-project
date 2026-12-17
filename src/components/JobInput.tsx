import { useState, useCallback, useRef } from "react";
import { Briefcase, FileText, Upload, X, FileCheck, Loader2, AlertCircle } from "lucide-react";
import type { ResumeData } from "@/lib/types";
import { extractTextFromFile } from "@/lib/fileParser";

interface Props {
  onAnalyze: (jobTitle: string, jobDescription: string, resumes: ResumeData[]) => void;
}

export default function JobInput({ onAnalyze }: Props) {
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resumes, setResumes] = useState<ResumeData[]>([]);
  const [uploadingCount, setUploadingCount] = useState(0);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(async (fileList: FileList) => {
    setError("");
    const validFiles = Array.from(fileList).filter((f) => {
      const name = f.name.toLowerCase();
      return name.endsWith(".pdf") || name.endsWith(".docx") || name.endsWith(".txt") || name.endsWith(".md") || name.endsWith(".rtf");
    });

    if (validFiles.length === 0) {
      setError("Please upload PDF, DOCX, or TXT files only.");
      return;
    }

    setUploadingCount(validFiles.length);
    for (const file of validFiles) {
      try {
        const text = await extractTextFromFile(file);
        if (text.trim().length < 20) {
          setError(`Could not extract enough text from ${file.name}.`);
        } else {
          setResumes((prev) => [
            ...prev,
            { fileName: file.name, text, fileSize: file.size },
          ]);
        }
      } catch (e: any) {
        setError(e?.message || `Failed to parse ${file.name}`);
      }
    }
    setUploadingCount(0);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles]
  );

  const removeResume = (index: number) => {
    setResumes((prev) => prev.filter((_, i) => i !== index));
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  };

  const canAnalyze = jobTitle.trim().length > 0 && jobDescription.trim().length > 20 && resumes.length >= 1;

  const handleSubmit = () => {
    if (!canAnalyze) return;
    onAnalyze(jobTitle.trim(), jobDescription.trim(), resumes);
  };

  return (
    <section id="analyzer" className="relative bg-slate-950 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Resume Analysis Dashboard
          </h2>
          <p className="mx-auto max-w-2xl text-slate-400">
            Enter the job details and upload candidate resumes to begin NLP-powered screening.
          </p>
        </div>

        <div className="space-y-6">
          {/* Job Details Card */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/50 p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 ring-1 ring-teal-500/30">
                <Briefcase className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Job Details</h3>
                <p className="text-xs text-slate-400">Define the role you're hiring for</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Job Title
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Senior Machine Learning Engineer"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Job Description
                </label>
                <textarea
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job description including required skills, responsibilities, and qualifications..."
                  rows={6}
                  className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm leading-relaxed text-white placeholder-slate-500 outline-none transition-all focus:border-teal-500/50 focus:ring-2 focus:ring-teal-500/20"
                />
                <div className="mt-1.5 flex justify-between text-xs text-slate-500">
                  <span>Minimum 20 characters required</span>
                  <span>{jobDescription.length} characters</span>
                </div>
              </div>
            </div>
          </div>

          {/* Resume Upload Card */}
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/50 p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 ring-1 ring-teal-500/30">
                <FileText className="h-5 w-5 text-teal-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Candidate Resumes</h3>
                <p className="text-xs text-slate-400">Upload PDF, DOCX, or TXT files</p>
              </div>
            </div>

            {/* Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              className={`group relative cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
                isDragging
                  ? "border-teal-400 bg-teal-500/10 scale-[1.01]"
                  : "border-white/15 bg-slate-950/40 hover:border-teal-500/40 hover:bg-slate-950/60"
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                multiple
                accept=".pdf,.docx,.txt,.md,.rtf"
                onChange={(e) => e.target.files && handleFiles(e.target.files)}
                className="hidden"
              />

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500/20 to-emerald-600/20 ring-1 ring-teal-500/30 transition-transform group-hover:scale-110">
                {uploadingCount > 0 ? (
                  <Loader2 className="h-6 w-6 animate-spin text-teal-400" />
                ) : (
                  <Upload className="h-6 w-6 text-teal-400" />
                )}
              </div>
              <p className="text-sm font-semibold text-white">
                {uploadingCount > 0
                  ? `Extracting text from ${uploadingCount} file${uploadingCount > 1 ? "s" : ""}...`
                  : "Drag & drop resumes here"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                or click to browse • PDF, DOCX, TXT supported
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <p className="text-xs text-rose-300">{error}</p>
              </div>
            )}

            {/* Uploaded Files List */}
            {resumes.length > 0 && (
              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {resumes.length} resume{resumes.length > 1 ? "s" : ""} uploaded
                  </span>
                  <button
                    onClick={() => setResumes([])}
                    className="text-xs font-medium text-slate-500 transition-colors hover:text-rose-400"
                  >
                    Clear all
                  </button>
                </div>
                <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
                  {resumes.map((r, i) => (
                    <div
                      key={i}
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/50 px-4 py-2.5 transition-all hover:border-teal-500/20"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-500/10">
                        <FileCheck className="h-4 w-4 text-teal-400" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">{r.fileName}</p>
                        <p className="text-xs text-slate-500">
                          {formatSize(r.fileSize)} • {r.text.length.toLocaleString()} chars extracted
                        </p>
                      </div>
                      <button
                        onClick={() => removeResume(i)}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-all hover:bg-rose-500/10 hover:text-rose-400"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Analyze Button */}
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={handleSubmit}
              disabled={!canAnalyze}
              className={`w-full rounded-xl px-8 py-4 text-sm font-bold transition-all sm:w-auto sm:px-12 ${
                canAnalyze
                  ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/40"
                  : "cursor-not-allowed bg-slate-800 text-slate-500"
              }`}
            >
              {canAnalyze
                ? `Analyze ${resumes.length} Resume${resumes.length > 1 ? "s" : ""} with NLP`
                : "Complete the form to analyze"}
            </button>
            {!canAnalyze && resumes.length === 0 && (
              <p className="text-xs text-slate-500">Upload at least one resume to begin</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
