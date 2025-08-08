import type { GenerateQuizOutput } from '@/ai/flows/generate-quiz';

export type QuizData = GenerateQuizOutput;
export type QuizQuestion = GenerateQuizOutput['quiz'][0];
