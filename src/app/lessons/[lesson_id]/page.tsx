
import type { Metadata } from 'next';
import { lessons } from '@/data/lessons';
import LessonDisplay from '@/components/lesson/LessonDisplay';
import type { Lesson } from '@/types/lesson';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { generateLessonContent } from '@/ai/flows/generate-lesson-content';
import { generateExampleImage } from '@/ai/flows/generate-example-image-flow';

interface LessonPageProps {
  params: {
    lesson_id: string;
  };
}

export const dynamicParams = true;

export async function generateStaticParams() {
  return lessons
    .filter(lesson => !lesson.meta?.aiGeneratedContentRequired)
    .map((lesson) => ({
      lesson_id: lesson.lesson_id,
    }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const lesson = lessons.find((l) => l.lesson_id === params.lesson_id);
  if (!lesson) {
    return {
      title: 'Lesson Not Found',
    };
  }
  return {
    title: `${lesson.title} | Lingo Lessons`,
    description: `Learn about ${lesson.topic}: ${lesson.title}. Level: ${lesson.level}.`,
  };
}

async function getLessonData(lessonId: string): Promise<Lesson | null> {
  const baseLessonData = lessons.find((l) => l.lesson_id === lessonId);
  if (!baseLessonData) return null;

  let lesson: Lesson = JSON.parse(JSON.stringify(baseLessonData));

  if (lesson.meta?.aiGeneratedContentRequired && lesson.meta.englishGrammarTopic) {
    try {
      const aiContent = await generateLessonContent({
        lessonTitle: lesson.title,
        englishGrammarTopic: lesson.meta.englishGrammarTopic,
        lessonLevel: lesson.level,
      });
      
      lesson.arabic_explanation = aiContent.arabicExplanation;
      lesson.examples = aiContent.examples.map(ex => ({
        english: ex.english,
        arabic: ex.arabic,
        imagePrompt: ex.imagePrompt,
        imageUrl: undefined 
      }));
      lesson.additional_notes_arabic = aiContent.additionalNotesInArabic;
      lesson.common_mistakes_arabic = aiContent.commonMistakesInArabic;
      lesson.main_image_prompt_for_ai = aiContent.mainImagePrompt;

      // Generate the main lesson image if a prompt is available
      if (lesson.main_image_prompt_for_ai) {
        try {
          const imageOutput = await generateExampleImage({ imagePrompt: lesson.main_image_prompt_for_ai });
          lesson.main_image_url = imageOutput.imageDataUri;
        } catch (imgError) {
          console.error(`Failed to generate main image for lesson "${lesson.title}" (prompt: "${lesson.main_image_prompt_for_ai}"):`, imgError);
          lesson.main_image_url = undefined; // Ensure it's undefined on error
        }
      }

    } catch (error) {
      console.error("Failed to generate AI content for lesson:", lesson.lesson_id, error);
      const topic = lesson.meta.englishGrammarTopic || "this topic";
      lesson.arabic_explanation = `عذرًا، لم نتمكن من تحميل الشرح التفصيلي لهذا الدرس (${topic}) في الوقت الحالي. يرجى المحاولة مرة أخرى لاحقًا.`;
      lesson.examples = [{ english: "Error loading examples.", arabic: "خطأ في تحميل الأمثلة.", imagePrompt: "error loading", imageUrl: undefined }];
      lesson.additional_notes_arabic = "عذرا، لم نتمكن من تحميل الملاحظات الإضافية باللغة العربية حاليا.";
      lesson.common_mistakes_arabic = "عذرا، لم نتمكن من تحميل الأخطاء الشائعة باللغة العربية حاليا.";
      lesson.main_image_prompt_for_ai = `Error loading image prompt for ${topic}`;
      lesson.main_image_url = undefined;
    }
  }
  return lesson;
}


export default async function LessonPage({ params }: LessonPageProps) {
  const lesson = await getLessonData(params.lesson_id);

  if (!lesson) {
    return (
      <div className="container mx-auto max-w-3xl py-8 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4 text-destructive">Lesson Not Found</h1>
        <p className="text-muted-foreground mb-6">Sorry, we couldn't find the lesson you were looking for.</p>
        <Button asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Lessons
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl py-8 px-4">
      <div className="mb-6">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            All Lessons
          </Link>
        </Button>
      </div>
      <LessonDisplay lesson={lesson} />
    </div>
  );
}
