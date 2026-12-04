import Link from 'next/link'

export function ComponentGrid({ children }) {
  return (
    <div className="not-prose my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {children}
    </div>
  )
}

function Badge({ icon, label }) {
  return (
    <span
      title={label}
      className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-sm dark:bg-slate-800"
    >
      <span aria-hidden="true">{icon}</span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

export function ComponentCard({ title, description, href, auto, exclusive }) {
  return (
    <div className="group relative rounded-xl border border-slate-200 dark:border-slate-800">
      <div className="absolute -inset-px rounded-xl border-2 border-transparent opacity-0 [background:linear-gradient(var(--quick-links-hover-bg,theme(colors.sky.50)),var(--quick-links-hover-bg,theme(colors.sky.50)))_padding-box,linear-gradient(to_top,theme(colors.indigo.400),theme(colors.cyan.400),theme(colors.sky.500))_border-box] group-hover:opacity-100 dark:[--quick-links-hover-bg:theme(colors.slate.800)]" />
      <div className="relative overflow-hidden rounded-xl p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base text-slate-900 dark:text-white">
            <Link href={href}>
              <span className="absolute -inset-px rounded-xl" />
              {title}
            </Link>
          </h3>
          {(auto || exclusive) && (
            <div className="flex shrink-0 gap-1.5">
              {auto && <Badge icon="⚡" label="Works automatically" />}
              {exclusive && <Badge icon="⭐" label="Only in ENgrid" />}
            </div>
          )}
        </div>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-400">
          {description}
        </p>
      </div>
    </div>
  )
}
