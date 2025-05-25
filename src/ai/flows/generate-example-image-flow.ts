
'use server';
/**
 * @fileOverview Generates an image for a given text prompt using an AI model.
 *
 * - generateExampleImage - A function that generates an image.
 * - GenerateExampleImageInput - The input type for the generateExampleImage function.
 * - GenerateExampleImageOutput - The return type for the generateExampleImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateExampleImageInputSchema = z.object({
  imagePrompt: z.string().describe('A short text prompt describing the image to be generated (e.g., "cat sitting on a mat").'),
});
export type GenerateExampleImageInput = z.infer<typeof GenerateExampleImageInputSchema>;

const GenerateExampleImageOutputSchema = z.object({
  imageDataUri: z.string().describe("The generated image as a data URI. Expected format: 'data:image/png;base64,<encoded_data>'."),
});
export type GenerateExampleImageOutput = z.infer<typeof GenerateExampleImageOutputSchema>;

export async function generateExampleImage(input: GenerateExampleImageInput): Promise<GenerateExampleImageOutput> {
  return generateExampleImageFlow(input);
}

const generateExampleImageFlow = ai.defineFlow(
  {
    name: 'generateExampleImageFlow',
    inputSchema: GenerateExampleImageInputSchema,
    outputSchema: GenerateExampleImageOutputSchema,
  },
  async ({imagePrompt}) => {
    try {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.0-flash-exp', // Crucial: Use this model for image generation
        prompt: `Generate a simple, clear, and culturally appropriate educational image illustrating: "${imagePrompt}". The style should be flat, iconic, or a simple colorful illustration suitable for language learning examples. Avoid text in the image. Keep the subject matter neutral and positive.`,
        config: {
          responseModalities: ['TEXT', 'IMAGE'], // MUST provide both
          // Optional: Adjust safety settings if needed, though defaults are usually good for educational content
          // safetySettings: [
          //   { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_LOW_AND_ABOVE' },
          //   { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_MEDIUM_AND_ABOVE' },
          // ],
        },
      });

      if (!media?.url) {
        throw new Error('Image generation did not return a media URL.');
      }
      return {imageDataUri: media.url};

    } catch (error) {
      console.error(`Error generating image for prompt "${imagePrompt}":`, error);
      // Fallback or re-throw, for now, let's re-throw so the caller knows.
      // Alternatively, return a default placeholder data URI or specific error structure.
      throw new Error(`Failed to generate image: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
);
