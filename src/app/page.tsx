import LessonDisplay from '@/components/lesson/LessonDisplay';
import type { Lesson } from '@/types/lesson';

// Hardcoded lesson data for lesson_id: "003"
const lessonData: Lesson = {
  lesson_id: "003",
  title: "Prepositions of Place",
  topic: "Grammar",
  level: "Beginner",
  arabic_explanation: "حروف الجر المكانية تُشير إلى موقع شيء ما بالنسبة إلى شيء آخر. نستخدمها لتوضيح المكان الذي يوجد فيه شيء ما أو أي مكان يقف فيه الشخص أو يوجد به الشيء.",
  examples: [
    { english: "The cat is *on* the table.", arabic: "القط *على* الطاولة." },
    { english: "The book is *under* the chair.", arabic: "الكتاب *تحت* الكرسي." },
    { english: "My keys are *in* the drawer.", arabic: "مفاتيحّي *في* الدرج." }
  ],
  interactive_exercises: [
    { 
      type: "multiple_choice", 
      question: "Where is the bird?", 
      choices: ["in the cage", "on the cage", "under the cage", "next to the cage"], 
      correct_answer: "in the cage" 
    }
  ],
  additional_notes: "Keep in mind that a preposition like *at* or *next to* also works for location, but is slightly more specific. Pay attention to context!",
  common_mistakes: "Students frequently interchange prepositions like 'in', 'on', and 'at'. Check pronunciation carefully in spoken English to spot these differences, as subtle sound changes can alter meaning."
};

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-3xl py-8 px-4">
      <LessonDisplay lesson={lessonData} />
    </div>
  );
}
