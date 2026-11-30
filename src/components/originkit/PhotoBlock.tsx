/** Neutral gradient stand-in for a photo, used until real photography is dropped in. */
export function PhotoBlock({
  className = "",
  tone = "cool",
}: {
  className?: string;
  tone?: "cool" | "warm" | "mono";
}) {
  const gradients: Record<string, string> = {
    cool: "linear-gradient(155deg,#1b2140,#0a0b12 60%,#2927e4)",
    warm: "linear-gradient(155deg,#2a2a2a,#0a0a0a 60%,#3d3dff)",
    mono: "linear-gradient(155deg,#2c2c2c,#0a0a0a)",
  };
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: gradients[tone] }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 30% 20%, rgba(255,255,255,0.12), transparent 70%)",
        }}
      />
    </div>
  );
}
