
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
      }
    ],
    additional_notes: "Keep in mind that a preposition like *at* or *next to* also works for location, but is slightly more specific. 'At' often denotes a specific point (e.g., *at* the corner) or a general area/building (e.g., *at* the school, *at* the park). 'Near' implies close proximity without direct contact, while 'next to' suggests being immediately beside something. 'Above' often implies a separation, while 'on' implies contact. 'Between' is typically for two items, while 'among' is for three or more. Pay attention to context and practice with various sentences to grasp these nuances!",
    common_mistakes: "Students frequently interchange prepositions like 'in', 'on', and 'at'. Another common area of confusion is between 'under' and 'below', or 'over' and 'above'. While often similar, there can be subtle differences in usage. Also, be careful with 'between' (for two items) versus 'among' (for a group). Check pronunciation carefully in spoken English to spot these differences, as subtle sound changes can alter meaning."
  },
  {
    lesson_id: "present-simple-tense-beginner",
    title: "Present Simple Tense",
    topic: "Grammar",
    level: "Beginner",
    arabic_explanation: "Learn the basics of the Present Simple tense in English, used for habits, facts, and regular occurrences. AI will generate a detailed Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Which sentence is in Present Simple?",
        choices: ["She is reading.", "She reads every day.", "She read yesterday."],
        correct_answer: "She reads every day."
      },
      {
        type: "multiple_choice",
        question: "I ___ (to like) coffee.",
        choices: ["like", "likes", "am liking"],
        correct_answer: "like"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Present Simple Tense (affirmative, negative, and interrogative forms for I, you, we, they, he, she, it)"
    },
    additional_notes: "Remember the 's' for he/she/it in affirmative sentences!",
    common_mistakes: "Forgetting the 's' for third person singular. Using 'am/is/are' with the base verb (e.g., 'I am go')."
  },
  {
    lesson_id: "articles-a-an-the-intermediate",
    title: "Articles: A/An/The",
    topic: "Grammar",
    level: "Intermediate",
    arabic_explanation: "Understand when to use indefinite (a/an) and definite (the) articles in English. AI will provide a comprehensive Arabic explanation and illustrative examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "I saw ___ beautiful bird in the park. ___ bird was singing.",
        choices: ["a / The", "the / A", "an / The", "a / A"],
        correct_answer: "a / The"
      },
      {
        type: "multiple_choice",
        question: "She is ___ honest person.",
        choices: ["a", "an", "the", "no article"],
        correct_answer: "an"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "English Articles (a, an, the): Usage for specific and non-specific nouns, first and subsequent mentions, unique items, and general concepts."
    },
    additional_notes: "Pay attention to vowel sounds for 'a' vs 'an', not just the letter. 'The' is used for specific items known to both speaker and listener.",
    common_mistakes: "Using 'a/an' with plural or uncountable nouns. Omitting 'the' when it's required for specific nouns already mentioned or unique items."
  },
  {
    lesson_id: "modal-verbs-advanced",
    title: "Modal Verbs (Can, Could, May, Might, Must, Should)",
    topic: "Grammar",
    level: "Advanced",
    arabic_explanation: "Explore the nuances of modal verbs in English to express ability, permission, possibility, obligation, and advice. AI will generate an in-depth Arabic explanation and varied examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "You ___ study harder if you want to pass the exam.",
        choices: ["can", "must", "should", "may"],
        correct_answer: "should"
      },
      {
        type: "multiple_choice",
        question: "___ I borrow your pen, please?",
        choices: ["Must", "Should", "May", "Might"],
        correct_answer: "May"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Modal Verbs in English (can, could, may, might, must, should, will, would): Explaining their functions for ability, permission, possibility, speculation, obligation, advice, and future/conditional contexts."
    },
    additional_notes: "Modal verbs are followed by the base form of the main verb (e.g., 'can go', not 'can goes' or 'can to go'). 'Could' and 'might' often express more politeness or less certainty than 'can' and 'may'.",
    common_mistakes: "Using 'to' after a modal verb (e.g., 'must to study'). Using past tense forms of main verbs after modals (e.g., 'should went'). Confusing 'must' (strong obligation) with 'should' (advice)."
  },
  {
    lesson_id: "arabic-alphabet-beginner", // Keeping this one as is, maybe user wants to fill it manually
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
      }
    ],
    additional_notes: "Learning the alphabet is the first crucial step. Practice writing each letter and associating it with its sound.",
    common_mistakes: "Confusing similar-looking letters. Forgetting that Arabic is written from right to left."
  }
];
