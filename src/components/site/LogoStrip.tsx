const MARKS = ["Marca Uno", "Marca Dos", "Marca Tres", "Marca Cuatro", "Marca Cinco", "Marca Seis"];

export function LogoStrip() {
  return (
    <div className="border-t border-white/10 py-14">
      <p className="mb-10 text-center font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.2em] text-white/40">
        [ Respaldado por negocios que ya automatizan su atención ]
      </p>
      <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-50 grayscale">
        {MARKS.map((mark) => (
          <span key={mark} className="font-[family-name:var(--font-serif)] text-xl italic text-white">
            {mark}
          </span>
        ))}
      </div>
    </div>
  );
}
