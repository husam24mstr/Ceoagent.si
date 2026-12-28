import { MemoResult } from "@/components/memo-result";
import { sampleMemo } from "@/lib/sample-memo";

export function SampleMemoPreview() {
  return (
    <div>
      <p className="mb-4 flex flex-wrap items-center gap-3">
        <span className="rounded-full border border-gold/60 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-gold">
          Sample memo
        </span>
        <span className="text-sm text-muted-foreground">
          Example output for “Hire now or wait?” — illustrative, not generated from your data.
        </span>
      </p>
      <MemoResult memo={sampleMemo} sample />
    </div>
  );
}
