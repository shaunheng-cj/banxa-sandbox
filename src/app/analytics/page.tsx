export default function AnalyticsPage() {
  const metrics = [
    { label: 'Total Volume', value: '$24,810', sub: '+12% this month' },
    { label: 'Total Orders', value: '183', sub: '+8% this month' },
    { label: 'Conversion Rate', value: '68.4%', sub: '+2.1 pp this month' },
    { label: 'Avg. Order Value', value: '$135.58', sub: 'vs $128.40 last month' },
  ];

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted mt-1">
          Order performance metrics for your sandbox environment.
        </p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {metrics.map(({ label, value, sub }) => (
          <div key={label} className="bg-surface border border-border rounded-xl p-5">
            <p className="text-xs text-muted font-medium">{label}</p>
            <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
            <p className="text-xs text-hl-green mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Chart placeholder */}
      <div className="bg-surface border border-border rounded-xl p-5 space-y-3">
        <h2 className="text-sm font-semibold text-foreground">Order Volume Over Time</h2>
        <div className="flex items-end justify-around h-40 border-b border-border gap-1 pb-2">
          {[40, 65, 30, 80, 55, 90, 70, 45, 85, 60, 95, 50].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-hl-green/20 hover:bg-hl-green/40 rounded-t transition-colors"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-muted px-1">
          <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
          <span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span>
          <span>Nov</span><span>Dec</span>
        </div>
      </div>
    </div>
  );
}
