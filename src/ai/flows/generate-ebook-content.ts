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
  prompt: `You are an expert ebook writer. Generate content for an ebook based on the following description:\n\nDescription: {{{description}}}`,
});

const generateEbookFlow = ai.defineFlow(
  {
    name: 'generateEbookFlow',
    inputSchema: GenerateEbookInputSchema,
    outputSchema: GenerateEbookOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
