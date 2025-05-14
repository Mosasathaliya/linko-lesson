import LessonDisplay from '@/components/lesson/LessonDisplay';
import type { Lesson } from '@/types/lesson';

// Hardcoded lesson data for lesson_id: "003"
const lessonData: Lesson = {
  lesson_id: "003",
  title: "Prepositions of Place",
  topic: "Grammar",
  level: "Beginner",
  arabic_explanation: `حروف الجر المكانية (Prepositions of Place) هي كلمات أساسية لوصف المواقع والعلاقات المكانية بين الأشياء والأشخاص. تُستخدم لتحديد أين يوجد شيء ما أو شخص ما. من المهم فهم الفروق الدقيقة بينها.

أمثلة شائعة لكيفية استخدامها:
- لوصف شيء على سطح: نستخدم *'on'* (على).
- لوصف شيء بداخل شيء آخر: نستخدم *'in'* (في).
- لوصف شيء أسفل شيء آخر: نستخدم *'under'* (تحت).
- لوصف شيء بالقرب من شيء آخر: نستخدم *'next to'* (بجانب) أو *'near'* (قرب).
- لوصف شيء عند نقطة محددة: نستخدم *'at'* (عند).
- لوصف شيء بين شيئين: نستخدم *'between'* (بين).

فهم هذه الحروف واستخدامها بشكل صحيح ضروري للتعبير عن المكان بدقة.`,
  examples: [
    { english: "The cat is *on* the table.", arabic: "القط *على* الطاولة." },
    { english: "The book is *under* the chair.", arabic: "الكتاب *تحت* الكرسي." },
    { english: "My keys are *in* the drawer.", arabic: "مفاتيحّي *في* الدرج." },
    { english: "The picture is *on* the wall.", arabic: "الصورة *على* الحائط." },
    { english: "He is waiting *at* the bus stop.", arabic: "هو ينتظر *عند* محطة الحافلات." },
    { english: "The shoes are *next to* the door.", arabic: "الأحذية *بجانب* الباب." },
    { english: "The park is *near* our house.", arabic: "الحديقة *قرب* منزلنا." },
    { english: "The pen is *between* the notebook and the laptop.", arabic: "القلم *بين* الدفتر والكمبيوتر المحمول." }
  ],
  interactive_exercises: [
    { 
      type: "multiple_choice", 
      question: "Where is the bird?", 
      choices: ["in the cage", "on the cage", "under the cage", "next to the cage"], 
      correct_answer: "in the cage" 
    },
    {
      type: "multiple_choice",
      question: "The flowers are ___ the vase.",
      choices: ["on", "in", "under", "next to"],
      correct_answer: "in"
    },
    {
      type: "multiple_choice",
      question: "The car is parked ___ the tree.",
      choices: ["in", "on", "under", "between"],
      correct_answer: "under"
    }
  ],
  additional_notes: "Keep in mind that a preposition like *at* or *next to* also works for location, but is slightly more specific. 'At' often denotes a specific point (e.g., *at* the corner) or a general area/building (e.g., *at* the school, *at* the park). 'Near' implies close proximity without direct contact, while 'next to' suggests being immediately beside something. Pay attention to context and practice with various sentences to grasp these nuances!",
  common_mistakes: "Students frequently interchange prepositions like 'in', 'on', and 'at'. Another common area of confusion is between 'under' and 'below', or 'over' and 'above'. While often similar, there can be subtle differences in usage. Check pronunciation carefully in spoken English to spot these differences, as subtle sound changes can alter meaning."
};

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-3xl py-8 px-4">
      <LessonDisplay lesson={lessonData} />
    </div>
  );
}
