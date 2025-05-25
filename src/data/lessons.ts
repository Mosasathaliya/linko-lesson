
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
    lesson_id: "nouns-types-forms-beginner",
    title: "Nouns: Types and Forms",
    topic: "Grammar",
    level: "Beginner",
    arabic_explanation: "Discover different types of nouns in English and how they change form. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Which of these is a proper noun?",
        choices: ["city", "London", "book", "happiness"],
        correct_answer: "London"
      },
      {
        type: "multiple_choice",
        question: "What is the plural of 'child'?",
        choices: ["childs", "childes", "children", "childer"],
        correct_answer: "children"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "English Nouns: Introduction to common and proper nouns, singular and plural forms (regular and common irregulars), and basic countable/uncountable nouns."
    },
    additional_notes: "Proper nouns always start with a capital letter. Pay attention to irregular plural forms.",
    common_mistakes: "Incorrectly forming plurals of irregular nouns. Not capitalizing proper nouns."
  },
  {
    lesson_id: "subject-object-pronouns-beginner",
    title: "Subject & Object Pronouns",
    topic: "Grammar",
    level: "Beginner",
    arabic_explanation: "Learn how to use subject and object pronouns correctly in English sentences. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "She gave the book to ___.",
        choices: ["I", "me", "my", "mine"],
        correct_answer: "me"
      },
      {
        type: "multiple_choice",
        question: "___ went to the park.",
        choices: ["Him", "He", "His", "Them"],
        correct_answer: "He"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Subject Pronouns (I, you, he, she, it, we, they) and Object Pronouns (me, you, him, her, it, us, them) in English sentences: their forms and functions."
    },
    additional_notes: "Subject pronouns usually come before the verb. Object pronouns usually come after the verb or a preposition.",
    common_mistakes: "Using a subject pronoun where an object pronoun is needed (e.g., 'She gave it to I') and vice-versa."
  },
  {
    lesson_id: "verbs-to-be-action-beginner",
    title: "Verbs: 'To Be' & Action Verbs",
    topic: "Grammar",
    level: "Beginner",
    arabic_explanation: "Understand the verb 'to be' and common action verbs in English. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "They ___ happy.",
        choices: ["is", "am", "are", "be"],
        correct_answer: "are"
      },
      {
        type: "multiple_choice",
        question: "I ___ English every day.",
        choices: ["study", "studies", "am study", "studying"],
        correct_answer: "study"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "The verb 'to be' (am, is, are) in present simple and common action verbs in English (e.g., eat, drink, play, read, write), focusing on their present simple forms."
    },
    additional_notes: "The verb 'to be' changes form depending on the subject (I am, you are, he/she/it is, we are, they are).",
    common_mistakes: "Using the wrong form of 'to be'. Not conjugating action verbs correctly for third-person singular in present simple (e.g., 'he play' instead of 'he plays')."
  },
  {
    lesson_id: "descriptive-adjectives-beginner",
    title: "Descriptive Adjectives",
    topic: "Grammar",
    level: "Beginner",
    arabic_explanation: "Learn how adjectives describe nouns in English. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "The ___ cat is sleeping.",
        choices: ["quickly", "black", "sleep", "house"],
        correct_answer: "black"
      },
      {
        type: "multiple_choice",
        question: "Adjectives usually come ____ the noun they describe.",
        choices: ["after", "before", "instead of", "far from"],
        correct_answer: "before"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Introduction to descriptive adjectives in English: what they are, their function in describing nouns, common examples (e.g., big, small, happy, sad, red, blue), and their typical placement before a noun or after the verb 'to be'."
    },
    additional_notes: "Adjectives make your sentences more interesting and informative!",
    common_mistakes: "Placing adjectives after the noun (e.g., 'car red'). Using adverbs instead of adjectives."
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
      englishGrammarTopic: "English Articles (a, an, the): Usage for specific and non-specific nouns, first and subsequent mentions, unique items, and general concepts. Also covering cases with no article."
    },
    additional_notes: "Pay attention to vowel sounds for 'a' vs 'an', not just the letter. 'The' is used for specific items known to both speaker and listener.",
    common_mistakes: "Using 'a/an' with plural or uncountable nouns. Omitting 'the' when it's required for specific nouns already mentioned or unique items."
  },
  {
    lesson_id: "past-simple-tense-intermediate",
    title: "Past Simple Tense",
    topic: "Grammar",
    level: "Intermediate",
    arabic_explanation: "Learn to talk about completed actions in the past using the Past Simple tense. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Yesterday, I ___ (to play) football.",
        choices: ["play", "played", "playing", "plays"],
        correct_answer: "played"
      },
      {
        type: "multiple_choice",
        question: "They ___ (not go) to the cinema last night.",
        choices: ["don't go", "didn't went", "didn't go", "not goed"],
        correct_answer: "didn't go"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Past Simple Tense in English: Forming regular (-ed) and common irregular past tense verbs, usage for completed actions in the past (affirmative, negative 'did not + base verb', and interrogative 'Did + subject + base verb?')."
    },
    additional_notes: "Remember the auxiliary verb 'did' for negatives and questions in Past Simple (except with 'to be'). Many common verbs are irregular in the past simple.",
    common_mistakes: "Using the past form of the verb in negative and question sentences with 'did' (e.g., 'didn't went'). Forgetting irregular verb forms."
  },
  {
    lesson_id: "comparative-superlative-adjectives-intermediate",
    title: "Comparative & Superlative Adjectives",
    topic: "Grammar",
    level: "Intermediate",
    arabic_explanation: "Learn how to compare things using comparative and superlative adjectives. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "This book is ___ than that one.",
        choices: ["interesting", "more interesting", "most interesting", "interestinger"],
        correct_answer: "more interesting"
      },
      {
        type: "multiple_choice",
        question: "Mount Everest is the ___ mountain in the world.",
        choices: ["high", "higher", "highest", "most high"],
        correct_answer: "highest"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Forming and using comparative (e.g., bigger, more beautiful) and superlative (e.g., biggest, most beautiful) adjectives in English to compare two or more nouns. Rules for short and long adjectives, and irregular forms."
    },
    additional_notes: "For short adjectives, add '-er' (comparative) and '-est' (superlative). For longer adjectives, use 'more' and 'most'. Some adjectives have irregular forms (e.g., good-better-best).",
    common_mistakes: "Using 'more' with short adjectives that take '-er' (e.g., 'more big'). Incorrectly forming irregular comparatives/superlatives."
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
      englishGrammarTopic: "Modal Verbs in English (can, could, may, might, must, should, will, would): Explaining their functions for ability, permission, possibility, speculation, obligation, advice, and future/conditional contexts. Including nuances and differences in formality/certainty."
    },
    additional_notes: "Modal verbs are followed by the base form of the main verb (e.g., 'can go', not 'can goes' or 'can to go'). 'Could' and 'might' often express more politeness or less certainty than 'can' and 'may'.",
    common_mistakes: "Using 'to' after a modal verb (e.g., 'must to study'). Using past tense forms of main verbs after modals (e.g., 'should went'). Confusing 'must' (strong obligation) with 'should' (advice)."
  },
  {
    lesson_id: "present-perfect-tense-advanced",
    title: "Present Perfect Tense",
    topic: "Grammar",
    level: "Advanced",
    arabic_explanation: "Master the Present Perfect tense to talk about past actions connected to the present. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "She ___ (to visit) Paris three times.",
        choices: ["visit", "visited", "has visited", "had visited"],
        correct_answer: "has visited"
      },
      {
        type: "multiple_choice",
        question: "I ___ (not see) that movie yet.",
        choices: ["don't see", "didn't see", "haven't seen", "hadn't seen"],
        correct_answer: "haven't seen"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Present Perfect Tense in English (have/has + past participle): Usage for actions completed at an unspecified time in the past with relevance to the present, actions that started in the past and continue to the present, life experiences, and recent events. Contrast with Past Simple."
    },
    additional_notes: "Key signal words for Present Perfect include 'ever', 'never', 'already', 'yet', 'just', 'for', 'since'.",
    common_mistakes: "Confusing Present Perfect with Past Simple (e.g., using Present Perfect for an action with a specific past time: 'I have visited Paris yesterday'). Incorrect past participle forms."
  },
  {
    lesson_id: "conditional-sentences-type-1-advanced",
    title: "Conditional Sentences - Type 1",
    topic: "Grammar",
    level: "Advanced",
    arabic_explanation: "Learn to form and use Type 1 conditional sentences for real future possibilities. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "If it __ (to rain) tomorrow, we ___ (to stay) home.",
        choices: ["rains / will stay", "will rain / stay", "rained / would stay", "rains / stay"],
        correct_answer: "rains / will stay"
      },
      {
        type: "multiple_choice",
        question: "You will pass the exam if you ___ (to study) hard.",
        choices: ["study", "will study", "studied", "would study"],
        correct_answer: "study"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "First Conditional Sentences in English (If + present simple, ...will + base verb): Structure, usage for expressing real and possible future conditions and their results. Variations with modals other than 'will'."
    },
    additional_notes: "The 'if' clause describes the condition, and the main clause describes the result. The order of clauses can be switched without changing the meaning (e.g., 'We will stay home if it rains tomorrow').",
    common_mistakes: "Using 'will' in the 'if' clause (e.g., 'If it will rain...'). Using incorrect tense combinations."
  }
];

    