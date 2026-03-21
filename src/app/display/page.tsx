export default function DisplayPage() {
  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-foreground">Display</h1>
        <p className="text-sm text-muted mt-1">
          Customise how the Banxa widget appears to your users.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Logo */}
        <div className="bg-surface border border-border rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">Partner Logo</h2>
          <div className="flex items-center justify-center h-28 border-2 border-dashed border-border rounded-lg text-muted text-sm">
            Drop your logo here (PNG / SVG)
          </div>
          <p className="text-xs text-muted">Recommended: 200×60 px, transparent background.</p>
        </div>

        {/* Primary colour */}
        <div className="bg-surface border border-border rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">Primary Colour</h2>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-hl-green border border-border" />
            <span className="font-mono text-sm text-foreground">#1ED760</span>
          </div>
          <p className="text-xs text-muted">
            Used for buttons and interactive elements inside the widget.
          </p>
        </div>

        {/* Widget preview */}
        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Widget Preview</h2>
          <div className="flex items-center justify-center h-48 bg-background border border-border rounded-lg text-muted text-sm">
            Live widget preview — configure above to see changes
          </div>
        </div>
      </div>
    </div>
  );
}
