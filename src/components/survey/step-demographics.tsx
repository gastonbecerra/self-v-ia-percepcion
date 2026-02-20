"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { countries, educationLevels, genders } from "@/lib/countries";
import { Label } from "@/components/ui/label";

const formSchema = z.object({
  age: z.coerce.number().int().min(18, { message: "Debes ser mayor de 18 años." }).max(99).optional().or(z.literal('')),
  gender: z.string().optional(),
  education: z.string().optional(),
  country: z.string().optional(),
});

export type DemographicsData = z.infer<typeof formSchema>;

type StepDemographicsProps = {
  formData: Record<string, unknown>;
  onNext: (data: DemographicsData) => void;
  onPrevious: () => void;
};

export default function StepDemographics({ formData, onNext, onPrevious }: StepDemographicsProps) {
  const form = useForm<DemographicsData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      age: undefined,
      gender: "",
      education: "",
      country: "",
    },
  });
  
  const watchedValues = form.watch();
  const combinedData = { ...formData, demographics: watchedValues };


  function onSubmit(values: DemographicsData) {
    const processedValues = {
        ...values,
        age: values.age ? Number(values.age) : null,
    };
    onNext(processedValues as DemographicsData);
  }

  return (
    <>
      <CardHeader>
        <CardTitle>Información demográfica</CardTitle>
        <CardDescription>
          Esta información es anónima y nos ayuda a contextualizar los resultados. Es opcional.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form id="demographics-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="age"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Edad</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Ej: 25" {...field} onChange={e => field.onChange(e.target.value === '' ? '' : parseInt(e.target.value, 10))}/>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Género</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona tu género" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {genders.map((gender) => (
                        <SelectItem key={gender.value} value={gender.value}>{gender.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="education"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nivel Educativo</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona tu nivel educativo" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                       {educationLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>{level.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>País de Residencia</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona tu país" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.value} value={country.value}>{country.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
        <div className="mt-8 space-y-2">
            <Label>Revisa la información a enviar:</Label>
            <pre className="w-full text-xs p-4 rounded-md bg-muted text-muted-foreground overflow-x-auto max-h-48">
                <code>
                    {JSON.stringify(combinedData, null, 2)}
                </code>
            </pre>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onPrevious}>Anterior</Button>
        <Button type="submit" form="demographics-form">Finalizar y Enviar</Button>
      </CardFooter>
    </>
  );
}
