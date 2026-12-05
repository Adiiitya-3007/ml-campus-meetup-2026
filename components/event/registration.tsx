export function Registration() {
  return (
    <section
      id="register"
      aria-labelledby="register-title"
      className="scroll-mt-20 px-6 pb-16 md:pb-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 rounded-3xl bg-primary p-8 text-primary-foreground md:flex-row md:items-end md:justify-between md:p-14">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/80">
            Registration
          </p>
          <h2
            id="register-title"
            className="font-heading text-3xl font-bold tracking-tight text-balance md:text-5xl"
          >
            Free entry. Register at the desk.
          </h2>
          <p className="text-lg leading-relaxed text-primary-foreground/90 text-pretty">
            Register at the seminar hall desk 15 minutes before the event starts.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-1 rounded-2xl bg-primary-foreground p-6 text-foreground">
          <p className="text-sm font-medium text-muted-foreground">Registration desk opens</p>
          <p className="font-heading text-3xl font-bold text-primary">9:45 AM</p>
          <p className="text-sm text-muted-foreground">Saturday, December 12, 2026</p>
        </div>
      </div>
    </section>
  )
}
