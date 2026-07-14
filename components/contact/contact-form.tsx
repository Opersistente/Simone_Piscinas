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

const subjectOptions = [
  { value: "piscinas", label: "Piscinas" },
  { value: "spas", label: "Spas e Banheiras" },
  { value: "tratamento-de-agua", label: "Tratamento de Água" },
  { value: "manutencao", label: "Manutenção" },
  { value: "produtos", label: "Produtos" },
  { value: "outro", label: "Outro assunto" },
];

const contactSchema = z.object({
  name: z.string().min(2, "Informe seu nome"),
  phone: z.string().min(8, "Informe um telefone válido"),
  subject: z.string().min(1, "Selecione um assunto"),
  message: z.string().min(10, "Conte um pouco mais sobre o que você precisa"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", subject: "", message: "" },
  });

  function onSubmit(values: ContactFormValues) {
    const subjectLabel =
      subjectOptions.find((option) => option.value === values.subject)?.label ??
      values.subject;

    const message = [
      "Olá! Vim pelo site da Simone Piscinas.",
      `Nome: ${values.name}`,
      `Telefone: ${values.phone}`,
      `Assunto: ${subjectLabel}`,
      `Mensagem: ${values.message}`,
    ].join("\n");

    window.open(buildWhatsAppLink({ message }), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Assunto</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full" aria-label="Assunto">
                  <SelectValue placeholder="Selecione um assunto" />
                </SelectTrigger>
                <SelectContent>
                  {subjectOptions.map((option) => (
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
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mensagem</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Conte um pouco sobre o que você precisa"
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
          Enviar pelo WhatsApp
        </Button>
        {submitted ? (
          <p className="flex items-center gap-2 text-sm text-pool-700">
            <Icon name="CheckCircle2" className="size-4" aria-hidden="true" />
            Abrindo o WhatsApp com a sua mensagem...
          </p>
        ) : null}
      </form>
    </Form>
  );
}
