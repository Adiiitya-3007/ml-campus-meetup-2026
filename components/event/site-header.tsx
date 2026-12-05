const links = [
  { href: '#program', label: 'Program' },
  { href: '#audience', label: "Who it's for" },
  { href: '#register', label: 'Register' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-heading text-base font-semibold tracking-tight"
        >
          <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
          AIML Meetup 2026
        </a>
        <nav aria-label="Page sections">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((link) => (
              <li key={link.href} className={link.href === '#register' ? '' : 'hidden sm:block'}>
                <a
                  href={link.href}
                  className={
                    link.href === '#register'
                      ? 'rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90'
                      : 'rounded-full px-3 py-2 text-muted-foreground transition-colors hover:text-foreground'
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
