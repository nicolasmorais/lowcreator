
'use server';

import { generateEbook, GenerateEbookInput } from '@/ai/flows/generate-ebook-content';

export async function generateEbookAction(input: GenerateEbookInput) {
  try {
    const result = await generateEbook(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Ebook generation failed:", error);
    return { success: false, error: 'Falha ao gerar o ebook. Tente novamente.' };
  }
}
