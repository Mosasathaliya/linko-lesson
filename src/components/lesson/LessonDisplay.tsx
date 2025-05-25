
import type { FC } from 'react';
import type { Lesson } from '@/types/lesson';
import LessonHeader from './LessonHeader';
import ArabicExplanation from './ArabicExplanation';
import LessonExamples from './LessonExamples';
import AdditionalNotes from './AdditionalNotes';
import CommonMistakes from './CommonMistakes';
import InteractiveExercisesSection from '@/components/exercise/InteractiveExercisesSection';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

// Helper function (can be moved to utils if used elsewhere)
const getKeywordsForHint = (text: string | undefined): string => {
  if (!text) return "image";
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/gi, '').split(/\s+/);
  const commonWords = new Set(['the', 'a', 'is', 'an', 'on', 'in', 'at', 'to', 'and', 'of', 'it', 'for', 'illustration', 'concept']);
  const keywords = words.filter(word => !commonWords.has(word) && word.length > 2);
  return keywords.slice(0, 2).join(' ') || "image";
};

const LessonDisplay: FC<LessonDisplayProps> = ({ lesson }) => {
  return (
    <div className="space-y-8">
      <LessonHeader title={lesson.title} topic={lesson.topic} level={lesson.level} />

      {(lesson.main_image_url || lesson.main_image_prompt_for_ai) && (
        <Card className="my-6 shadow-lg overflow-hidden">
          <CardContent className="p-0 relative aspect-[16/9]"> {/* Aspect ratio for consistency */}
            {lesson.main_image_url ? (
              <Image
                src={lesson.main_image_url}
                alt={`Illustration for ${lesson.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={getKeywordsForHint(lesson.main_image_prompt_for_ai || lesson.title)}
              />
            ) : lesson.main_image_prompt_for_ai ? (
              <Image
                src={`https://placehold.co/700x394.png`} // Placeholder matching 16:9 aspect ratio
                alt={`Placeholder for ${lesson.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={getKeywordsForHint(lesson.main_image_prompt_for_ai)}
              />
            ) : null}
          </CardContent>
          {lesson.main_image_prompt_for_ai && !lesson.main_image_url && (
            <p className="text-xs text-muted-foreground p-2 text-center bg-card">
              Main illustration for: "{lesson.main_image_prompt_for_ai}"
            </p>
          )}
        </Card>
      )}

      <ArabicExplanation explanation={lesson.arabic_explanation} />
      <LessonExamples examples={lesson.examples} />
      <InteractiveExercisesSection exercises={lesson.interactive_exercises} lesson={lesson} />
      <AdditionalNotes notes={lesson.additional_notes} notesArabic={lesson.additional_notes_arabic} />
      <CommonMistakes mistakes={lesson.common_mistakes} mistakesArabic={lesson.common_mistakes_arabic} />
    </div>
  );
};

export default LessonDisplay;
