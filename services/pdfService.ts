
// This assertion is necessary because we are loading pdf.js from a CDN.
// In a real project with a package manager, you'd import it directly.
declare const pdfjsLib: any;

/**
 * Extracts text content from a given PDF file.
 * @param file The PDF file to process.
 * @returns A promise that resolves with the extracted text as a single string.
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  // Set the worker source for pdf.js. This is crucial for performance.
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.3.136/pdf.worker.min.mjs`;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
  
  let allText = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item: any) => item.str).join(' ');
    allText += pageText + '\n\n';
  }

  return allText;
}
