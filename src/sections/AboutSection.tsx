import { Orbit, Waves, Grid3x3, Network } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import AnimatedText from '../components/AnimatedText'
import ContactButton from '../components/ContactButton'
import { profile } from '../data/profile'

export default function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen px-5 py-20 sm:px-8 md:px-10">
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute left-[1%] top-[4%] w-[120px] text-[#646973]/40 sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]"
      >
        <Orbit className="h-full w-full" strokeWidth={1} />
      </FadeIn>
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] w-[100px] text-[#646973]/40 sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]"
      >
        <Waves className="h-full w-full" strokeWidth={1} />
      </FadeIn>
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute right-[1%] top-[4%] w-[120px] text-[#646973]/40 sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]"
      >
        <Grid3x3 className="h-full w-full" strokeWidth={1} />
      </FadeIn>
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] w-[130px] text-[#646973]/40 sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]"
      >
        <Network className="h-full w-full" strokeWidth={1} />
      </FadeIn>

      <div className="flex min-h-screen flex-col items-center justify-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading text-center font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={profile.aboutText}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
          />
        </div>

        <ContactButton />
      </div>
    </section>
  )
}
