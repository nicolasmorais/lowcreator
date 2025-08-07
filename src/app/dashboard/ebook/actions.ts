
'use server';

import { generateEbook, GenerateEbookInput } from '@/ai/flows/generate-ebook-content';

export async function generateEbookAction(prevState: any, formData: FormData) {
  const input = {
    description: formData.get('description') as string,
  };

  try {
    const result = await generateEbook(input);
    return { success: true, data: result, error: null };
  } catch (error: any) {
    console.error("Ebook generation failed:", error);
    // Retorna a mensagem de erro detalhada para o componente de UI
    return { success: false, data: null, error: error.message || 'Falha ao gerar o ebook. Tente novamente.' };
  }
}
