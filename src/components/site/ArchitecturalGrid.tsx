// Fixed 4-column reference grid, visible behind every section from Hero to
// Footer, so cards and headlines read as aligned to one underlying system
// rather than floating independently per section.
export function ArchitecturalGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1]">
      <div className="mx-auto grid h-full max-w-[1300px] grid-cols-4 px-6 sm:px-12">
        <div className="border-r border-white/[0.05]" />
        <div className="border-r border-white/[0.05]" />
        <div className="border-r border-white/[0.05]" />
        <div />
      </div>
    </div>
  );
}
