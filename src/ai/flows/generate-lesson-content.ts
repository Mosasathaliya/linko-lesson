
'use server';
/**
 * @fileOverview Generates lesson content (Arabic explanation, English examples with Arabic translations and image prompts,
 * Arabic additional notes, Arabic common mistakes, and a main image prompt) for English grammar topics targeted at Arabic-speaking students.
 *
 * - generateLessonContent - A function that generates the lesson content.
 * - GenerateLessonContentInput - The input type for the generateLessonContent function.
 * - GenerateLessonContentOutput - The return type for the generateLessonContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLessonContentInputSchema = z.object({
  lessonTitle: z.string().describe('The title of the lesson (e.g., "Present Simple Tense").'),
  englishGrammarTopic: z.string().describe('The specific English grammar topic to be explained (e.g., "Forming questions with Present Simple").'),
  lessonLevel: z.enum(["Beginner", "Intermediate", "Advanced"]).describe('The proficiency level of the target student (Beginner, Intermediate, or Advanced).'),
});
export type GenerateLessonContentInput = z.infer<typeof GenerateLessonContentInputSchema>;

const GenerateLessonContentOutputSchema = z.object({
  arabicExplanation: z.string().describe('A clear and comprehensive explanation of the English grammar topic, written entirely in Arabic, suitable for the specified student level.'),
  examples: z.array(z.object({
    english: z.string().describe('An English example sentence demonstrating the grammar topic.'),
    arabic: z.string().describe('The Arabic translation of the English example sentence.'),
    imagePrompt: z.string().optional().describe('A concise prompt (3-7 words) for an image generation AI to create a visual for this example. Focus on key nouns and verbs.'),
  })).describe('3-5 clear English example sentences illustrating the grammar topic, each with its Arabic translation and an image prompt.'),
  additionalNotesInArabic: z.string().optional().describe('Helpful additional notes related to the grammar topic, written entirely in Arabic, suitable for the student level. This should be a paragraph or two.'),
  commonMistakesInArabic: z.string().optional().describe('Common mistakes Arabic-speaking students make related to this grammar topic, explained entirely in Arabic with examples if appropriate. This should be a paragraph or two.'),
  mainImagePrompt: z.string().optional().describe('A concise prompt (5-10 words) for an AI to generate a single, compelling visual that encapsulates the core concept of the grammar topic. This image should be culturally appropriate and educationally relevant.'),
});
export type GenerateLessonContentOutput = z.infer<typeof GenerateLessonContentOutputSchema>;


const lessonPrompt = ai.definePrompt({
  name: 'generateLessonContentPrompt',
  input: {schema: GenerateLessonContentInputSchema},
  output: {schema: GenerateLessonContentOutputSchema},
  prompt: `You are an expert English language professor creating educational content for Arabic-speaking students.
Your task is to generate the content for a lesson titled "{{lessonTitle}}" focusing on the English grammar topic: "{{englishGrammarTopic}}".
The target students are at the "{{lessonLevel}}" proficiency level.

Please provide the following:
1.  **Arabic Explanation (arabicExplanation)**: A clear, detailed, and comprehensive explanation of "{{englishGrammarTopic}}". This explanation MUST be entirely in Arabic. It should be easy for a {{lessonLevel}} Arabic-speaking student to understand. Cover the main rules, usage contexts, and any important nuances.
2.  **Examples (examples)**: Provide 3 to 5 distinct English example sentences that clearly illustrate the "{{englishGrammarTopic}}". For each English example, also provide its accurate Arabic translation. Crucially, for each example, also provide a concise 'imagePrompt' (3-7 words, e.g., 'cat on table', 'boy reading book') that an image generation AI can use to create a visual representation of the sentence. These prompts should be descriptive and focus on key elements, suitable for an image generation model. Ensure each object in the array has 'english', 'arabic', and 'imagePrompt' fields.
3.  **Additional Notes in Arabic (additionalNotesInArabic)**: Provide helpful additional notes or tips related to the "{{englishGrammarTopic}}". These notes MUST be entirely in Arabic and should be concise and easy for a {{lessonLevel}} student to understand.
4.  **Common Mistakes in Arabic (commonMistakesInArabic)**: Describe common mistakes that Arabic-speaking students often make when learning or using "{{englishGrammarTopic}}". This explanation MUST be entirely in Arabic. Include examples of mistakes and their corrections if possible.
5.  **Main Image Prompt (mainImagePrompt)**: A concise prompt (5-10 words) for an image generation AI to create a single, compelling visual that encapsulates the core concept of the "{{englishGrammarTopic}}". This image should be culturally appropriate and educationally relevant for Arabic-speaking students learning English. For example, for 'Present Simple Tense', a prompt could be 'student writing daily routine schedule' or 'visual timeline daily habits'. Ensure this prompt focuses on the essence of the grammar topic.

Structure your entire response according to the output schema.
Focus on accuracy and pedagogical effectiveness for an Arabic-speaking audience learning English.
Do not include any conversational text, introductions or conclusions outside of the requested schema fields.
The Arabic explanation, additional notes, and common mistakes should be suitable for direct inclusion in a lesson.
`,
});

const generateLessonContentFlow = ai.defineFlow(
  {
    name: 'generateLessonContentFlow',
    inputSchema: GenerateLessonContentInputSchema,
    outputSchema: GenerateLessonContentOutputSchema,
  },
  async (input) => {
    const {output} = await lessonPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate lesson content.');
    }
    
    if (!output.examples || output.examples.length === 0) {
        output.examples = [{english: "Example placeholder.", arabic: "مثال مؤقت.", imagePrompt: "placeholder image"}];
    } else {
      // Ensure all examples have an imagePrompt, even if AI forgets
      output.examples = output.examples.map(ex => ({
        ...ex,
        imagePrompt: ex.imagePrompt || `${ex.english.split(" ").slice(0,3).join(" ")} illustration` // Fallback prompt
      }));
    }
    // Ensure a fallback for mainImagePrompt if AI doesn't provide one
    if (!output.mainImagePrompt) {
      output.mainImagePrompt = `${input.englishGrammarTopic} concept illustration`;
    }
    return output;
  }
);

export async function generateLessonContent(input: GenerateLessonContentInput): Promise<GenerateLessonContentOutput> {
  return generateLessonContentFlow(input);
}
