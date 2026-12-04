const icons = {
  arrow: <path d="M3.5 12h16m-6-6 6 6-6 6" />,
  search: <><circle cx="10.5" cy="10.5" r="6.75" /><path d="m15.5 15.5 4.75 4.75" /></>,
  bag: <><path d="M4.5 7.75h15l1.25 13h-17.5l1.25-13Z" /><path d="M8.5 10V6a3.5 3.5 0 1 1 7 0v4" /></>,
  close: <path d="m6 6 12 12M18 6 6 18" />,
}

export default function HomeIcon({ name, className }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  )
}
