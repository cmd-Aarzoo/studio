'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Award, RotateCw } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

type QuizResultsProps = {
  score: number;
  totalQuestions: number;
  onReset: () => void;
};

export default function QuizResults({ score, totalQuestions, onReset }: QuizResultsProps) {
  const percentage = Math.round((score / totalQuestions) * 100);
  const incorrect = totalQuestions - score;

  const data = [
    { name: 'Correct', value: score, color: '#22c55e' },
    { name: 'Incorrect', value: incorrect, color: '#ef4444' },
  ];

  let feedback = {
    title: "Great Effort!",
    description: "Every attempt is a step towards mastery. Keep going!"
  };
  if (percentage > 90) {
    feedback = { title: "Excellent!", description: "You're a true Quiz Whiz!" };
  } else if (percentage > 70) {
    feedback = { title: "Well Done!", description: "You have a solid knowledge of the topic!" };
  } else if (percentage > 40) {
    feedback = { title: "Good Try!", description: "Practice makes perfect. Why not try again?" };
  }


  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <div className="text-center space-y-2">
        <Award className="h-16 w-16 mx-auto text-primary" />
        <h2 className="text-3xl font-bold">{feedback.title}</h2>
        <p className="text-muted-foreground">{feedback.description}</p>
      </div>

      <div className="w-full h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'hsl(var(--background))',
                borderRadius: 'var(--radius)',
                border: '1px solid hsl(var(--border))',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-center">Your Score</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
            <p className="text-5xl font-bold">{percentage}%</p>
            <p className="text-muted-foreground mt-2">{score} out of {totalQuestions} correct</p>
        </CardContent>
      </Card>
      
      <Button onClick={onReset} size="lg">
        <RotateCw className="mr-2 h-4 w-4" />
        Play Again
      </Button>
    </div>
  );
}
