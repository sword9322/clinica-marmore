"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

const contactSchema = z.object({
  name: z.string().min(2, "Nome obrigatório"),
  company: z.string().min(1, "Empresa obrigatória"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  message: z.string().min(10, "Mensagem demasiado curta"),
});

type ContactForm = z.infer<typeof contactSchema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactForm) => {
    console.log(data);
    reset();
    alert("Mensagem enviada com sucesso. Entraremos em contacto em breve.");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="text-xs uppercase tracking-widest text-muted mb-2 block">
          Nome e apelidos *
        </label>
        <input
          {...register("name")}
          className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brass/30"
        />
        {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="text-xs uppercase tracking-widest text-muted mb-2 block">
          Empresa *
        </label>
        <input
          {...register("company")}
          className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brass/30"
        />
        {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company.message}</p>}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="text-xs uppercase tracking-widest text-muted mb-2 block">
            Email *
          </label>
          <input
            type="email"
            {...register("email")}
            className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brass/30"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest text-muted mb-2 block">
            Telefone
          </label>
          <input
            {...register("phone")}
            className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brass/30"
          />
        </div>
      </div>
      <div>
        <label className="text-xs uppercase tracking-widest text-muted mb-2 block">
          Mensagem *
        </label>
        <textarea
          rows={5}
          {...register("message")}
          className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brass/30 resize-none"
        />
        {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
      </div>
      <Button type="submit" variant="brass" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
        Enviar mensagem
      </Button>
    </form>
  );
}

export function ContactInfo() {
  const items = [
    {
      icon: MapPin,
      title: "Morada",
      content: (
        <>
          Rua dos Industriais, 29A
          <br />
          1200-685 Lisboa, Portugal
        </>
      ),
    },
    {
      icon: Phone,
      title: "Telefone",
      content: (
        <a href="tel:+351213256829" className="hover:text-brass transition-colors">
          +351 213 256 829
        </a>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <a href="mailto:geral@clinicadomarmore.pt" className="hover:text-brass transition-colors">
          geral@clinicadomarmore.pt
        </a>
      ),
    },
    {
      icon: Clock,
      title: "Horário",
      content: (
        <>
          Seg–Sex: 09:00 – 18:00
          <br />
          Sáb, Dom e feriados: Encerrado
        </>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      {items.map((item) => (
        <div key={item.title} className="flex gap-4">
          <item.icon className="h-5 w-5 text-brass shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-charcoal mb-1">{item.title}</h3>
            <p className="text-sm text-muted">{item.content}</p>
          </div>
        </div>
      ))}
      <a
        href="https://wa.me/351213256829"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm text-brass hover:text-bronze transition-colors"
      >
        <MessageCircle className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}

export function ContactMap() {
  return (
    <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-light-ivory">
      <iframe
        title="Localização Clínica do Mármore"
        src="https://maps.google.com/maps?q=38.710426,-9.1544549&z=15&output=embed"
        className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
