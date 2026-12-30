/** A short list of facts, one per line. Reads the same with or without styling. */
export function Facts({ title, items }: { title: string; items: Array<{ k: string; v: React.ReactNode }> }) {
  return (
    <section>
      <h2 className="type-display font-heading text-[clamp(1.8rem,4.5vw,2.6rem)] text-ink">{title}</h2>
      <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
        {items.map((i) => (
          <div key={i.k} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
            <dt className="text-sm text-ink/65">{i.k}</dt>
            <dd className="text-base leading-relaxed text-ink">{i.v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
