
import type { FC } from 'react';
import type { Lesson } from '@/types/lesson';
import LessonHeader from './LessonHeader';
import ArabicExplanation from './ArabicExplanation';
import LessonExamples from './LessonExamples';
import AdditionalNotes from './AdditionalNotes';
import CommonMistakes from './CommonMistakes';
import InteractiveExercisesSection from '@/components/exercise/InteractiveExercisesSection';

interface LessonDisplayProps {
  lesson: Lesson;
}

const LessonDisplay: FC<LessonDisplayProps> = ({ lesson }) => {
  return (
    <div className="space-y-8">
      <LessonHeader title={lesson.title} topic={lesson.topic} level={lesson.level} />
      <ArabicExplanation explanation={lesson.arabic_explanation} />
      <LessonExamples examples={lesson.examples} />
      <InteractiveExercisesSection exercises={lesson.interactive_exercises} lesson={lesson} />
      <AdditionalNotes notes={lesson.additional_notes} notesArabic={lesson.additional_notes_arabic} />
      <CommonMistakes mistakes={lesson.common_mistakes} mistakesArabic={lesson.common_mistakes_arabic} />
    </div>
  );
};

export default LessonDisplay;

