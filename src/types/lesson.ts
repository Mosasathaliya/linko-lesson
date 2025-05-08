export interface LessonExample {
  english: string;
  arabic: string;
}

export interface InteractiveExercise {
  type: "multiple_choice"; // Currently only multiple_choice is supported
  question: string;
  choices: string[];
  correct_answer: string;
  user_answer?: string; // Will be populated by user interaction
}

export interface Lesson {
  lesson_id: string;
  title: string;
  topic: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  arabic_explanation: string;
  examples: LessonExample[];
  interactive_exercises: InteractiveExercise[];
  additional_notes?: string;
  common_mistakes?: string;
}
