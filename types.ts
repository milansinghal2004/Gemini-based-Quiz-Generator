
export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export enum AppState {
  HOME,
  GENERATING,
  QUIZ,
  RESULTS,
}
