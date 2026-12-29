import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, KeyRound, LoaderCircle, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MemoResult } from "@/components/memo-result";
import type { Plan } from "@/lib/agent";
import {
  hubProviderMeta,
  hubProviders,
  loadConnections,
  maskKey,
  removeConnection,
  saveConnections,
  type HubAgentResult,
  type HubConnections,
  type HubMemo,
  type HubProvider,
} from "@/lib/agent-hub";
import {
  delegateToMyAgents,
  synthesizeAndSaveHubMemo,
  testAgentConnection,
} from "@/lib/agent-hub.functions";

type TestState = { status: "idle" | "testing" | "ok" | "error"; message?: string };

export function AgentHubPanel({
  onMemoSaved,
}: {
  onMemoSaved: (memo: HubMemo, reportId: string, plan: Plan, remaining: number) => void;
}) {
  const testConnection = useServerFn(testAgentConnection);
  const delegate = useServerFn(delegateToMyAgents);
  const synthesize = useServerFn(synthesizeAndSaveHubMemo);

  const [connections, setConnections] = useState<HubConnections>({});
  const [draftKeys, setDraftKeys] = useState<Partial<Record<HubProvider, string>>>({});
  const [draftModels, setDraftModels] = useState<Partial<Record<HubProvider, string>>>({});
  const [selected, setSelected] = useState<Partial<Record<HubProvider, boolean>>>({});
  const [tests, setTests] = useState<Partial<Record<HubProvider, TestState>>>({});
  const [goal, setGoal] = useState("");
  const [context, setContext] = useState("");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<HubAgentResult[]>([]);
  const [synthesizer, setSynthesizer] = useState<HubProvider | "">("");
  const [synthesizing, setSynthesizing] = useState(false);
  const [memo, setMemo] = useState<HubMemo | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loaded = loadConnections();
    setConnections(loaded);
    setSelected(Object.fromEntries(Object.keys(loaded).map((provider) => [provider, true])));
  }, []);

  function modelFor(provider: HubProvider): string {
    return (
      draftModels[provider] ??
      connections[provider]?.model ??
      hubProviderMeta[provider].defaultModel
    );
  }

  function connect(provider: HubProvider) {
    const apiKey = (draftKeys[provider] ?? "").trim();
    if (apiKey.length < 8) {
      setTests((prev) => ({
        ...prev,
        [provider]: { status: "error", message: "That key looks too short." },
      }));
      return;
    }
    const next = { ...connections, [provider]: { apiKey, model: modelFor(provider).trim() } };
    saveConnections(next);
    setConnections(next);
    setSelected((prev) => ({ ...prev, [provider]: true }));
    setDraftKeys((prev) => ({ ...prev, [provider]: "" }));
    setTests((prev) => ({ ...prev, [provider]: { status: "idle" } }));
  }

  function disconnect(provider: HubProvider) {
    setConnections(removeConnection(connections, provider));
    setSelected((prev) => ({ ...prev, [provider]: false }));
    setTests((prev) => ({ ...prev, [provider]: { status: "idle" } }));
  }

  function updateModel(provider: HubProvider, model: string) {
    setDraftModels((prev) => ({ ...prev, [provider]: model }));
    const existing = connections[provider];
    if (existing && model.trim()) {
      const next = { ...connections, [provider]: { ...existing, model: model.trim() } };
      saveConnections(next);
      setConnections(next);
    }
  }

  async function runTest(provider: HubProvider) {
    const connection = connections[provider];
    if (!connection) return;
    setTests((prev) => ({ ...prev, [provider]: { status: "testing" } }));
    try {
      const result = await testConnection({
        data: { provider, apiKey: connection.apiKey, model: modelFor(provider).trim() },
      });
      setTests((prev) => ({
        ...prev,
        [provider]: result.ok
          ? { status: "ok", message: "Connection works." }
          : { status: "error", message: result.error },
      }));
    } catch {
      setTests((prev) => ({
        ...prev,
        [provider]: { status: "error", message: "Test failed. Please try again." },
      }));
    }
  }

  const selectedAgents = hubProviders
    .filter((provider) => connections[provider] && selected[provider])
    .map((provider) => ({
      provider,
      apiKey: connections[provider]!.apiKey,
      model: modelFor(provider).trim(),
    }));

  async function runDelegate() {
    setError("");
    setMemo(null);
    setResults([]);
    if (goal.trim().length < 20) {
      setError("Describe the goal or decision in at least 20 characters.");
      return;
    }
    if (selectedAgents.length === 0) {
      setError("Connect and select at least one agent first.");
      return;
    }
    setRunning(true);
    try {
      const result = await delegate({
        data: { goal: goal.trim(), context: context.trim(), agents: selectedAgents },
      });
      setResults(result.results);
      const firstOk = result.results.find((entry) => entry.ok);
      if (firstOk) setSynthesizer(firstOk.provider);
      if (!firstOk) setError("None of your agents answered. Check the errors above and retry.");
    } catch {
      setError("Delegation failed. Please try again.");
    } finally {
      setRunning(false);
    }
  }

  async function runSynthesize() {
    setError("");
    const answers = results.flatMap((entry) =>
      entry.ok ? [{ provider: entry.provider, model: entry.model, answer: entry.answer }] : [],
    );
    const synthConnection = synthesizer ? connections[synthesizer] : undefined;
    if (!synthesizer || !synthConnection || answers.length === 0) {
      setError("Pick a connected agent to synthesize the memo.");
      return;
    }
    setSynthesizing(true);
    try {
      const result = await synthesize({
        data: {
          goal: goal.trim(),
          context: context.trim(),
          synthesizer: {
            provider: synthesizer,
            apiKey: synthConnection.apiKey,
            model: modelFor(synthesizer).trim(),
          },
          answers,
        },
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMemo(result.memo);
      onMemoSaved(result.memo, result.reportId, result.plan, result.remaining);
    } catch {
      setError("Synthesis failed. Please try again.");
    } finally {
      setSynthesizing(false);
    }
  }

  return (
    <section aria-labelledby="agent-hub" className="mt-14">
      <p className="text-xs font-semibold uppercase text-primary">Agent Hub · early access</p>
      <h2 id="agent-hub" className="mt-3 text-2xl font-semibold sm:text-3xl">
        Delegate to your agents. Get one decision.
      </h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
        Connect the models you already pay for with your own API keys, delegate one goal to all of
        them at once, compare their answers, and let CeoAgent synthesize a single decision memo —
        including where your agents disagreed.
      </p>
      <p className="mt-3 flex max-w-3xl items-start gap-2 rounded-lg border border-border bg-surface p-4 text-sm leading-relaxed text-muted-foreground">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <span>
          Your keys stay on this device (browser storage only) and are never saved in our database.
          Each request sends your key over HTTPS to your provider through CeoAgent; usage is billed
          by your provider on your key. Remove a key any time below.
        </span>
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {hubProviders.map((provider) => {
          const meta = hubProviderMeta[provider];
          const connection = connections[provider];
          const test = tests[provider] ?? { status: "idle" as const };
          return (
            <div key={provider} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{meta.agentName}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {connection ? (
                      <>Connected · key {maskKey(connection.apiKey)}</>
                    ) : (
                      <>
                        {meta.keyHint} ·{" "}
                        <a
                          className="text-primary underline"
                          href={meta.keyUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Get a key
                        </a>
                      </>
                    )}
                  </p>
                </div>
                {connection && (
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={Boolean(selected[provider])}
                      onChange={(event) =>
                        setSelected((prev) => ({ ...prev, [provider]: event.target.checked }))
                      }
                    />
                    Delegate
                  </label>
                )}
              </div>

              <label className="mt-4 block text-xs font-semibold uppercase text-muted-foreground">
                Model
                <input
                  className="glass-input mt-1.5 w-full rounded-md px-3 py-2 text-sm normal-case"
                  value={modelFor(provider)}
                  onChange={(event) => updateModel(provider, event.target.value)}
                  aria-label={`${meta.label} model`}
                />
              </label>

              {!connection && (
                <div className="mt-3 flex gap-2">
                  <input
                    type="password"
                    autoComplete="off"
                    className="glass-input min-w-0 flex-1 rounded-md px-3 py-2 text-sm"
                    placeholder={`${meta.label} API key`}
                    value={draftKeys[provider] ?? ""}
                    onChange={(event) =>
                      setDraftKeys((prev) => ({ ...prev, [provider]: event.target.value }))
                    }
                    aria-label={`${meta.label} API key`}
                  />
                  <Button type="button" variant="glass" onClick={() => connect(provider)}>
                    <KeyRound /> Connect
                  </Button>
                </div>
              )}

              {connection && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="glass"
                    size="sm"
                    disabled={test.status === "testing"}
                    onClick={() => void runTest(provider)}
                  >
                    {test.status === "testing" ? (
                      <LoaderCircle className="animate-spin" />
                    ) : (
                      <Check />
                    )}
                    Test connection
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => disconnect(provider)}
                  >
                    <Trash2 /> Remove key
                  </Button>
                </div>
              )}
              {test.message && (
                <p
                  role={test.status === "error" ? "alert" : "status"}
                  className={`mt-3 text-sm ${test.status === "error" ? "text-gold" : "text-primary"}`}
                >
                  {test.message}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 rounded-lg border border-border bg-card p-5 sm:p-6">
        <label className="block text-sm font-semibold">
          Goal / decision to delegate
          <textarea
            className="glass-input mt-2 min-h-28 w-full rounded-md px-3 py-2 text-sm font-normal"
            placeholder="e.g. Should we raise prices 20% now or wait until churn stabilises? Give me your recommendation and next actions."
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
          />
        </label>
        <label className="mt-4 block text-sm font-semibold">
          Context / numbers <span className="font-normal text-muted-foreground">(optional)</span>
          <textarea
            className="glass-input mt-2 min-h-20 w-full rounded-md px-3 py-2 text-sm font-normal"
            placeholder="Company, revenue, team, constraints…"
            value={context}
            onChange={(event) => setContext(event.target.value)}
          />
        </label>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="premium"
            className="h-12 px-6"
            disabled={running || selectedAgents.length === 0}
            onClick={() => void runDelegate()}
          >
            {running ? <LoaderCircle className="animate-spin" /> : null}
            {running
              ? "Your agents are working…"
              : `Delegate to ${selectedAgents.length || ""} agent${selectedAgents.length === 1 ? "" : "s"}`}
          </Button>
          <p className="text-xs text-muted-foreground">
            This calls {selectedAgents.length} model{selectedAgents.length === 1 ? "" : "s"} on your
            own keys.
          </p>
        </div>
        {error && (
          <p role="alert" className="mt-4 text-sm text-gold">
            {error}
          </p>
        )}
      </div>

      {results.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold">What your agents said</h3>
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {results.map((entry) => (
              <article
                key={entry.provider}
                className="rounded-lg border border-border bg-surface p-5"
              >
                <p className="text-sm font-semibold">
                  {hubProviderMeta[entry.provider].agentName}
                  <span className="ml-2 font-normal text-muted-foreground">
                    {entry.model} · {(entry.latencyMs / 1000).toFixed(1)}s
                  </span>
                </p>
                {entry.ok ? (
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
                    {entry.answer}
                  </p>
                ) : (
                  <p role="alert" className="mt-3 text-sm text-gold">
                    {entry.error}
                  </p>
                )}
              </article>
            ))}
          </div>

          {results.some((entry) => entry.ok) && (
            <div className="mt-6 flex flex-wrap items-end gap-3">
              <label className="block text-sm font-semibold">
                Synthesize with
                <select
                  className="glass-input mt-1.5 block rounded-md px-3 py-2 text-sm font-normal"
                  value={synthesizer}
                  onChange={(event) => setSynthesizer(event.target.value as HubProvider)}
                >
                  {results
                    .filter((entry) => entry.ok)
                    .map((entry) => (
                      <option key={entry.provider} value={entry.provider}>
                        {hubProviderMeta[entry.provider].agentName}
                      </option>
                    ))}
                </select>
              </label>
              <Button
                type="button"
                variant="premium"
                className="h-11 px-5"
                disabled={synthesizing}
                onClick={() => void runSynthesize()}
              >
                {synthesizing ? <LoaderCircle className="animate-spin" /> : null}
                {synthesizing ? "Synthesizing…" : "Synthesize decision memo"}
              </Button>
              <p className="text-xs text-muted-foreground">
                Counts as one memo on your plan and is saved to your reports.
              </p>
            </div>
          )}
        </div>
      )}

      {memo && (
        <div className="mt-8">
          <MemoResult memo={memo} />
        </div>
      )}
    </section>
  );
}
