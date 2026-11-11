import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Cpu, LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Engine } from "@/lib/engines";
import { generateRecommendation } from "@/lib/recommendation.functions";

export function StrategicAdvisor({ engine }: { engine: Engine }) {
  const run = useServerFn(generateRecommendation);
  const [scenario, setScenario] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (loading) return;
    if (scenario.trim().length < 10) { setError("Describe your scenario in at least 10 characters."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await run({ data: { slug: engine.slug, scenario } });
      if ("error" in res) setError(res.error); else setResult(res.text);
    } catch { setError("The recommendation could not be generated. Please try again."); }
    finally { setLoading(false); }
  }
  return <section className="border-t border-border py-14" aria-labelledby="advisor-title">
    <p className="text-xs font-medium uppercase text-primary">Live SI advisor</p>
    <h2 id="advisor-title" className="mt-3 text-2xl font-semibold sm:text-3xl">Your scenario, your recommendation.</h2>
    <p className="mt-3 max-w-2xl text-sm text-muted-foreground">Describe a real strategic situation. The {engine.title} engine returns an executive recommendation in seconds.</p>
    <div className="mt-6 grid gap-6 rounded-lg border border-border bg-surface p-5 sm:p-7 md:grid-cols-2">
      <form onSubmit={submit} className="flex flex-col gap-4">
        <label htmlFor="advisor-scenario" className="text-xs font-medium text-muted-foreground">Strategic scenario</label>
        <textarea id="advisor-scenario" className="engine-input min-h-40 resize-y" maxLength={2000} placeholder="e.g. We're a $4M ARR B2B SaaS with 14 months runway, considering expansion into the EU..." value={scenario} onChange={e => setScenario(e.target.value)} disabled={loading} />
        <Button type="submit" variant="premium" className="h-12" disabled={loading}>{loading ? <LoaderCircle className="animate-spin" /> : <Sparkles />}{loading ? "Generating recommendation" : "Generate Recommendation"}</Button>
        <p role={error ? "alert" : undefined} className="min-h-5 text-sm text-gold">{error}</p>
      </form>
      <div className="min-h-60 rounded-md border border-border bg-background p-5" aria-live="polite" aria-busy={loading}>
        <h3 className="flex items-center gap-2 text-sm font-semibold"><Cpu className="h-4 w-4 text-primary" /> Executive recommendation</h3>
        {result ? <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{result}</p> : <p className="mt-4 text-sm text-muted-foreground">{loading ? "Analyzing your scenario..." : "Your recommendation will appear here."}</p>}
        {result && <p className="mt-4 text-[11px] uppercase text-muted-foreground">Generated guidance · not financial advice</p>}
      </div>
    </div>
  </section>;
}
