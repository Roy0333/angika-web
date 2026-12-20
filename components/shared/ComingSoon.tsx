/** Temporary placeholder for pages that are built in a later development phase. */
export function ComingSoon({ phase, children }: { phase: string; children?: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
      <p className="font-medium">Coming in {phase}.</p>
      {children && <div className="mt-2 text-sm">{children}</div>}
    </div>
  );
}
