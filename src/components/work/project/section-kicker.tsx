/** Section kicker in the shared `NN — Label` tracked micro-caps grammar. */
export function SectionKicker({ number, label }: { number: string; label: string }) {
  return (
    <p className="flex items-center gap-2.5 font-sans text-[10px] leading-3.5 font-medium tracking-[0.18em] text-accent-solid uppercase">
      <span className="tabular-nums">{number}</span>
      <span aria-hidden="true" className="h-px w-5 bg-current opacity-70" />
      <span>{label}</span>
    </p>
  );
}
