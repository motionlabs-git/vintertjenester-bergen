"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { useState } from "react";
import { ContactFormSchema, type ContactFormData } from "@/lib/schemas/contact";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: { address: null },
  });

  async function onSubmit(data: ContactFormData) {
    setStatus("sending");
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: data.name,
          email: data.email,
          phone: data.phone ?? "",
          address: data.address ?? "",
          message: data.message,
        },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      );
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  const inputClass = (hasError: boolean) =>
    `w-full bg-white border rounded-lg px-4 py-2.5 text-[#1A1A1A] placeholder-[#6B6B6B]/50 focus:outline-none focus:ring-1 transition-colors text-sm ${
      hasError
        ? "border-red-400 focus:border-red-400 focus:ring-red-200"
        : "border-[#D4CFC6] focus:border-[#1C3A5F] focus:ring-[#1C3A5F]"
    }`;

  return (
    <div className="bg-[#F5F0E8] border border-[#D4CFC6] rounded-xl p-8">
      <h2 className="font-serif text-xl font-bold text-[#1A1A1A] mb-6">
        Send oss en melding
      </h2>

      {status === "success" && (
        <div className="mb-6 p-4 rounded-lg bg-[#D6EAF8] border border-[#1C3A5F]/20 text-[#1C3A5F] text-sm font-medium">
          Takk! Vi har mottatt meldingen din og tar kontakt snarest.
        </div>
      )}
      {status === "error" && (
        <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          Noe gikk galt. Prøv igjen eller ring oss på 48 414 414.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Navn + Telefon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
              Navn *
            </label>
            <input
              {...register("name")}
              id="name"
              type="text"
              placeholder="Ditt navn"
              className={inputClass(!!errors.name)}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
              Telefon
            </label>
            <input
              {...register("phone")}
              id="phone"
              type="tel"
              placeholder="48 414 414"
              className={inputClass(!!errors.phone)}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
            )}
          </div>
        </div>

        {/* E-post */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
            E-post *
          </label>
          <input
            {...register("email")}
            id="email"
            type="email"
            placeholder="din@epost.no"
            className={inputClass(!!errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Adresse */}
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
            Adresse <span className="text-[#6B6B6B] font-normal">(valgfri)</span>
          </label>
          <input
            {...register("address")}
            id="address"
            type="text"
            placeholder="Gateadresse, postnummer Bergen"
            className={inputClass(!!errors.address)}
          />
        </div>

        {/* Melding */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">
            Melding *
          </label>
          <textarea
            {...register("message")}
            id="message"
            rows={5}
            placeholder="Beskriv ditt behov – areal, type eiendom, ønsket tjeneste..."
            className={inputClass(!!errors.message) + " resize-none"}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full bg-[#1C3A5F] hover:bg-[#2A4D7A] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors text-sm"
        >
          {status === "sending" ? "Sender..." : "Send melding"}
        </button>
      </form>
    </div>
  );
}
