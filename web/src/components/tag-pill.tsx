export function TagPill({label}: {label: string}) {
  return (
    <span className="inline-flex items-center rounded-full border border-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700">
      {label}
    </span>
  )
}

