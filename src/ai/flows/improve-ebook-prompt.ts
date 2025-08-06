'use server';

/**
 * @fileOverview Flow for improving ebook prompts using Gemini.
 *
 * - improveEbookPrompt - A function that enhances ebook generation prompts.
 * - ImproveEbookPromptInput - The input type for the improveEbookPrompt function.
 * - ImproveEbookPromptOutput - The return type for the improveEbookPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveEbookPromptInputSchema = z.object({
  ideaDescription: z.string().describe('The initial idea for the ebook.'),
  promptTemplate: z.string().describe('The refined prompt template to use with Gemini.'),
});
export type ImproveEbookPromptInput = z.infer<typeof ImproveEbookPromptInputSchema>;

const ImproveEbookPromptOutputSchema = z.object({
  ebookContent: z.string().describe('The generated ebook content based on the improved prompt.'),
});
export type ImproveEbookPromptOutput = z.infer<typeof ImproveEbookPromptOutputSchema>;

export async function improveEbookPrompt(input: ImproveEbookPromptInput): Promise<ImproveEbookPromptOutput> {
  return improveEbookPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveEbookPromptTemplate',
  input: {schema: ImproveEbookPromptInputSchema},
  output: {schema: ImproveEbookPromptOutputSchema},
  prompt: `You are an AI expert in generating ebooks based on user ideas.

  Given the following idea description and prompt template, generate the ebook content.

  Idea Description: {{{ideaDescription}}}
  Prompt Template: {{{promptTemplate}}}

  Ebook Content:`, // Ensure the prompt guides content generation
});

const improveEbookPromptFlow = ai.defineFlow(
  {
    name: 'improveEbookPromptFlow',
    inputSchema: ImproveEbookPromptInputSchema,
    outputSchema: ImproveEbookPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
