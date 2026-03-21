export default function StylePage() {
  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-foreground">Style</h1>
        <p className="text-sm text-muted mt-1">
          Fine-tune typography, border radius, and colour palette for the checkout widget.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-border rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">Colour Scheme</h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Background', color: '#0E111A' },
              { label: 'Surface', color: '#161B27' },
              { label: 'Accent', color: '#1ED760' },
            ].map(({ label, color }) => (
              <div key={label} className="space-y-2">
                <div className="h-10 rounded-lg border border-border" style={{ backgroundColor: color }} />
                <p className="text-xs text-muted text-center">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-xl p-5 space-y-4">
          <h2 className="text-sm font-semibold text-foreground">Border Radius</h2>
          <div className="flex items-center gap-4">
            {['4px', '8px', '12px', '16px'].map((r) => (
              <div key={r} className="flex flex-col items-center gap-2">
                <div
                  className="w-12 h-12 bg-hl-green/10 border border-hl-green/30"
                  style={{ borderRadius: r }}
                />
                <span className="text-xs text-muted">{r}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 bg-surface border border-border rounded-xl p-5 space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Styled Widget Preview</h2>
          <div className="flex items-center justify-center h-48 bg-background border border-border rounded-lg text-muted text-sm">
            Style preview — apply a preset to see changes
          </div>
        </div>
      </div>
    </div>
  );
}
