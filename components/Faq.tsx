import type { QA } from "@/lib/jsonld";

export default function Faq({ items, title = "Frequently asked questions" }: { items: QA[]; title?: string }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="mb-6 text-2xl font-bold text-ink">{title}</h2>
      <div className="space-y-3">
        {items.map((it) => (
          <details
            key={it.q}
            className="group rounded-lg border border-slate-200 bg-white p-4"
          >
            <summary className="cursor-pointer list-none font-semibold text-ink">
              {it.q}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
