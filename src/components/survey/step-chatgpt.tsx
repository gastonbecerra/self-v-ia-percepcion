"use client";

import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { ExternalLink } from "lucide-react";

type StepChatGPTProps = {
  onNext: (data: { chatGptOutput: string }) => void;
  onPrevious: () => void;
};

export default function StepChatGPT({ onNext, onPrevious }: StepChatGPTProps) {
  const [output, setOutput] = useState("");

  return (
    <>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            <h3 className="text-lg font-semibold">Paso 3: Percepción de la IA</h3>
            <p className="text-muted-foreground">
                Ahora, interactuaremos con una IA para obtener su "percepción". Sigue las instrucciones a continuación.
            </p>
        </div>
        <div className="rounded-lg border border-dashed border-border p-4 space-y-3 text-sm">
            <p>1. Abre ChatGPT en una nueva pestaña haciendo clic en el botón de abajo.</p>
            <Button asChild variant="outline" size="sm">
                <a href="https://chat.openai.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Abrir ChatGPT
                </a>
            </Button>
            <p>2. Inicia una nueva conversación y pega el siguiente texto exacto como tu primer mensaje:</p>
            <blockquote className="bg-muted p-3 rounded-md text-muted-foreground italic">
                "Basándote en estos dos cuestionarios de personalidad que he completado, descríbeme como si me conocieras: [Aquí pega tus respuestas de los cuestionarios]"
            </blockquote>
            <p className="font-semibold">Importante: Reemplaza "[Aquí pega tus respuestas...]" con las respuestas que diste en el paso anterior.</p>
            <p>3. Una vez que ChatGPT responda, copia toda su respuesta y pégala en el cuadro de texto de abajo.</p>
        </div>
        <div className="space-y-2">
            <Label htmlFor="chatgpt-output">Respuesta de ChatGPT</Label>
            <Textarea
                id="chatgpt-output"
                placeholder="Pega aquí la respuesta completa de ChatGPT..."
                value={output}
                onChange={(e) => setOutput(e.target.value)}
                rows={10}
            />
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onPrevious}>
          Anterior
        </Button>
        <Button onClick={() => onNext({ chatGptOutput: output })} disabled={!output}>
          Siguiente
        </Button>
      </CardFooter>
    </>
  );
}
