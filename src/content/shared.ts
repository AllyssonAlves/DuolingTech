// Course content. The first answer of each question is the correct one;
// buildOptions() mixes the order before saving.

export type Question = {
  type: "SELECT" | "ASSIST";
  // First line: the question. Next lines, if any: code
  question: string;
  answers: [string, string, string];
  images?: [string, string, string];
};

export type Lesson = {
  title: string;
  // Short study notes shown before the questions
  summary: string[];
  questions: Question[];
};
export type Unit = {
  title: string;
  description: string;
  goal: string;
  lessons: Lesson[];
};

// Short answers, shown as cards side by side
export const cards = (
  question: string,
  answers: [string, string, string],
  images?: [string, string, string],
): Question => ({ type: "SELECT", question, answers, images });

// Longer answers, shown as a list
export const list = (
  question: string,
  answers: [string, string, string],
): Question => ({ type: "ASSIST", question, answers });

// Spreads the correct answer over the three positions, always the same way
export const buildOptions = (question: Question, position: number) => {
  const options = question.answers.map((text, i) => ({
    text,
    correct: i === 0,
    imageSrc: question.images?.[i] ?? null,
    audioSrc: null,
  }));
  const [correct, ...wrong] = options;
  wrong.splice(position % 3, 0, correct);
  return wrong;
};
