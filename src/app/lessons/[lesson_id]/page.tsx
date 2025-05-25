
import type { Metadata } from 'next';
import { lessons } from '@/data/lessons';
import LessonDisplay from '@/components/lesson/LessonDisplay';
import type { Lesson } from '@/types/lesson';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { generateLessonContent } from '@/ai/flows/generate-lesson-content'; // Import the new flow

interface LessonPageProps {
  params: {
    lesson_id: string;
  };
}

export async function generateStaticParams() {
  // Only pre-render lessons that do not require AI generation for their main content
  // AI-generated lessons will be rendered dynamically on request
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

export default async function LessonPage({ params }: LessonPageProps) {
  let lesson = lessons.find((l) => l.lesson_id === params.lesson_id);

  if (!lesson) {
    return (
      <div className="container mx-auto max-w-3xl py-8 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Lesson Not Found</h1>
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

  if (lesson.meta?.aiGeneratedContentRequired && lesson.meta.englishGrammarTopic) {
    try {
      const aiContent = await generateLessonContent({
        lessonTitle: lesson.title,
        englishGrammarTopic: lesson.meta.englishGrammarTopic,
        lessonLevel: lesson.level,
      });
      // Create a new lesson object to avoid mutating the original lessons array from cache
      lesson = {
        ...lesson,
        arabic_explanation: aiContent.arabicExplanation,
        examples: aiContent.examples,
      };
    } catch (error) {
      console.error("Failed to generate AI content for lesson:", lesson.lesson_id, error);
      // Fallback or error display strategy:
      // For now, we'll show the placeholder text if AI fails.
      // A more robust app might show an error message to the user.
      lesson = {
        ...lesson,
        arabic_explanation: `Sorry, we couldn't load the detailed explanation for this lesson at the moment. The topic is: ${lesson.meta.englishGrammarTopic}. Please try again later. (عذرًا، لم نتمكن من تحميل الشرح التفصيلي لهذا الدرس في الوقت الحالي. الموضوع هو: ${lesson.meta.englishGrammarTopic}. يرجى المحاولة مرة أخرى لاحقًا.)`,
        examples: [{ english: "Error loading examples.", arabic: "خطأ في تحميل الأمثلة." }],
      };
    }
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
      <LessonDisplay lesson={lesson as Lesson} />
    </div>
  );
}
