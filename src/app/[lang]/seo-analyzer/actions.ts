'use server';
import { suggestBlogSeoImprovements } from '@/ai/flows/suggest-blog-seo-improvements';
import { z } from 'zod';

const schema = z.object({
    blogContent: z.string().min(1, { message: 'Blog content cannot be empty.' }),
});

export async function getSeoSuggestions(prevState: any, formData: FormData) {
  const validatedFields = schema.safeParse({
    blogContent: formData.get('blogContent'),
  });

  if (!validatedFields.success) {
    return {
      seoImprovements: null,
      error: validatedFields.error.errors.map((e) => e.message).join(', '),
    };
  }

  try {
    const result = await suggestBlogSeoImprovements({ blogContent: validatedFields.data.blogContent });
    if (!result.seoImprovements) {
        return { seoImprovements: null, error: 'AI did not return any suggestions. The content might be too short or unclear.' };
    }
    return { seoImprovements: result.seoImprovements, error: null };
  } catch (e) {
    console.error(e);
    return { seoImprovements: null, error: 'An unexpected error occurred while contacting the AI service. Please try again later.' };
  }
}
