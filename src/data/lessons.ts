
import type { Lesson } from '@/types/lesson';

export const lessons: Lesson[] = [
  {
    lesson_id: "prepositions-of-place-beginner",
    title: "Prepositions of Place",
    title_arabic: "حروف الجر المكانية",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    additional_notes_arabic: "تذكر أن حرف جر مثل 'at' أو 'next to' يعمل أيضًا للموقع، ولكنه أكثر تحديدًا قليلاً. غالبًا ما تشير 'At' إلى نقطة معينة (على سبيل المثال، 'at' الزاوية) أو منطقة عامة / مبنى (على سبيل المثال، 'at' المدرسة، 'at' الحديقة). تعني 'Near' القرب الشديد دون تلامس مباشر، بينما تشير 'next to' إلى كون الشيء بجوار شيء آخر مباشرة. غالبًا ما تعني 'Above' انفصالًا، بينما تعني 'on' التلامس. عادةً ما تكون 'Between' لعنصرين، بينما تكون 'among' لثلاثة عناصر أو أكثر. انتبه إلى السياق وتدرب على جمل متنوعة لفهم هذه الفروق الدقيقة!",
    common_mistakes: "Students frequently interchange prepositions like 'in', 'on', and 'at'. Another common area of confusion is between 'under' and 'below', or 'over' and 'above'. While often similar, there can be subtle differences in usage. Also, be careful with 'between' (for two items) versus 'among' (for a group). Check pronunciation carefully in spoken English to spot these differences, as subtle sound changes can alter meaning.",
    common_mistakes_arabic: "كثيراً ما يخلط الطلاب بين حروف الجر مثل 'in' و 'on' و 'at'. وهناك مجال آخر شائع للالتباس وهو بين 'under' و 'below'، أو 'over' و 'above'. في حين أنها غالبًا ما تكون متشابهة، يمكن أن تكون هناك اختلافات دقيقة في الاستخدام. أيضًا، كن حذرًا مع 'between' (لعنصرين) مقابل 'among' (لمجموعة). تحقق من النطق بعناية في اللغة الإنجليزية المنطوقة لاكتشاف هذه الاختلافات، حيث يمكن أن تغير التغييرات الطفيفة في الصوت المعنى."
  },
  {
    lesson_id: "present-simple-tense-beginner",
    title: "Present Simple Tense",
    title_arabic: "زمن المضارع البسيط",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    title_arabic: "الأسماء: أنواعها وأشكالها",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    title_arabic: "ضمائر الفاعل والمفعول به",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    title_arabic: "الأفعال: فعل 'To Be' وأفعال الحركة",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    title_arabic: "الصفات الوصفية",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    lesson_id: "possessive-adjectives-beginner",
    title: "Possessive Adjectives",
    title_arabic: "صفات الملكية",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Learn about possessive adjectives (my, your, his, her, its, our, their). AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "This is ___ book.",
        choices: ["I", "my", "me", "mine"],
        correct_answer: "my"
      },
      {
        type: "multiple_choice",
        question: "___ car is blue.",
        choices: ["She", "Her", "Hers", "He"],
        correct_answer: "Her"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Possessive Adjectives (my, your, his, her, its, our, their) and their use with nouns."
    },
    additional_notes: "Possessive adjectives show ownership and come before a noun.",
    common_mistakes: "Confusing possessive adjectives (e.g., 'your') with contractions (e.g., 'you're')."
  },
  {
    lesson_id: "demonstratives-beginner",
    title: "Demonstratives (This, That, These, Those)",
    title_arabic: "أسماء الإشارة (This, That, These, Those)",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Understand how to use this, that, these, and those. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "___ apple is red. (near you)",
        choices: ["This", "That", "These", "Those"],
        correct_answer: "This"
      },
      {
        type: "multiple_choice",
        question: "___ books are on the table. (far from you, plural)",
        choices: ["This", "That", "These", "Those"],
        correct_answer: "Those"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Demonstrative pronouns and adjectives (this, that, these, those) to point out specific people or things based on proximity."
    },
    additional_notes: "'This' and 'these' are for things near. 'That' and 'those' are for things far.",
    common_mistakes: "Using singular demonstratives with plural nouns and vice-versa."
  },
  {
    lesson_id: "questions-to-be-beginner",
    title: "Questions with 'To Be'",
    title_arabic: "الأسئلة باستخدام فعل 'To Be'",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Learn to ask questions using 'am, is, are'. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "___ she a doctor?",
        choices: ["Am", "Is", "Are", "Do"],
        correct_answer: "Is"
      },
      {
        type: "multiple_choice",
        question: "What ___ your name?",
        choices: ["am", "is", "are", "do"],
        correct_answer: "is"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Forming yes/no questions and Wh-questions with the verb 'to be' (am, is, are) in the present simple by inverting subject and verb."
    },
    additional_notes: "For questions, the verb 'to be' comes before the subject.",
    common_mistakes: "Forgetting to invert the subject and verb 'to be'."
  },
  {
    lesson_id: "questions-do-does-beginner",
    title: "Questions with 'Do/Does'",
    title_arabic: "الأسئلة باستخدام 'Do/Does'",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Learn to ask questions using 'do' and 'does' with action verbs. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "___ you like pizza?",
        choices: ["Am", "Is", "Do", "Does"],
        correct_answer: "Do"
      },
      {
        type: "multiple_choice",
        question: "Where ___ he live?",
        choices: ["do", "does", "is", "are"],
        correct_answer: "does"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Forming yes/no questions and Wh-questions with auxiliary verbs 'do' and 'does' for present simple action verbs, using the base form of the main verb."
    },
    additional_notes: "Use 'do' with I/you/we/they and 'does' with he/she/it. The main verb stays in its base form.",
    common_mistakes: "Using 's' on the main verb after 'does' (e.g., 'Does he likes?')."
  },
  {
    lesson_id: "adverbs-frequency-beginner",
    title: "Adverbs of Frequency",
    title_arabic: "ظروف التكرار",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Explore adverbs like always, sometimes, never. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "I ___ drink coffee in the morning.",
        choices: ["always", "never eat", "sometimes play"],
        correct_answer: "always"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Common adverbs of frequency (always, usually, often, sometimes, rarely, never) and their typical placement in sentences (before main verbs, after 'to be')."
    },
    additional_notes: "Placement: Adverbs of frequency usually go before the main verb, but after the verb 'to be'.",
    common_mistakes: "Incorrect placement of adverbs of frequency."
  },
  {
    lesson_id: "there-is-there-are-beginner",
    title: "There is / There are",
    title_arabic: "There is / There are",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Learn to use 'there is' and 'there are' correctly to talk about existence. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "___ a cat on the roof.",
        choices: ["There is", "There are", "It is", "They are"],
        correct_answer: "There is"
      },
      {
        type: "multiple_choice",
        question: "___ many books on the shelf.",
        choices: ["There is", "There are", "It is", "They are"],
        correct_answer: "There are"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Using 'there is' (for singular and uncountable nouns) and 'there are' (for plural nouns) to indicate the existence or presence of something, including question and negative forms."
    },
    additional_notes: "Use 'there is' for singular nouns and 'there are' for plural nouns.",
    common_mistakes: "Using 'there is' with plural nouns or 'there are' with singular nouns."
  },
  {
    lesson_id: "countable-uncountable-nouns-beginner",
    title: "Countable & Uncountable Nouns (Basic)",
    title_arabic: "الأسماء المعدودة وغير المعدودة (أساسي)",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Understand the basics of countable (e.g., apple, book) and uncountable nouns (e.g., water, rice). AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Which is an uncountable noun?",
        choices: ["chair", "information", "car", "student"],
        correct_answer: "information"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Introduction to countable nouns (can be counted, have plural forms, use a/an) and uncountable nouns (cannot be counted, no plural form, do not use a/an)."
    },
    additional_notes: "Countable nouns can be singular or plural. Uncountable nouns are always singular.",
    common_mistakes: "Trying to make uncountable nouns plural (e.g., 'waters', 'furnitures')."
  },
  {
    lesson_id: "imperatives-beginner",
    title: "Imperatives",
    title_arabic: "صيغة الأمر",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Beginner",
    arabic_explanation: "Learn how to give commands, make requests, and provide instructions using imperatives. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Which is a correct imperative sentence?",
        choices: ["You open the window.", "Open the window.", "To open the window.", "Opening the window."],
        correct_answer: "Open the window."
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Forming and using imperative sentences (base form of the verb) for commands, requests (often with 'please'), and instructions. Negative imperatives (Don't + base form)."
    },
    additional_notes: "Imperatives use the base form of the verb. The subject 'you' is usually implied.",
    common_mistakes: "Including the subject 'you' explicitly unless for emphasis."
  },
  {
    lesson_id: "articles-a-an-the-intermediate",
    title: "Articles: A/An/The",
    title_arabic: "أدوات التعريف والتنكير: A/An/The",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    title_arabic: "زمن الماضي البسيط",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    title_arabic: "صفات المقارنة والتفضيل",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
    lesson_id: "present-continuous-intermediate",
    title: "Present Continuous Tense",
    title_arabic: "زمن المضارع المستمر",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Master the Present Continuous tense for ongoing actions, temporary situations, and future plans. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "She ___ (read) a book right now.",
        choices: ["read", "reads", "is reading", "was reading"],
        correct_answer: "is reading"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Present Continuous Tense (am/is/are + verb-ing): form, use for actions happening now, temporary situations, and future plans (arrangements)."
    },
    additional_notes: "Used for actions happening at the moment of speaking or around the present time.",
    common_mistakes: "Using Present Simple instead of Present Continuous for actions happening now. Forgetting the 'be' verb."
  },
  {
    lesson_id: "past-continuous-intermediate",
    title: "Past Continuous Tense",
    title_arabic: "زمن الماضي المستمر",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Learn the Past Continuous tense for actions in progress in the past, often used with Past Simple. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "I ___ (watch) TV when the phone rang.",
        choices: ["watch", "watched", "am watching", "was watching"],
        correct_answer: "was watching"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Past Continuous Tense (was/were + verb-ing): form, use for actions in progress at a specific time in the past, or actions interrupted by another past action (Past Simple)."
    },
    additional_notes: "Often used to set the scene for another action in the past.",
    common_mistakes: "Using Past Simple when an action was in progress. Forgetting 'was/were'."
  },
  {
    lesson_id: "future-simple-will-going-to-intermediate",
    title: "Future Simple: Will vs. Going to",
    title_arabic: "زمن المستقبل البسيط: Will مقابل Going to",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Understand the difference between 'will' and 'be going to' for future actions, predictions, and plans. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Look at those clouds! It ___ (rain).",
        choices: ["will rain", "is going to rain", "rains"],
        correct_answer: "is going to rain"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Future Simple Tense: 'will' for predictions, spontaneous decisions, promises, offers; 'be going to' for plans, intentions, and predictions based on present evidence."
    },
    additional_notes: "'Will' is often used for spontaneous decisions; 'going to' for prior plans.",
    common_mistakes: "Interchanging 'will' and 'going to' incorrectly, especially for plans vs. spontaneous decisions."
  },
  {
    lesson_id: "possessive-pronouns-intermediate",
    title: "Possessive Pronouns",
    title_arabic: "ضمائر الملكية",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Learn about possessive pronouns like mine, yours, his, hers, its, ours, theirs. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "This book is not your book. It's ___.",
        choices: ["my", "me", "mine", "I"],
        correct_answer: "mine"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Possessive Pronouns (mine, yours, his, hers, its, ours, theirs) and their use to replace a possessive adjective + noun, showing ownership without a following noun."
    },
    additional_notes: "Possessive pronouns stand alone and do not precede a noun.",
    common_mistakes: "Confusing possessive pronouns with possessive adjectives (e.g., 'This is mine book')."
  },
  {
    lesson_id: "reflexive-pronouns-intermediate",
    title: "Reflexive Pronouns",
    title_arabic: "الضمائر الانعكاسية",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Understand reflexive pronouns (myself, yourself, etc.) when the subject and object are the same. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "He cut ___ while shaving.",
        choices: ["he", "him", "himself", "his"],
        correct_answer: "himself"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Reflexive Pronouns (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves) used when the subject and the object of a verb are the same person or thing, or for emphasis."
    },
    additional_notes: "Reflexive pronouns reflect the action back to the subject.",
    common_mistakes: "Using object pronouns instead of reflexive pronouns (e.g., 'He hurt him' when meaning himself)."
  },
  {
    lesson_id: "adverbs-manner-intermediate",
    title: "Adverbs of Manner",
    title_arabic: "ظروف الكيفية",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Learn how adverbs describe actions (e.g., slowly, happily) and their formation. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "She sings ___.",
        choices: ["beautiful", "beautifully", "beauty", "beautify"],
        correct_answer: "beautifully"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Adverbs of Manner (e.g., quickly, carefully, well): how they are formed (often by adding -ly to adjectives), their placement, and how they describe how an action is performed."
    },
    additional_notes: "Many adverbs of manner end in '-ly'. They usually go after the main verb or object.",
    common_mistakes: "Using an adjective instead of an adverb of manner (e.g., 'He drives careful')."
  },
  {
    lesson_id: "zero-conditional-intermediate",
    title: "Zero Conditional",
    title_arabic: "الجمل الشرطية (النوع صفر)",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Understand Zero Conditional sentences for facts, general truths, and scientific laws. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "If you ___ water to 100°C, it ___.",
        choices: ["heat / boils", "heats / boil", "will heat / boils", "heat / will boil"],
        correct_answer: "heat / boils"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Zero Conditional (If/When + present simple, ... present simple): structure and use for expressing general truths, facts, habits, and scientific laws that are always true."
    },
    additional_notes: "Used for situations that are always true.",
    common_mistakes: "Using 'will' in zero conditional sentences."
  },
  {
    lesson_id: "quantifiers-some-any-no-intermediate",
    title: "Quantifiers: Some, Any, No",
    title_arabic: "المحددات الكمية: Some, Any, No",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Learn to use 'some' (affirmative), 'any' (negative/questions), and 'no' (affirmative with negative meaning). AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "I don't have ___ money.",
        choices: ["some", "any", "no", "many"],
        correct_answer: "any"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Using quantifiers 'some' (typically in affirmative sentences and offers/requests), 'any' (typically in negative sentences and questions), 'no' (in affirmative sentences to mean not any) with countable and uncountable nouns."
    },
    additional_notes: "'Some' is also used in questions when offering or requesting something.",
    common_mistakes: "Using 'some' in general negative sentences or questions. Using 'no' with a negative verb (double negative)."
  },
  {
    lesson_id: "prepositions-time-intermediate",
    title: "Prepositions of Time (In, On, At - Expanded)",
    title_arabic: "حروف الجر الزمنية (In, On, At - موسع)",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Intermediate",
    arabic_explanation: "Deepen your understanding of prepositions of time (in, on, at) for months, years, days, dates, specific times. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "My birthday is ___ June.",
        choices: ["at", "on", "in", "by"],
        correct_answer: "in"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Detailed use of prepositions of time 'in' (for longer periods: months, years, seasons, parts of the day like 'in the morning'), 'on' (for specific days and dates: 'on Monday', 'on July 4th'), 'at' (for specific times of day, night, weekend: 'at 5 PM', 'at night')."
    },
    additional_notes: "Remember 'in the morning/afternoon/evening' but 'at night'.",
    common_mistakes: "Confusing 'in', 'on', and 'at' for different time expressions."
  },
  {
    lesson_id: "modal-verbs-advanced",
    title: "Modal Verbs (Can, Could, May, Might, Must, Should)",
    title_arabic: "الأفعال المساعدة الشرطية (Modal Verbs)",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
      englishGrammarTopic: "Modal Verbs in English (can, could, may, might, must, should, will, would, shall, ought to): Explaining their functions for ability, permission, possibility, speculation, obligation, advice, necessity, prohibition, and future/conditional contexts. Including nuances and differences in formality/certainty."
    },
    additional_notes: "Modal verbs are followed by the base form of the main verb (e.g., 'can go', not 'can goes' or 'can to go'). 'Could' and 'might' often express more politeness or less certainty than 'can' and 'may'.",
    common_mistakes: "Using 'to' after a modal verb (e.g., 'must to study'). Using past tense forms of main verbs after modals (e.g., 'should went'). Confusing 'must' (strong obligation) with 'should' (advice)."
  },
  {
    lesson_id: "present-perfect-tense-advanced",
    title: "Present Perfect Tense",
    title_arabic: "زمن المضارع التام",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
      englishGrammarTopic: "Present Perfect Tense in English (have/has + past participle): Usage for actions completed at an unspecified time in the past with relevance to the present, actions that started in the past and continue to the present, life experiences, and recent events. Contrast with Past Simple. Introduction to Present Perfect Continuous."
    },
    additional_notes: "Key signal words for Present Perfect include 'ever', 'never', 'already', 'yet', 'just', 'for', 'since'.",
    common_mistakes: "Confusing Present Perfect with Past Simple (e.g., using Present Perfect for an action with a specific past time: 'I have visited Paris yesterday'). Incorrect past participle forms."
  },
  {
    lesson_id: "conditional-sentences-type-1-advanced",
    title: "Conditional Sentences - Type 1",
    title_arabic: "الجمل الشرطية - النوع الأول",
    topic: "Grammar",
    topic_arabic: "قواعد",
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
      englishGrammarTopic: "First Conditional Sentences in English (If + present simple, ...will/can/may/should + base verb): Structure, usage for expressing real and possible future conditions and their results. Variations with modals other than 'will'."
    },
    additional_notes: "The 'if' clause describes the condition, and the main clause describes the result. The order of clauses can be switched without changing the meaning (e.g., 'We will stay home if it rains tomorrow').",
    common_mistakes: "Using 'will' in the 'if' clause (e.g., 'If it will rain...'). Using incorrect tense combinations."
  },
  {
    lesson_id: "past-perfect-tense-advanced",
    title: "Past Perfect Tense",
    title_arabic: "زمن الماضي التام",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Master the Past Perfect tense (had + past participle) for actions completed before another past action. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "By the time I arrived, she ___ (leave).",
        choices: ["leave", "left", "has left", "had left"],
        correct_answer: "had left"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Past Perfect Tense (had + past participle): form and use for an action completed before another action or specific time in the past. Contrast with Past Simple."
    },
    additional_notes: "Often used with time expressions like 'by the time', 'already', 'before', 'after'.",
    common_mistakes: "Using Past Simple when Past Perfect is needed to clarify the sequence of past events."
  },
  {
    lesson_id: "future-continuous-tense-advanced",
    title: "Future Continuous Tense",
    title_arabic: "زمن المستقبل المستمر",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Learn the Future Continuous tense (will be + -ing) for ongoing actions in the future. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "This time tomorrow, I ___ (fly) to Paris.",
        choices: ["fly", "will fly", "will be flying", "am flying"],
        correct_answer: "will be flying"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Future Continuous Tense (will be + verb-ing): form and use for actions that will be in progress at a specific time in the future, or for planned future events."
    },
    additional_notes: "Emphasizes the duration of an activity in the future.",
    common_mistakes: "Using Future Simple when Future Continuous is more appropriate for ongoing future actions."
  },
  {
    lesson_id: "future-perfect-tense-advanced",
    title: "Future Perfect Tense",
    title_arabic: "زمن المستقبل التام",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Explore the Future Perfect tense (will have + past participle) for actions completed by a future time. AI will provide an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "By next year, I ___ (finish) my studies.",
        choices: ["finish", "will finish", "will be finishing", "will have finished"],
        correct_answer: "will have finished"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Future Perfect Tense (will have + past participle): form and use for actions that will be completed by or before a certain time in the future."
    },
    additional_notes: "Often used with 'by' + future time expression.",
    common_mistakes: "Using Future Simple instead of Future Perfect for actions completed by a future point."
  },
  {
    lesson_id: "conditional-sentences-type-2-advanced",
    title: "Conditional Sentences - Type 2",
    title_arabic: "الجمل الشرطية - النوع الثاني",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Understand Type 2 conditional sentences (If + past simple, ...would + base verb) for hypothetical situations. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "If I ___ (win) the lottery, I ___ (buy) a house.",
        choices: ["win / will buy", "won / would buy", "win / would buy", "won / will buy"],
        correct_answer: "won / would buy"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Second Conditional Sentences (If + past simple, ...would/could/might + base verb): structure and use for hypothetical, unlikely, or unreal situations in the present or future."
    },
    additional_notes: "Use 'were' instead of 'was' for 'I/he/she/it' in the 'if' clause (e.g., 'If I were you...').",
    common_mistakes: "Using 'would' in the 'if' clause. Using Present Simple instead of Past Simple in the 'if' clause."
  },
  {
    lesson_id: "conditional-sentences-type-3-advanced",
    title: "Conditional Sentences - Type 3",
    title_arabic: "الجمل الشرطية - النوع الثالث",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Learn Type 3 conditional sentences (If + past perfect, ...would have + past participle) for past unreal situations. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "If I ___ (study) harder, I ___ (pass) the exam.",
        choices: ["had studied / would pass", "studied / would have passed", "had studied / would have passed", "studied / would pass"],
        correct_answer: "had studied / would have passed"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Third Conditional Sentences (If + past perfect, ...would/could/might have + past participle): structure and use for hypothetical situations in the past that did not happen, and their unreal past results."
    },
    additional_notes: "Used to talk about regrets or different outcomes in the past.",
    common_mistakes: "Incorrect tense combinations, e.g., using 'would' instead of 'would have'."
  },
  {
    lesson_id: "reported-speech-advanced",
    title: "Reported Speech (Statements)",
    title_arabic: "الكلام المنقول (الجمل الخبرية)",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Master reported speech (indirect speech) for statements, including tense backshift and changes in pronouns/time. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Direct: 'I am tired.' Reported: She said that she ___ tired.",
        choices: ["is", "am", "was", "were"],
        correct_answer: "was"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Reported Speech (Indirect Speech) for statements: tense backshift rules (e.g., present simple to past simple), changes in pronouns, and changes in time and place expressions when reporting what someone said."
    },
    additional_notes: "Tenses usually shift back one step (e.g., Present Simple -> Past Simple, Past Simple -> Past Perfect).",
    common_mistakes: "Forgetting to backshift tenses or change pronouns/time expressions correctly."
  },
  {
    lesson_id: "passive-voice-present-past-simple-advanced",
    title: "Passive Voice (Present & Past Simple)",
    title_arabic: "المبني للمجهول (المضارع البسيط والماضي البسيط)",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Understand and use the Passive Voice in Present Simple and Past Simple. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "Active: 'Someone built this house.' Passive: 'This house ___ by someone.'",
        choices: ["is built", "was built", "builds", "has built"],
        correct_answer: "was built"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Passive Voice: form (to be + past participle) and use in Present Simple (is/are + p.p.) and Past Simple (was/were + p.p.) when the focus is on the action or the receiver of the action, rather than the agent (doer)."
    },
    additional_notes: "The object of the active sentence becomes the subject of the passive sentence.",
    common_mistakes: "Incorrect form of 'to be' or past participle. Forgetting 'by' when mentioning the agent."
  },
  {
    lesson_id: "gerunds-infinitives-intro-advanced",
    title: "Gerunds and Infinitives (Introduction)",
    title_arabic: "المصادر وأفعال المصدر (مقدمة)",
    topic: "Grammar",
    topic_arabic: "قواعد",
    level: "Advanced",
    arabic_explanation: "Learn the basics of Gerunds (verb-ing as noun) and Infinitives (to + verb) and their common uses. AI will generate an Arabic explanation and examples.",
    examples: [],
    interactive_exercises: [
      {
        type: "multiple_choice",
        question: "___ (swim) is my favorite hobby.",
        choices: ["Swim", "To swim", "Swimming", "Swam"],
        correct_answer: "Swimming"
      }
    ],
    meta: {
      aiGeneratedContentRequired: true,
      englishGrammarTopic: "Introduction to Gerunds (verb + -ing form used as a noun) and Infinitives (to + base form of the verb): their forms and common uses (e.g., as subjects, objects, after certain verbs, after prepositions for gerunds)."
    },
    additional_notes: "Some verbs are followed by gerunds, others by infinitives, and some by both with different meanings.",
    common_mistakes: "Using an infinitive where a gerund is required (e.g., after prepositions) and vice-versa."
  }
];
