"use client";

import { Building2, MessageCircle, Target, User } from "lucide-react";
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
      <div className="rounded-2xl border border-[#3d3dff]/30 bg-[#3d3dff]/5 p-8 text-center">
        <p className="text-xl font-semibold text-[#8b8dff]">Recibido</p>
        <p className="mt-2 text-sm text-white/60">
          Te escribimos por WhatsApp en menos de un día hábil.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:grid-cols-2 sm:p-8"
    >
      <Field label="Nombre" name="nombre" icon={User} />
      <Field label="Negocio" name="negocio" icon={Building2} />
      <Field label="WhatsApp" name="whatsapp" type="tel" icon={MessageCircle} />
      <Field label="Objetivo principal" name="objetivo" icon={Target} />
      <button
        type="submit"
        disabled={status === "sending"}
        className="col-span-full mt-2 rounded-full bg-[#3d3dff] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#6366ff] disabled:opacity-60"
      >
        {status === "sending" ? "Enviando…" : "Quiero mi diagnóstico gratis"}
      </button>
      {status === "error" && (
        <p className="col-span-full text-sm text-[#ff6b6b]">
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
  icon: Icon,
}: {
  label: string;
  name: string;
  type?: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <label className="block text-left">
      <span className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-white/40">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </span>
      <input
        required
        type={type}
        name={name}
        className="w-full border-0 border-b border-white/20 bg-transparent py-2 text-white outline-none transition-colors placeholder:text-white/30 focus:border-[#6366ff]"
      />
    </label>
  );
}
