import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { AudioWaveform, Map, Route, Stethoscope, Ticket, Code2 } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import GhostButton from '../components/GhostButton'
import { projects, type Project, type ProjectImageSlot } from '../data/profile'

const ICONS = {
  waveform: AudioWaveform,
  map: Map,
  route: Route,
  stethoscope: Stethoscope,
  ticket: Ticket,
  code: Code2,
}

function ImageSlot({
  slot,
  className = '',
  style,
}: {
  slot: ProjectImageSlot
  className?: string
  style?: CSSProperties
}) {
  const Icon = ICONS[slot.icon]
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-[40px] text-[#D7E2EA] sm:rounded-[50px] md:rounded-[60px] ${className}`}
      style={{ background: slot.gradient, ...style }}
    >
      <Icon className="h-8 w-8 opacity-80 sm:h-10 sm:w-10" strokeWidth={1.5} />
      <span className="text-xs font-medium uppercase tracking-widest opacity-60">{slot.label}</span>
    </div>
  )
}

function ProjectCard({ project, index, total }: { project: Project; index: number; total: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: cardRef, offset: ['start end', 'start start'] })
  const targetScale = 1 - (total - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div ref={cardRef} className="sticky top-24 h-[85vh] md:top-32">
      <motion.div
        style={{ scale, top: `${index * 28}px` }}
        className="relative mx-auto flex h-full max-w-6xl flex-col gap-4 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:gap-6 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4 sm:gap-6">
            <span
              className="font-black text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1 pt-2 sm:pt-4">
              <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
                {project.category} · {project.period}
              </span>
              <h3 className="text-lg font-medium uppercase text-[#D7E2EA] sm:text-2xl md:text-3xl">
                {project.name}
              </h3>
            </div>
          </div>
          <GhostButton
            label={project.link ? project.link.label : project.status ?? 'Details'}
            href={project.link?.href}
            className="shrink-0"
          />
        </div>

        <p className="max-w-3xl text-sm font-light leading-relaxed text-[#D7E2EA]/80 sm:text-base">
          {project.description}
        </p>

        <ul className="flex flex-col gap-1 text-sm text-[#D7E2EA]/70">
          {project.highlights.map((h) => (
            <li key={h}>· {h}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-1 gap-3">
          <div className="flex w-2/5 flex-col gap-3">
            <ImageSlot slot={project.images[0]} style={{ height: 'clamp(130px, 16vw, 230px)' }} />
            <ImageSlot slot={project.images[1]} style={{ height: 'clamp(160px, 22vw, 340px)' }} />
          </div>
          <div className="w-3/5">
            <ImageSlot slot={project.images[2]} className="h-full" />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-20 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn>
        <h2 className="hero-heading text-center font-black uppercase leading-none" style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
          Project
        </h2>
      </FadeIn>

      <div className="mt-16">
        {projects.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} total={projects.length} />
        ))}
      </div>

      <footer id="contact" className="mx-auto mt-24 flex max-w-6xl flex-col items-center gap-4 border-t border-[#D7E2EA]/15 py-16 text-center">
        <p className="text-sm uppercase tracking-widest text-[#D7E2EA]/60">Let&apos;s talk</p>
        <a href="mailto:bubin304@gmail.com" className="text-xl text-[#D7E2EA] hover:opacity-70 sm:text-2xl">
          bubin304@gmail.com
        </a>
        <a
          href="https://github.com/bubin-kim"
          target="_blank"
          rel="noreferrer"
          className="text-sm text-[#D7E2EA]/60 hover:opacity-70"
        >
          github.com/bubin-kim
        </a>
      </footer>
    </section>
  )
}
