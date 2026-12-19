import { Accent, Kicker, PillLink } from '../components/FernKit.jsx'
import Seo from '../components/Seo.jsx'

// Same hero as the other fern pages (Sitemap, Contact): cream band, kicker, h1 on the shared scale.
export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Medical Global Academy"
        description="This page could not be found on the Medical Global Academy website. Return to the home page or browse our oncology courses."
        noindex
      />

      <section className="rounded-b-[3rem] bg-cream-200 pb-16 pt-10 md:rounded-b-[5rem] md:pb-24 md:pt-16">
        <div className="fern-frame">
          <div className="motion-safe:animate-wipe-in">
            <Kicker>404</Kicker>
          </div>
          <h1 className="mt-4 text-h1 font-medium text-fern-950 motion-safe:animate-wipe-in motion-safe:[animation-delay:120ms]">
            Page <Accent>not found</Accent>
          </h1>
          <p className="mt-6 max-w-xl text-lead leading-relaxed text-bark-600 motion-safe:animate-wipe-in motion-safe:[animation-delay:240ms]">
            The page you are looking for may have moved or may no longer exist.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <PillLink to="/">Go to Home</PillLink>
            <PillLink to="/courses" variant="pill-line">
              Browse Courses
            </PillLink>
          </div>
        </div>
      </section>
    </>
  )
}
