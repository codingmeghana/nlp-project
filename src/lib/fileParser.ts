import * as pdfjsLib from "pdfjs-dist";
import mammoth from "mammoth";

// @ts-ignore - vite handles worker URL
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = workerUrl;

export async function extractTextFromFile(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  const arrayBuffer = await file.arrayBuffer();

  if (name.endsWith(".pdf")) {
    return extractFromPdf(arrayBuffer);
  } else if (name.endsWith(".docx")) {
    return extractFromDocx(arrayBuffer);
  } else if (name.endsWith(".doc")) {
    throw new Error("Legacy .doc files are not supported. Please convert to .docx.");
  } else if (
    name.endsWith(".txt") ||
    name.endsWith(".md") ||
    name.endsWith(".rtf")
  ) {
    return new TextDecoder().decode(arrayBuffer);
  } else {
    // Try as text
    try {
      return new TextDecoder().decode(arrayBuffer);
    } catch {
      throw new Error(`Unsupported file type: ${file.name}`);
    }
  }
}

async function extractFromPdf(arrayBuffer: ArrayBuffer): Promise<string> {
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let fullText = "";
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    const pageText = content.items
      .map((item: any) => item.str)
      .join(" ");
    fullText += pageText + "\n";
  }
  return fullText.trim();
}

async function extractFromDocx(arrayBuffer: ArrayBuffer): Promise<string> {
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value.trim();
}
