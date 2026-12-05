export function Audience() {
  return (
    <section
      id="audience"
      aria-labelledby="audience-title"
      className="scroll-mt-20 border-t px-6 py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {"Who it's for"}
          </p>
          <h2
            id="audience-title"
            className="font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl"
          >
            Built for students
          </h2>
        </div>
        <p className="font-heading text-2xl font-medium leading-snug text-pretty md:text-3xl">
          AIML and engineering students interested in{' '}
          <span className="text-primary">practical AI tools</span> and{' '}
          <span className="text-primary">hands-on projects</span>.
        </p>
      </div>
    </section>
  )
}
