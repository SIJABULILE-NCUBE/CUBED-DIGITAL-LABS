import { Link } from 'react-router-dom'
import type { ServiceId } from '../content/services'
import ServiceIcon from './ServiceIcon'
import { Container, primaryButton } from './ui'

// The glass tiles around the cube. Positions are where each tile sits in the picture.
const tiles: { id: ServiceId; label: string; position: string }[] = [
  { id: 'website', label: 'Websites', position: 'left-0 top-[6%]' },
  { id: 'application', label: 'Applications', position: 'right-0 top-[2%]' },
  { id: 'dashboard', label: 'Dashboards', position: 'left-0 bottom-[20%] lg:-left-4' },
  { id: 'automation', label: 'Automation', position: 'right-0 bottom-[26%] lg:-right-2' },
  { id: 'support', label: 'Support', position: 'left-1/2 bottom-0 -translate-x-1/2' },
]

// The hero stays dark in both themes, because the glass and lights need a dark background.
export default function Hero() {
  return (
    <section className="hero-lights overflow-hidden text-white">
      <Container className="grid items-center gap-8 pb-12 pt-10 md:pb-16 md:pt-14 lg:min-h-[42rem] lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <h1>Your business has ambitions. We create the websites and software to support them.</h1>
          <p className="mt-6 max-w-[50ch] text-xl text-white/80">
            We design and develop professional websites, custom applications and business systems tailored to the way your
            business operates.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className={`${primaryButton} border border-[#5fbfb0]`}>
              Discuss your project
            </Link>
            <Link
              to="/work"
              className="glass-tile inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 font-heading text-base font-semibold"
            >
              Explore our work
            </Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <img
            src="/images/cube.webp"
            alt="The Cubed Digital Labs logo: a gold C inside a glowing glass cube with lines of code on its sides"
            width={900}
            height={837}
            fetchPriority="high"
            className="hero-cube absolute inset-x-[7%] top-[6%] h-auto w-[86%]"
          />
          <ul>
            {tiles.map((tile) => (
              <li key={tile.id} className={`absolute ${tile.position}`}>
                <Link
                  to={`/services#${tile.id}`}
                  className="glass-tile flex min-h-11 items-center gap-2.5 rounded-xl px-3 py-2 font-heading text-base font-semibold sm:px-4 sm:py-3"
                >
                  <ServiceIcon id={tile.id} className="size-6 text-[#8fe6d6]" />
                  {tile.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
