import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

export const MAX_PDF_BYTES = 10 * 1024 * 1024;
export const MAX_PDF_PAGES = 30;
export const MAX_EXTRACTED_CHARACTERS = 40_000;

export class PdfIntakeError extends Error {
  constructor(public readonly code: "file_too_large" | "not_pdf" | "too_many_pages" | "no_extractable_text" | "invalid_pdf") {
    super(code);
    this.name = "PdfIntakeError";
  }
}

/** Extracts text in the visitor's browser. It does not upload the PDF. */
export async function extractLocalPdf(file: File): Promise<{ text: string; pages: number }> {
  if (file.size > MAX_PDF_BYTES) throw new PdfIntakeError("file_too_large");
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (new TextDecoder().decode(bytes.subarray(0, 5)) !== "%PDF-") throw new PdfIntakeError("not_pdf");
  let document: import("pdfjs-dist").PDFDocumentProxy | undefined;
  try {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    document = await pdfjs.getDocument({ data: bytes }).promise;
    if (document.numPages > MAX_PDF_PAGES) throw new PdfIntakeError("too_many_pages");
    const pages: string[] = [];
    let characters = 0;
    for (let pageNumber = 1; pageNumber <= document.numPages && characters < MAX_EXTRACTED_CHARACTERS; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      const line = content.items.map((item) => ("str" in item ? item.str : "")).filter(Boolean).join(" ");
      if (line) { pages.push(line); characters += line.length; }
    }
    const text = pages.join("\n\n").slice(0, MAX_EXTRACTED_CHARACTERS).trim();
    if (!text) throw new PdfIntakeError("no_extractable_text");
    return { text, pages: document.numPages };
  } catch (error) {
    if (error instanceof PdfIntakeError) throw error;
    throw new PdfIntakeError("invalid_pdf");
  } finally {
    if (document) await document.destroy().catch(() => undefined);
  }
}
