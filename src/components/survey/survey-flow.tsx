"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ProgressTracker } from "./progress-tracker";
import StepConsent from "./step-consent";
import StepQuestionnaires from "./step-questionnaires";
import { RSE_QUESTIONS, TIPI_QUESTIONS } from "@/lib/questions";
import StepChatGPT from "./step-chatgpt";
import StepDemographics, { DemographicsData } from "./step-demographics";
import { saveResponses } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import StepResults from "./step-results";

const TOTAL_STEPS = 5;

export default function SurveyFlow() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleNext = (data: Record<string, unknown>) => {
    setFormData((prev) => ({ ...prev, ...data }));
    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async (data: DemographicsData) => {
    setIsLoading(true);
    const finalData = { ...formData, demographics: data };
    setFormData(finalData);

    // Let's replace the single 'chatGptOutput' with the new structure if it exists
    const { chatGptOutput, ...restOfData } = finalData;
    const dataToSave = chatGptOutput ? restOfData : finalData;


    const { success, error } = await saveResponses(dataToSave);

    setIsLoading(false);
    if (success) {
      setStep((prev) => prev + 1); // Move to results page
    } else {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error al enviar",
        description: "Hubo un problema al guardar tus respuestas. Por favor, inténtalo de nuevo.",
      });
    }
  };

  const questionSets = [
    {
      title: "Cuestionario de Personalidad (TIPI)",
      description: "Indica qué tan de acuerdo o en desacuerdo estás con cada afirmación.",
      questions: TIPI_QUESTIONS,
    },
    {
      title: "Escala de Autoestima de Rosenberg (RSE)",
      description: "Indica tu grado de acuerdo con las siguientes frases.",
      questions: RSE_QUESTIONS,
    },
  ];

  const renderStep = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center p-12 space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-accent" />
            <p className="text-muted-foreground">Enviando tus respuestas...</p>
        </div>
      )
    }

    switch (step) {
      case 1:
        return <StepConsent onNext={handleNext} />;
      case 2:
        return <StepQuestionnaires questionSets={questionSets} onNext={handleNext} onPrevious={handlePrevious} />;
      case 3:
        return <StepChatGPT onNext={handleNext} onPrevious={handlePrevious} />;
      case 4:
        return <StepDemographics formData={formData} onNext={handleSubmit} onPrevious={handlePrevious} />;
      case 5:
        return <StepResults />;
      default:
        return <StepConsent onNext={handleNext} />;
    }
  };

  return (
    <div className="w-full max-w-3xl">
      <ProgressTracker currentStep={step} />
      <Card className="mt-8 shadow-lg">
        {renderStep()}
      </Card>
    </div>
  );
}
