"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const payload = {
      nombre: form.get("nombre"),
      negocio: form.get("negocio"),
      whatsapp: form.get("whatsapp"),
      objetivo: form.get("objetivo"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("sent");
      formEl.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-[#F4F3EF]/20 bg-[#F4F3EF]/5 p-8 text-center">
        <p className="font-[family-name:var(--font-display)] text-xl uppercase tracking-tight text-[#F4F3EF]">
          Recibido
        </p>
        <p className="mt-2 text-sm text-[#C9C7BE]">
          Te escribimos por WhatsApp en menos de un día hábil.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <Field label="Nombre" name="nombre" />
      <Field label="Negocio" name="negocio" />
      <Field label="WhatsApp" name="whatsapp" type="tel" />
      <Field label="Objetivo principal" name="objetivo" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="col-span-full mt-2 border border-[#F4F3EF] bg-[#F4F3EF] px-8 py-4 text-sm font-semibold uppercase tracking-wide text-[#0E0E0E] transition-colors hover:bg-transparent hover:text-[#F4F3EF] disabled:opacity-60"
      >
        {status === "sending" ? "Enviando…" : "Quiero mi diagnóstico gratis"}
      </button>
      {status === "error" && (
        <p className="col-span-full text-sm text-[#E8604C]">
          No se pudo enviar. Escríbenos directo por WhatsApp.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="block text-left">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-[#8A897F]">
        {label}
      </span>
      <input
        required
        type={type}
        name={name}
        className="w-full border-0 border-b border-[#F4F3EF]/30 bg-transparent py-2 text-[#F4F3EF] outline-none transition-colors placeholder:text-[#6B6B66] focus:border-[#F4F3EF]"
      />
    </label>
  );
}
