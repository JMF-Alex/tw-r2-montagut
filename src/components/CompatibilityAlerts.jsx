const SEVERITY_STYLES = {
  error: {
    box: 'border-red-200 bg-red-50 text-red-800',
    icon: 'bg-red-600',
    symbol: '!',
  },
  warning: {
    box: 'border-amber-200 bg-amber-50 text-amber-800',
    icon: 'bg-amber-500',
    symbol: '!',
  },
  success: {
    box: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    icon: 'bg-emerald-600',
    symbol: '✓',
  },
}

function CompatibilityAlerts({ issues }) {
  if (issues.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-200 px-3 py-2 text-xs text-slate-400">
        Select a processor, motherboard and power supply to check compatibility.
      </p>
    )
  }

  return (
    <ul className="space-y-2">
      {issues.map((issue) => {
        const styles = SEVERITY_STYLES[issue.severity]
        return (
          <li
            key={issue.id}
            role={issue.severity === 'success' ? 'status' : 'alert'}
            className={`flex items-start gap-2 rounded-lg border px-3 py-2 text-xs ${styles.box}`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white ${styles.icon}`}
            >
              {styles.symbol}
            </span>
            <span>{issue.message}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default CompatibilityAlerts
