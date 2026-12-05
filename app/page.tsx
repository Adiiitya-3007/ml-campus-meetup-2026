import { SiteHeader } from '@/components/event/site-header'
import { Hero } from '@/components/event/hero'
import { Activities } from '@/components/event/activities'
import { Audience } from '@/components/event/audience'
import { Registration } from '@/components/event/registration'
import { SiteFooter } from '@/components/event/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Activities />
        <Audience />
        <Registration />
      </main>
      <SiteFooter />
    </>
  )
}
