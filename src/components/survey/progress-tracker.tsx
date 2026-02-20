"use client";

import { cn } from "@/lib/utils";
import { FileText, ClipboardList, Bot, User, BarChart3, Check } from "lucide-react";
import React from "react";

const steps = [
  { icon: FileText, name: "Consentimiento" },
  { icon: ClipboardList, name: "Cuestionarios" },
  { icon: Bot, name: "IA Percepción" },
  { icon: User, name: "Demografía" },
  { icon: BarChart3, name: "Resultados" },
];

type ProgressTrackerProps = {
  currentStep: number;
};

export function ProgressTracker({ currentStep }: ProgressTrackerProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = currentStep > stepNumber;
          const isCurrent = currentStep === stepNumber;

          return (
            <React.Fragment key={step.name}>
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-300",
                    isCompleted
                      ? "border-accent bg-accent text-accent-foreground"
                      : isCurrent
                      ? "border-accent"
                      : "border-border bg-background"
                  )}
                >
                  {isCompleted ? <Check className="h-6 w-6" /> : <step.icon className={cn("h-6 w-6", isCurrent ? "text-accent" : "text-muted-foreground")} />}
                </div>
                <p className={cn(
                    "mt-2 text-center text-xs font-medium",
                    isCurrent ? "text-accent" : "text-muted-foreground"
                )}>
                    {step.name}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={cn(
                    "flex-auto border-t-2 transition-colors duration-300",
                    isCompleted ? "border-accent" : "border-border"
                )} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
