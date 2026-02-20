"use client";

import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { LIKERT_SCALE_OPTIONS, Question } from "@/lib/questions";
import { shuffle } from "@/lib/utils";
import React, { useEffect, useState } from "react";

type QuestionnaireSet = {
  title: string;
  description: string;
  questions: Question[];
};

type StepQuestionnairesProps = {
  questionSets: QuestionnaireSet[];
  onNext: (data: Record<string, string>) => void;
  onPrevious: () => void;
};

type ShuffledSet = {
    title: string;
    description: string;
    questions: Question[];
};

export default function StepQuestionnaires({ questionSets, onNext, onPrevious }: StepQuestionnairesProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [shuffledSets, setShuffledSets] = useState<ShuffledSet[]>([]);
  
  useEffect(() => {
    // Shuffle questions only once on component mount to prevent hydration mismatch
    const newShuffledSets = questionSets.map(set => ({
        ...set,
        questions: shuffle([...set.questions])
    }));
    setShuffledSets(newShuffledSets);
  }, [questionSets]);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };
  
  const allQuestions = shuffledSets.flatMap(set => set.questions);
  const answeredQuestionIds = Object.keys(answers);
  const allQuestionsAnswered = answeredQuestionIds.length === allQuestions.length;

  const missingQuestionsNumbers = allQuestions
    .map((q, index) => ({ id: q.id, number: index + 1 }))
    .filter(q => !answeredQuestionIds.includes(q.id))
    .map(q => q.number);

  let questionCounter = 0;

  return (
    <>
      <CardHeader>
        <CardTitle>Cuestionarios</CardTitle>
        <CardDescription>
          Por favor, responde a las siguientes afirmaciones según cómo te ves a ti mismo/a.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {shuffledSets.map((set, setIndex) => (
          <div key={setIndex} className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold">{set.title}</h3>
              <p className="text-sm text-muted-foreground">{set.description}</p>
            </div>
            {set.questions.map((q) => {
              questionCounter++;
              return (
              <div key={q.id} className="space-y-3 rounded-lg border p-4">
                <p className="font-medium">{`${questionCounter}. ${q.text}`}</p>
                <RadioGroup
                  onValueChange={(value) => handleAnswerChange(q.id, value)}
                  value={answers[q.id]}
                  className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-4"
                >
                  {LIKERT_SCALE_OPTIONS.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <RadioGroupItem value={option.value} id={`${q.id}-${option.value}`} />
                      <Label htmlFor={`${q.id}-${option.value}`} className="text-sm text-muted-foreground">{option.label}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )})}
          </div>
        ))}
      </CardContent>
      <CardFooter className="flex-col items-stretch gap-2">
        <div className="flex w-full justify-between">
            <Button variant="outline" onClick={onPrevious}>
              Anterior
            </Button>
            <Button onClick={() => onNext(answers)}>
              Siguiente
            </Button>
        </div>
        {!allQuestionsAnswered && (
            <p className="text-xs text-muted-foreground">
                Faltan por responder {missingQuestionsNumbers.length} pregunta(s): {missingQuestionsNumbers.join(', ')}
            </p>
        )}
      </CardFooter>
    </>
  );
}
