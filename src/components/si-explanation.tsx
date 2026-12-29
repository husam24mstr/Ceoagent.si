import { Gem } from "lucide-react";

export function SiExplanation() {
  return (
    <section aria-label="Why SI, not AI" className="border-b border-border bg-surface px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold">
          <Gem className="h-4 w-4" /> Why SI, not AI?
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold sm:text-4xl">
          AI is one intelligence. SI is many, led as one.
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-7">
            <h3 className="font-semibold">AI = Artificial Intelligence</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Single models and tools — each useful, each in its own tab, each giving you one answer
              at a time. You are left coordinating them yourself.
            </p>
          </div>
          <div className="rounded-lg border border-gold/40 bg-card p-7">
            <h3 className="font-semibold text-gold">SI = Super Intelligence</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Many intelligences gathered, orchestrated and synthesized by CeoAgent into decisions
              beyond any single agent — compared where they disagree, combined where they agree, and
              returned to you as one clear call. That is the thesis behind our name:{" "}
              <span className="font-medium text-foreground">.si for Super Intelligence</span>.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          Honest framing: SI is our vision and direction, not a claim that superintelligence has
          been achieved. Today CeoAgent already gathers your SI agents in Agent Hub early access;
          full autonomy is Coming Soon.
        </p>
      </div>
    </section>
  );
}
