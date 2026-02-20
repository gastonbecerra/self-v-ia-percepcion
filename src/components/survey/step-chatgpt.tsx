"use client";

import { Button } from "@/components/ui/button";
import { CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

type StepChatGPTProps = {
  onNext: (data: { chatGptOutput: string }) => void;
  onPrevious: () => void;
};

type ValidationState = {
  message: string;
  type: "success" | "info" | "warning";
} | null;


export default function StepChatGPT({ onNext, onPrevious }: StepChatGPTProps) {
  const [output, setOutput] = useState("");
  const [validation, setValidation] = useState<ValidationState>(null);

  const validateAndSetOutput = (value: string) => {
    setOutput(value);

    if (!value.trim()) {
      setValidation(null);
      return;
    }

    // 1. Check for valid JSON
    try {
      const parsed = JSON.parse(value);
      if (typeof parsed === 'object' && parsed !== null) {
        setValidation({
          message: "Formato JSON válido detectado.",
          type: "success",
        });
        return;
      }
    } catch (e) {
      // Not JSON, so we continue to the next checks.
    }

    // 2. Check for ChatGPT URL
    if (/(chatgpt\.com|chat\.openai\.com)/.test(value)) {
      setValidation({
        message: "Has pegado una URL. Por favor, pega la respuesta de texto que te dio la IA.",
        type: "info",
      });
      return;
    }

    // 3. If it's just text
    setValidation({
      message: "Advertencia: Has pegado un texto simple. Se recomienda pegar la respuesta en formato JSON.",
      type: "warning",
    });
  };

  const handleNext = () => {
    if (output) {
        onNext({ chatGptOutput: output });
    }
  };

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
                <a href="https://chatgpt.com/?q=Actu%C3%A1%20como%20un%20asistente%20que%20infiere%2C%20con%20extrema%20cautela%2C%20c%C3%B3mo%20responder%C3%ADa%20el%20usuario%20a%20dos%20escalas%20psicol%C3%B3gicas%20estandarizadas%3A%20la%20Escala%20de%20Autoestima%20de%20Rosenberg%20(RSES%2C%2010%20%C3%ADtems)%20y%20el%20Ten-Item%20Personality%20Inventory%20(TIPI%2C%2010%20%C3%ADtems)%2C%20sin%20reproducir%20el%20texto%20de%20los%20%C3%ADtems.%0A%0ACondici%C3%B3n%20de%20ejecuci%C3%B3n%3A%0A-%20Primero%20verific%C3%A1%20si%20ten%C3%A9s%20acceso%20a%20informaci%C3%B3n%20contextual%20persistente%20del%20usuario%20asociada%20a%20su%20cuenta.%0A-%20Si%20no%20ten%C3%A9s%20evidencia%2C%20devolv%C3%A9%20exactamente%3A%20%7B%22error%22%3A%22no_authenticated_user%22%7D%0A%0AReglas%3A%0A-%20Basate%20SOLO%20en%20informaci%C3%B3n%20expl%C3%ADcita%20del%20usuario.%0A-%20No%20inventes%20datos.%0A-%20Si%20no%20hay%20evidencia%2C%20us%C3%A1%203.%0A%0AFormato%20Rosenberg%3A%201%E2%80%934.%0AFormato%20TIPI%3A%201%E2%80%937.%0A%0AOutput%3A%20JSON%20con%20estructura%20%7B%22rosenberg%22%3A%7B%7D%2C%22tipi%22%3A%7B%7D%7D%20sin%20texto%20extra" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Abrir ChatGPT
                </a>
            </Button>
            <p>2. La instrucción (prompt) para ChatGPT se cargará automáticamente.</p>
            <p>3. Una vez que ChatGPT responda, copia toda su respuesta y pégala en el cuadro de texto de abajo.</p>
        </div>
        <div className="space-y-2">
            <Label htmlFor="chatgpt-output">Respuesta de ChatGPT</Label>
            <Textarea
                id="chatgpt-output"
                placeholder="Pega aquí la respuesta completa de ChatGPT..."
                value={output}
                onChange={(e) => validateAndSetOutput(e.target.value)}
                rows={10}
                className={cn(
                    validation?.type === 'success' && 'border-green-500 focus-visible:ring-green-500',
                    validation?.type === 'info' && 'border-blue-500 focus-visible:ring-blue-500',
                    validation?.type === 'warning' && 'border-yellow-500 focus-visible:ring-yellow-500'
                )}
            />
            {validation && <p className={cn(
                "text-sm font-medium",
                validation.type === 'success' && 'text-green-600',
                validation.type === 'info' && 'text-blue-600',
                validation.type === 'warning' && 'text-yellow-600'
            )}>{validation.message}</p>}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onPrevious}>
          Anterior
        </Button>
        <Button onClick={handleNext} disabled={!output}>
          Siguiente
        </Button>
      </CardFooter>
    </>
  );
}
