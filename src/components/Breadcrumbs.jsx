import Link from 'next/link'

function ChevronIcon(props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" {...props}>
      <path
        d="m6 4 4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Sticks right below the site header, because many links to component pages
// jump to a section partway down. Its bottom edge (4.75rem header + 2.25rem)
// has to stay within the `scroll-mt` set on headings in Prose.jsx.
export function Breadcrumbs({ items, current }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="sticky top-[4.75rem] z-20 -mx-4 mb-2 bg-white px-4 dark:bg-slate-900"
    >
      <ol role="list" className="flex h-9 items-center gap-2 text-sm">
        {items.map((item) => (
          <li key={item.href} className="flex flex-none items-center gap-2">
            <Link
              href={item.href}
              className="font-display font-medium text-sky-600 hover:text-sky-800 hover:underline dark:text-sky-400 dark:hover:text-sky-300"
            >
              {item.title}
            </Link>
            <ChevronIcon className="h-4 w-4 text-slate-400 dark:text-slate-500" />
          </li>
        ))}
        <li
          aria-current="page"
          className="min-w-0 truncate text-slate-500 dark:text-slate-400"
        >
          {current}
        </li>
      </ol>
    </nav>
  )
}
