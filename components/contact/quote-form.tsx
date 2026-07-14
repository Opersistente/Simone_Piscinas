"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Icon } from "@/components/shared/icon";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const serviceOptions = [
  { value: "piscina-fibra", label: "Piscina de Fibra" },
  { value: "piscina-alvenaria", label: "Piscina de Alvenaria" },
  { value: "spa", label: "Spa" },
  { value: "banheira", label: "Banheira de Hidromassagem" },
  { value: "tratamento-de-agua", label: "Tratamento de Água" },
  { value: "manutencao", label: "Manutenção" },
  { value: "produtos", label: "Produtos" },
  { value: "outro", label: "Outro" },
];

const quoteSchema = z.object({
  name: z.string().min(2, "Informe seu nome"),
  phone: z.string().min(8, "Informe um telefone válido"),
  city: z.string().min(2, "Informe sua cidade e bairro"),
  service: z.string().min(1, "Selecione o serviço de interesse"),
  details: z
    .string()
    .min(10, "Descreva um pouco o seu projeto (tamanho, espaço disponível, etc.)"),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { name: "", phone: "", city: "", service: "", details: "" },
  });

  function onSubmit(values: QuoteFormValues) {
    const serviceLabel =
      serviceOptions.find((option) => option.value === values.service)?.label ??
      values.service;

    const message = [
      "Olá! Vim pelo site da Simone Piscinas e gostaria de solicitar um orçamento.",
      `Nome: ${values.name}`,
      `Telefone: ${values.phone}`,
      `Cidade/Bairro: ${values.city}`,
      `Serviço de interesse: ${serviceLabel}`,
      `Detalhes do projeto: ${values.details}`,
    ].join("\n");

    window.open(buildWhatsAppLink({ message }), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nome</FormLabel>
                <FormControl>
                  <Input placeholder="Seu nome completo" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefone / WhatsApp</FormLabel>
                <FormControl>
                  <Input placeholder="(47) 90000-0000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="city"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cidade e Bairro</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Brusque - São Luiz" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Serviço de Interesse</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full" aria-label="Serviço de interesse">
                  <SelectValue placeholder="Selecione um serviço" />
                </SelectTrigger>
                <SelectContent>
                  {serviceOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="details"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Detalhes do Projeto</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Conte sobre o espaço disponível, tamanho aproximado e prazo desejado"
                  rows={5}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" variant="cta" size="lg" className="w-full">
          <Icon name="Send" aria-hidden="true" data-icon="inline-start" />
          Solicitar Orçamento pelo WhatsApp
        </Button>
        {submitted ? (
          <p className="flex items-center gap-2 text-sm text-pool-700">
            <Icon name="CheckCircle2" className="size-4" aria-hidden="true" />
            Abrindo o WhatsApp com a sua solicitação...
          </p>
        ) : null}
      </form>
    </Form>
  );
}
