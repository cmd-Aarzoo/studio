'use client';

import { useState } from 'react';
import type { QuizData } from '@/lib/types';
import QuizGenerator from '@/components/quiz-generator';
import QuizPlayer from '@/components/quiz-player';
import { useToast } from "@/hooks/use-toast";
import { BookOpenCheck } from 'lucide-react';

export default function QuizApp() {
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const { toast } = useToast();

  const handleQuizGenerated = (data: QuizData | { error: string }) => {
    if ('error' in data) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: data.error,
      });
      setQuizData(null);
    } else {
      setQuizData(data);
    }
  };

  const handleReset = () => {
    setQuizData(null);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center bg-primary text-primary-foreground p-3 rounded-full mb-4 shadow-lg">
            <BookOpenCheck className="h-10 w-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
            Quiz Whiz
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Generate and take quizzes on any topic you can imagine!
          </p>
        </div>
        
        <div className="bg-card p-6 sm:p-8 rounded-xl shadow-lg transition-all duration-500">
          {quizData ? (
            <QuizPlayer quizData={quizData} onReset={handleReset} />
          ) : (
            <QuizGenerator onQuizGenerated={handleQuizGenerated} />
          )}
        </div>
      </div>
    </main>
  );
}
