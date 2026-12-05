import { CalendarDays, Clock, MapPin } from 'lucide-react'

const facts = [
  { icon: CalendarDays, label: 'Date', value: 'Saturday, December 12, 2026' },
  { icon: Clock, label: 'Time', value: '10:00 AM to 2:00 PM' },
  {
    icon: MapPin,
    label: 'Venue',
    value: 'Sanjivani University Seminar Hall, Kopargaon',
  },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="event-title" className="px-6 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-6">
          <p className="animate-rise inline-flex w-fit items-center rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">
            Free entry
          </p>
          <h1
            id="event-title"
            className="animate-rise max-w-4xl font-heading text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl lg:text-7xl [animation-delay:80ms]"
          >
            Sanjivani AIML <span className="text-primary">Campus Meetup</span> 2026
          </h1>
          <p className="animate-rise font-heading text-xl font-semibold text-primary md:text-2xl [animation-delay:120ms]">
            open to all Sanjivani University students
          </p>
          <p className="animate-rise max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty [animation-delay:160ms]">
            For AIML and engineering students interested in practical AI tools and hands-on
            projects.
          </p>
          <div className="animate-rise flex flex-wrap items-center gap-3 [animation-delay:240ms]">
            <a
              href="#register"
              className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              How to register
            </a>
            <a
              href="#program"
              className="rounded-full border px-6 py-3 font-medium transition-colors hover:bg-secondary"
            >
              {"What's happening"}
            </a>
          </div>
        </div>

        <dl className="animate-rise grid overflow-hidden rounded-2xl bg-primary text-primary-foreground md:grid-cols-3 [animation-delay:320ms]">
          {facts.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col gap-3 border-primary-foreground/20 p-6 not-last:border-b md:p-8 md:not-last:border-r md:not-last:border-b-0"
            >
              <dt className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-primary-foreground/80">
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </dt>
              <dd className="font-heading text-xl font-semibold leading-snug text-balance md:text-2xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
