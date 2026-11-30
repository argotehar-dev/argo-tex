/** Dark 3D perspective grid floor, drawn purely in CSS — no images. */
export function GridFloor({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[45%] overflow-hidden ${className}`}
      style={{ perspective: "800px" }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-x-[-50%] bottom-0 h-[260%]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(99,102,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,255,0.35) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 85%)",
          maskImage: "linear-gradient(to top, black 0%, transparent 85%)",
          transform: "rotateX(60deg)",
          transformOrigin: "bottom",
        }}
      />
    </div>
  );
}
