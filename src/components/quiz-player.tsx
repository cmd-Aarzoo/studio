'use client';

import { useState } from 'react';
import type { QuizData, QuizQuestion } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import QuizResults from '@/components/quiz-results';
import { CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type QuizPlayerProps = {
  quizData: QuizData;
  onReset: () => void;
};

export default function QuizPlayer({ quizData, onReset }: QuizPlayerProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const quiz = quizData.quiz;
  const currentQuestion: QuizQuestion = quiz[currentQuestionIndex];

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered) return;

    const isCorrect = answerIndex === currentQuestion.correctAnswerIndex;
    setSelectedAnswer(answerIndex);
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    return <QuizResults score={score} totalQuestions={quiz.length} onReset={onReset} />;
  }

  const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm text-muted-foreground">Question {currentQuestionIndex + 1} of {quiz.length}</p>
          <p className="text-sm font-semibold">Score: {score}</p>
        </div>
        <Progress value={progress} className="w-full" />
      </div>
      
      <div className="space-y-4">
        <h2 className="text-xl md:text-2xl font-semibold text-center">{currentQuestion.question}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {currentQuestion.answers.map((answer, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = currentQuestion.correctAnswerIndex === index;

            return (
              <Button
                key={index}
                variant="outline"
                size="lg"
                className={cn(
                  "h-auto justify-start text-left whitespace-normal py-3",
                  "transition-all duration-300 transform hover:scale-105",
                  isAnswered && isCorrect && "bg-green-500/10 border-green-500 text-green-700 dark:text-green-400 hover:bg-green-500/20",
                  isAnswered && isSelected && !isCorrect && "bg-destructive/10 border-destructive text-destructive hover:bg-destructive/20",
                  !isAnswered && isSelected && "bg-accent border-primary"
                )}
                onClick={() => handleAnswerSelect(index)}
                disabled={isAnswered}
              >
                <div className="flex items-center w-full">
                  <span className="flex-1">{answer}</span>
                  {isAnswered && isCorrect && <CheckCircle className="h-5 w-5 text-green-500" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-destructive" />}
                </div>
              </Button>
            );
          })}
        </div>
      </div>
      
      {isAnswered && (
        <div className="text-center">
          <Button onClick={handleNext} size="lg">
            {currentQuestionIndex < quiz.length - 1 ? 'Next Question' : 'Show Results'}
          </Button>
        </div>
      )}
    </div>
  );
}
