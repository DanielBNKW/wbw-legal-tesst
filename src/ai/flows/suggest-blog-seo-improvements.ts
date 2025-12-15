// This file holds the Genkit flow for suggesting SEO improvements to a blog post.
// It takes the blog post content as input and returns SEO improvement suggestions.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBlogSeoImprovementsInputSchema = z.object({
  blogContent: z.string().describe('The content of the blog post.'),
});

export type SuggestBlogSeoImprovementsInput = z.infer<
  typeof SuggestBlogSeoImprovementsInputSchema
>;

const SuggestBlogSeoImprovementsOutputSchema = z.object({
  seoImprovements: z
    .string()
    .describe('Suggestions for improving the SEO of the blog post.'),
});

export type SuggestBlogSeoImprovementsOutput = z.infer<
  typeof SuggestBlogSeoImprovementsOutputSchema
>;

export async function suggestBlogSeoImprovements(
  input: SuggestBlogSeoImprovementsInput
): Promise<SuggestBlogSeoImprovementsOutput> {
  return suggestBlogSeoImprovementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBlogSeoImprovementsPrompt',
  input: {schema: SuggestBlogSeoImprovementsInputSchema},
  output: {schema: SuggestBlogSeoImprovementsOutputSchema},
  prompt: `You are an SEO expert. Given the following blog post content, suggest improvements to the SEO of the blog post based on current keyword trends. Make your suggestions actionable.

Blog Post Content:
{{blogContent}}`,
});

const suggestBlogSeoImprovementsFlow = ai.defineFlow(
  {
    name: 'suggestBlogSeoImprovementsFlow',
    inputSchema: SuggestBlogSeoImprovementsInputSchema,
    outputSchema: SuggestBlogSeoImprovementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
