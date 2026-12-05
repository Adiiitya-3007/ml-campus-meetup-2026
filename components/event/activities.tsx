import { Coffee, Hammer, MonitorPlay, Users } from 'lucide-react'

const activities = [
  {
    icon: MonitorPlay,
    title: 'Live demos',
    description: 'See AI projects built by students, demonstrated live.',
  },
  {
    icon: Hammer,
    title: 'Short workshop',
    description: 'A short workshop on building web apps with AI.',
  },
  {
    icon: Users,
    title: 'Open networking',
    description: 'Meet and connect with peers who share your interest in AI.',
  },
  {
    icon: Coffee,
    title: 'Snacks & refreshments',
    description: 'Snacks and refreshments are provided.',
  },
]

export function Activities() {
  return (
    <section
      id="program"
      aria-labelledby="program-title"
      className="scroll-mt-20 border-t bg-card px-6 py-16 md:py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Program</p>
          <h2
            id="program-title"
            className="font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl"
          >
            What happens at the meetup
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {activities.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex gap-4 rounded-2xl border bg-background p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-semibold">{title}</h3>
                <p className="leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
