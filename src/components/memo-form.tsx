import { useState } from "react";
import { LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  agentModes,
  audienceLabels,
  audiences,
  memoInputSchema,
  samplePrompts,
  timeHorizons,
  type MemoInput,
} from "@/lib/agent";

const emptyInput: MemoInput = {
  mode: "general-decision",
  company: "",
  audience: "founder",
  situation: "",
  numbers: "",
  horizon: "90 days",
};

export function MemoForm({
  onGenerate,
  submitLabel = "Generate my decision memo",
  showSamples = true,
}: {
  onGenerate: (input: MemoInput) => Promise<{ ok: boolean; error?: string }>;
  submitLabel?: string;
  showSamples?: boolean;
}) {
  const [input, setInput] = useState<MemoInput>(emptyInput);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const set = <K extends keyof MemoInput>(key: K, value: MemoInput[K]) =>
    setInput((current) => ({ ...current, [key]: value }));

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (loading) return;
    const parsed = memoInputSchema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the form and try again.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const result = await onGenerate(parsed.data);
      if (!result.ok)
        setError(result.error ?? "The memo could not be generated. Please try again.");
    } catch {
      setError("The memo could not be generated. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const label = "text-sm font-medium text-foreground";
  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {showSamples && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted-foreground">Try a sample:</span>
          {samplePrompts.map((sample) => (
            <Button
              key={sample.label}
              type="button"
              variant="glass"
              size="sm"
              onClick={() => setInput(sample.input)}
            >
              {sample.label}
            </Button>
          ))}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="memo-mode" className={label}>
            Agent mode
          </label>
          <select
            id="memo-mode"
            className="engine-input"
            value={input.mode}
            onChange={(e) => set("mode", e.target.value)}
          >
            {agentModes.map((mode) => (
              <option key={mode.slug} value={mode.slug}>
                {mode.title}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="memo-audience" className={label}>
            You are a
          </label>
          <select
            id="memo-audience"
            className="engine-input"
            value={input.audience}
            onChange={(e) => set("audience", e.target.value as MemoInput["audience"])}
          >
            {audiences.map((audience) => (
              <option key={audience} value={audience}>
                {audienceLabels[audience]}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="memo-horizon" className={label}>
            Time horizon
          </label>
          <select
            id="memo-horizon"
            className="engine-input"
            value={input.horizon}
            onChange={(e) => set("horizon", e.target.value as MemoInput["horizon"])}
          >
            {timeHorizons.map((horizon) => (
              <option key={horizon} value={horizon}>
                {horizon}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="memo-company" className={label}>
          Your company / context
        </label>
        <input
          id="memo-company"
          className="engine-input"
          maxLength={500}
          placeholder="e.g. B2B SaaS, 9 people, selling workflow software to operations teams"
          value={input.company}
          onChange={(e) => set("company", e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="memo-situation" className={label}>
          The decision or situation
        </label>
        <textarea
          id="memo-situation"
          className="engine-input min-h-32 resize-y"
          maxLength={4000}
          placeholder="What decision are you facing? What are the options, constraints, and what happens if you do nothing?"
          value={input.situation}
          onChange={(e) => set("situation", e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="memo-numbers" className={label}>
          Key numbers (optional, but they make the memo sharper)
        </label>
        <textarea
          id="memo-numbers"
          className="engine-input min-h-20 resize-y"
          maxLength={2000}
          placeholder="e.g. $38k MRR, 6%/month growth, $420k cash, $31k/month burn"
          value={input.numbers}
          onChange={(e) => set("numbers", e.target.value)}
        />
      </div>
      <Button type="submit" variant="premium" className="h-12" disabled={loading}>
        {loading ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
        {loading ? "Your agent is thinking…" : submitLabel}
      </Button>
      <p role={error ? "alert" : undefined} className="min-h-5 text-sm font-medium text-primary">
        {error}
      </p>
    </form>
  );
}
