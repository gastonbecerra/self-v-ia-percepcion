"use client";

import { Button } from "@/components/ui/button";
import { CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useState } from "react";

type StepConsentProps = {
  onNext: (data: { consent: boolean }) => void;
};

export default function StepConsent({ onNext }: StepConsentProps) {
  const [agreed, setAgreed] = useState(false);

  return (
    <>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Bienvenido/a a InsightSelf</CardTitle>
        <CardDescription className="text-center">
            Un estudio sobre la autopercepción y la percepción de la inteligencia artificial.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Gracias por tu interés en participar. Antes de comenzar, por favor lee la siguiente información. Tu participación es voluntaria y anónima. Los datos recogidos se utilizarán exclusivamente para fines de investigación académica.
        </p>
        <p className="text-sm text-muted-foreground">
          La encuesta tomará aproximadamente 10-15 minutos.
        </p>
        <div className="flex items-center space-x-2 rounded-md border p-4">
          <Checkbox 
            id="consent" 
            checked={agreed}
            onCheckedChange={(checked) => setAgreed(checked as boolean)}
            />
          <Label htmlFor="consent" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            He leído la información y acepto participar en el estudio.
          </Label>
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() => onNext({ consent: true })}
          disabled={!agreed}
        >
          Comenzar
        </Button>
      </CardFooter>
    </>
  );
}
