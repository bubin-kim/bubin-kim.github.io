import { useEffect, useRef, useState } from 'react'
import { marqueeRow1, marqueeRow2 } from '../data/profile'

function tripled(items: string[]) {
  return [...items, ...items, ...items]
}

function MarqueeRow({ items, translateX }: { items: string[]; translateX: number }) {
  return (
    <div className="overflow-hidden">
      <div
        className="flex gap-3"
        style={{ transform: `translateX(${translateX}px)`, willChange: 'transform' }}
      >
        {tripled(items).map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="whitespace-nowrap rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.02] px-6 py-5 text-sm font-medium uppercase tracking-wide text-[#D7E2EA] sm:px-8 sm:py-6 sm:text-lg md:text-2xl"
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const sectionTop = el.offsetTop
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40">
      <div className="flex flex-col gap-3">
        <MarqueeRow items={marqueeRow1} translateX={offset - 200} />
        <MarqueeRow items={marqueeRow2} translateX={-(offset - 200)} />
      </div>
    </section>
  )
}
