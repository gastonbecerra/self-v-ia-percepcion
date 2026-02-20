"use client";

import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function StepResults() {
  return (
    <>
      <CardHeader className="items-center text-center">
        <CheckCircle2 className="h-16 w-16 text-green-500" />
        <CardTitle className="mt-4 text-2xl">¡Gracias por participar!</CardTitle>
        <CardDescription>
          Tus respuestas han sido enviadas de forma anónima. Tu contribución es muy valiosa para nuestra investigación.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-sm text-muted-foreground">
          Puedes cerrar esta ventana de forma segura.
        </p>
      </CardContent>
    </>
  );
}
