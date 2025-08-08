'use server';

import { generateQuiz, type GenerateQuizInput } from '@/ai/flows/generate-quiz';
import type { QuizData } from '@/lib/types';

export async function createQuiz(input: GenerateQuizInput): Promise<QuizData | { error: string }> {
  try {
    const quiz = await generateQuiz(input);
    if (!quiz || !quiz.quiz || quiz.quiz.length === 0) {
      return { error: 'Failed to generate quiz. The AI returned no questions.' };
    }
    return quiz;
  } catch (e) {
    console.error(e);
    return { error: 'An unexpected error occurred while generating the quiz. Please try again.' };
  }
}
