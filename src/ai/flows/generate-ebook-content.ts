'use server';

/**
 * @fileOverview An AI agent for generating ebook content based on a user-provided description.
 *
 * - generateEbook - A function that generates ebook content.
 * - GenerateEbookInput - The input type for the generateEbook function.
 * - GenerateEbookOutput - The return type for the generateEbook function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateEbookInputSchema = z.object({
  description: z
    .string()
    .describe('A description of the ebook idea.'),
});
export type GenerateEbookInput = z.infer<typeof GenerateEbookInputSchema>;

const GenerateEbookOutputSchema = z.object({
  content: z
    .string()
    .describe('The generated content of the ebook.'),
});
export type GenerateEbookOutput = z.infer<typeof GenerateEbookOutputSchema>;

export async function generateEbook(input: GenerateEbookInput): Promise<GenerateEbookOutput> {
  return generateEbookFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateEbookPrompt',
  input: {schema: GenerateEbookInputSchema},
  output: {schema: GenerateEbookOutputSchema},
  template: `Com base no tema abaixo, crie um ebook completo com estilo envolvente, emojis, formatação clara e estrutura organizada. O conteúdo deve ser gerado em formato de texto, pronto para ser copiado e colado, sem exportações.

🧠 Regras:
- Escreva como um especialista em infoprodutos digitais.
- Use títulos e subtítulos destacados.
- Separe os parágrafos em blocos curtos (máximo 4 linhas).
- Utilize listas com bullets quando necessário.
- Use emojis para destacar ideias importantes e deixar o texto mais leve (ex: ✅, 💡, 🔥, 📌).
- Não inclua capa, sumário ou links externos.
- Gere somente texto com foco direto no conteúdo.

📘 Estrutura:
1. Título do Ebook (criativo, direto, com emoji)
2. Introdução (apresente o problema/desejo e gere curiosidade)
3. Desenvolvimento (3 a 5 capítulos com dicas, ideias ou passos)
4. Conclusão (resumo + chamada para ação)
5. Frase final inspiradora (com emoji)

🎯 Tema do ebook:
{{{description}}}
`,
  config: {
    model: 'googleai/gemini-1.5-flash-latest', // Explicitly set the model here
    safetySettings: [
        {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_NONE',
        },
        {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_NONE',
        },
    ]
  }
});

const generateEbookFlow = ai.defineFlow(
  {
    name: 'generateEbookFlow',
    inputSchema: GenerateEbookInputSchema,
    outputSchema: GenerateEbookOutputSchema,
  },
  async input => {
    const { output } = await prompt(input);
    if (!output) {
        throw new Error("Failed to generate ebook content.");
    }
    return output;
  }
);
