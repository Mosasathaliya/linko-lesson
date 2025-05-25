import type { Lesson } from '@/types/lesson';

export const lessons: Lesson[] = [
  {
    lesson_id: "prepositions-of-place-beginner",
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
- لوصف شيء فوق شيء آخر دون تلامس مباشر غالبًا: نستخدم *'above'* (فوق).
- لوصف شيء خلف شيء آخر: نستخدم *'behind'* (خلف).
- لوصف شيء أمام شيء آخر: نستخدم *'in front of'* (أمام).
- لوصف شيء ضمن مجموعة أو بين عدة أشياء: نستخدم *'among'* (بين - لثلاثة أشياء أو أكثر).
- لوصف شيء يحيط بشيء آخر: نستخدم *'around'* (حول).
- لوصف شيء في الجهة المقابلة لشيء آخر: نستخدم *'opposite'* (مقابل).
- لوصف شيء بعيد عن شيء آخر: نستخدم *'far from'* (بعيد عن).

فهم هذه الحروف واستخدامها بشكل صحيح ضروري للتعبير عن المكان بدقة. التدرب على جمل متنوعة يساعد على ترسيخ الفهم.`,
    examples: [
      { english: "The cat is *on* the table.", arabic: "القط *على* الطاولة." },
      { english: "The book is *under* the chair.", arabic: "الكتاب *تحت* الكرسي." },
      { english: "My keys are *in* the drawer.", arabic: "مفاتيحّي *في* الدرج." },
      { english: "The picture is *on* the wall.", arabic: "الصورة *على* الحائط." },
      { english: "He is waiting *at* the bus stop.", arabic: "هو ينتظر *عند* محطة الحافلات." },
      { english: "The shoes are *next to* the door.", arabic: "الأحذية *بجانب* الباب." },
      { english: "The park is *near* our house.", arabic: "الحديقة *قرب* منزلنا." },
      { english: "The pen is *between* the notebook and the laptop.", arabic: "القلم *بين* الدفتر والكمبيوتر المحمول." },
      { english: "The lamp is *above* the desk.", arabic: "المصباح *فوق* المكتب." },
      { english: "The garden is *behind* the house.", arabic: "الحديقة *خلف* المنزل." },
      { english: "The car is parked *in front of* the building.", arabic: "السيارة متوقفة *أمام* المبنى." },
      { english: "She found her keys *among* the books.", arabic: "وجدت مفاتيحها *بين* الكتب." },
      { english: "The children are playing *around* the tree.", arabic: "الأطفال يلعبون *حول* الشجرة." },
      { english: "The bank is *opposite* the supermarket.", arabic: "البنك *مقابل* السوبر ماركت." },
      { english: "The airport is *far from* the city center.", arabic: "المطار *بعيد عن* وسط المدينة." }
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
      },
      {
        type: "multiple_choice",
        question: "The sun is shining ___ the clouds.",
        choices: ["behind", "above", "between", "in front of"],
        correct_answer: "above"
      },
      {
        type: "multiple_choice",
        question: "The cat is hiding ___ the sofa.",
        choices: ["on", "above", "behind", "in"],
        correct_answer: "behind"
      }
    ],
    additional_notes: "Keep in mind that a preposition like *at* or *next to* also works for location, but is slightly more specific. 'At' often denotes a specific point (e.g., *at* the corner) or a general area/building (e.g., *at* the school, *at* the park). 'Near' implies close proximity without direct contact, while 'next to' suggests being immediately beside something. 'Above' often implies a separation, while 'on' implies contact. 'Between' is typically for two items, while 'among' is for three or more. Pay attention to context and practice with various sentences to grasp these nuances!",
    common_mistakes: "Students frequently interchange prepositions like 'in', 'on', and 'at'. Another common area of confusion is between 'under' and 'below', or 'over' and 'above'. While often similar, there can be subtle differences in usage. Also, be careful with 'between' (for two items) versus 'among' (for a group). Check pronunciation carefully in spoken English to spot these differences, as subtle sound changes can alter meaning."
  },
  {
    lesson_id: "arabic-alphabet-beginner",
    title: "Introduction to the Arabic Alphabet",
    topic: "Alphabet",
    level: "Beginner",
    arabic_explanation: `الأبجدية العربية هي أساس القراءة والكتابة باللغة العربية. تتكون من 28 حرفًا أساسيًا، وتُكتب من اليمين إلى اليسار. بعض الحروف يتغير شكلها قليلاً حسب موقعها في الكلمة (بداية، وسط، نهاية، أو منفصل).

مثال بسيط:
حرف الألف (ا) - يُنطق مثل 'a' في 'car'.
حرف الباء (ب) - يُنطق مثل 'b' في 'book'.
حرف التاء (ت) - يُنطق مثل 't' في 'table'.

سنتعرف على كل حرف بالتفصيل في الدروس القادمة.`,
    examples: [
      { english: "Letter Alif (ا)", arabic: "صوت 'aa' كما في كلمة 'father'" },
      { english: "Letter Baa (ب)", arabic: "صوت 'b' كما في كلمة 'ball'" },
      { english: "Letter Taa (ت)", arabic: "صوت 't' كما في كلمة 'tea'" }
    ],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Which direction is Arabic written in?",
        choices: ["Left to Right", "Right to Left", "Top to Bottom", "Bottom to Top"],
        correct_answer: "Right to Left"
      },
      {
        type: "multiple_choice",
        question: "How many primary letters are in the Arabic alphabet?",
        choices: ["26", "28", "30", "24"],
        correct_answer: "28"
      }
    ],
    additional_notes: "Learning the alphabet is the first crucial step. Practice writing each letter and associating it with its sound. Many resources online can help with pronunciation.",
    common_mistakes: "Confusing similar-looking letters (e.g., ب, ت, ث or ج, ح, خ). Not paying attention to the dots which differentiate letters. Forgetting that Arabic is written from right to left."
  },
  {
    lesson_id: "simple-sentences-intermediate",
    title: "Forming Simple Sentences",
    topic: "Grammar",
    level: "Intermediate",
    arabic_explanation: `تكوين الجمل البسيطة في العربية يعتمد على فهم نوعي الجملة: الاسمية والفعلية.
الجملة الاسمية: تبدأ باسم (المبتدأ) ويأتي بعده خبر يصفه. مثال: *الكتابُ مفيدٌ* (The book is useful).
الجملة الفعلية: تبدأ بفعل، ثم فاعل، ثم مفعول به (إن وجد). مثال: *قرأَ الطالبُ الكتابَ* (The student read the book).

سنتعمق في بنية كل نوع وتطبيقاته.`,
    examples: [
      { english: "The boy is tall.", arabic: "الولدُ طويلٌ." },
      { english: "The girl wrote a letter.", arabic: "كتبتِ البنتُ رسالةً." },
      { english: "The teacher is in the classroom.", arabic: "المعلمُ في الفصلِ." }
    ],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Which type of sentence typically starts with a noun in Arabic?",
        choices: ["Verbal Sentence (جملة فعلية)", "Nominal Sentence (جملة اسمية)", "Interrogative Sentence (جملة استفهامية)"],
        correct_answer: "Nominal Sentence (جملة اسمية)"
      }
    ],
    additional_notes: "Pay close attention to agreement in gender and number between subject and predicate in nominal sentences, and between verb and subject in verbal sentences.",
    common_mistakes: "Incorrect word order. Errors in subject-verb agreement. Confusing nominal and verbal sentence structures."
  },
  {
    lesson_id: "idaafa-construction-advanced",
    title: "Understanding Idaafa (Genitive Construction)",
    topic: "Grammar",
    level: "Advanced",
    arabic_explanation: `الإضافة (Idaafa) هي بناء نحوي أساسي في العربية يُستخدم للتعبير عن الملكية أو التخصيص، مشابه للمضاف إليه في الإنجليزية (e.g., 'the student's book' or 'the door of the house').
تتكون الإضافة من جزأين على الأقل: المضاف (الشيء المملوك أو الموصوف) والمضاف إليه (المالك أو المخصص).
المضاف: لا يأخذ أبدًا أداة التعريف (ال) ولا تنوين.
المضاف إليه: يكون دائمًا مجرورًا (genitive case). إذا كان المضاف إليه معرفة، غالبًا ما يسبق بـ (ال).

مثال: *كتابُ الطالبِ* (The student's book). هنا *كتابُ* هو المضاف، و*الطالبِ* هو المضاف إليه.`,
    examples: [
      { english: "The door of the house", arabic: "بابُ البيتِ" },
      { english: "The teacher's car", arabic: "سيارةُ المعلمِ" },
      { english: "The university's library", arabic: "مكتبةُ الجامعةِ" }
    ],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "In the phrase 'قلمُ الولدِ' (The boy's pen), which word is the 'مضاف' (possessed)?",
        choices: ["قلمُ", "الولدِ", "Both"],
        correct_answer: "قلمُ"
      }
    ],
    additional_notes: "Idaafa constructions can be chained (e.g., 'the key to the door of the house'). The first term (مضاف) is never definite with 'ال' and never has tanween. The last term (مضاف إليه) takes the genitive case ending. Intermediate terms are مضاف to the next and مضاف إليه to the previous.",
    common_mistakes: "Incorrectly adding 'ال' to the مضاف. Forgetting the genitive case for the مضاف إليه. Errors in chained Idaafa structures."
  }
];
