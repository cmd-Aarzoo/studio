// src/ai/flows/generate-quiz.ts
'use server';
/**
 * @fileOverview A quiz generator AI agent.
 *
 * - generateQuiz - A function that handles the quiz generation process.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizInputSchema = z.object({
  topic: z.string().describe('The topic of the quiz.'),
  numQuestions: z.number().describe('The number of questions in the quiz.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const GenerateQuizOutputSchema = z.object({
  quiz: z.array(
    z.object({
      question: z.string().describe('The quiz question.'),
      answers: z.array(z.string()).describe('The multiple-choice answers.'),
      correctAnswerIndex: z
        .number()
        .describe('The index of the correct answer in the answers array.'),
    })
  ),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are a quiz generator. Generate a quiz on the topic of {{{topic}}} with {{{numQuestions}}} questions.

The output must be a JSON object with a "quiz" field. The "quiz" field must be an array of objects. Each object in the "quiz" array must have a "question" field, an "answers" field, and a "correctAnswerIndex" field. The "question" field is the quiz question. The "answers" field is an array of multiple-choice answers. The "correctAnswerIndex" field is the index of the correct answer in the answers array.

Example:
{
  "quiz": [
    {
      "question": "What is the capital of France?",
      "answers": ["Paris", "London", "Berlin", "Rome"],
      "correctAnswerIndex": 0
    },
    {
      "question": "What is the highest mountain in the world?",
      "answers": ["Mount Everest", "K2", "Kangchenjunga", "Lhotse"],
      "correctAnswerIndex": 0
    }
  ]
}
`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
