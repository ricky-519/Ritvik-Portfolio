
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.51 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.28-2.61 5.22-5.09 5.5.4.35.75 1.02.75 2.06V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M5.2 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9.5h3.8v11.2H3.3V9.5Zm6.1 0H13v1.53h.05c.5-.94 1.73-1.93 3.56-1.93 3.8 0 4.5 2.5 4.5 5.75v5.85h-3.8v-5.18c0-1.24-.02-2.84-1.73-2.84-1.73 0-1.99 1.35-1.99 2.75v5.27H9.4V9.5Z" />
    </svg>
  )
}

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/ricky-519', icon: GitHubIcon },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/ritvik-manikandan-akaricky',
    icon: LinkedInIcon,
  },
]

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-paper">
      <div className="pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full bg-blue-100/50 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-5 pb-14 pt-12 sm:px-8 sm:pb-16 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-12 lg:pb-16 lg:pt-16">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 min-w-0 md:max-xl:text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/80 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="text-[11px] font-semibold tracking-[0.08em] text-neutral-600 sm:text-xs">
              COMPUTER SCIENCE · SOFTWARE · AI
            </span>
          </div>

          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-accent sm:text-sm">
            Hello, I'm Ritvik Manikandan
          </p>

          <h1 className="max-w-[680px] font-heading text-[clamp(2.8rem,5.2vw,4.65rem)] font-extrabold leading-[1.08] tracking-[-0.065em] text-ink md:max-xl:mx-auto">
            Building ideas into{' '}
            <span className="text-accent">digital</span>{' '}
            experiences.
          </h1>

          <p className="mt-6 max-w-[570px] text-[15px] leading-[1.85] text-neutral-600 sm:text-base md:max-xl:mx-auto">
            I'm a Computer Science student and developer passionate
            about building meaningful software, exploring artificial
            intelligence and transforming data into practical solutions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:max-xl:justify-center">
            <a
              href="#projects"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-ink px-7 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent sm:w-auto"
            >
              <span style={{ color: '#ffffff', WebkitTextFillColor: '#ffffff' }}>
                Explore My Work
              </span>
              <ArrowUpRight size={17} color="#ffffff" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-black/15 bg-white/40 px-7 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent sm:w-auto"
            >
              Get In Touch
              <ArrowDown size={17} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex flex-wrap items-center gap-4 md:max-xl:justify-center">
            <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-500">
              Find me on
            </span>

            {socialLinks.map((social) => {
              const Icon = social.icon

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-ink shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon />
                </a>
              )
            })}
          </div>
        </motion.div>

        {/* Profile image */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto mt-0 w-full max-w-[440px] self-start"
        >
          <div className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-blue-200/50 blur-[75px]" />
          <div className="pointer-events-none absolute -bottom-8 -left-8 h-44 w-44 rounded-full bg-indigo-200/40 blur-[75px]" />

          <div className="relative rounded-[2rem] border border-black/[0.06] bg-white p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.08)] sm:p-3.5">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#eeedf0]">
              <img
                src="/images/profile-photo.webp"
                alt="Portrait of Ritvik Manikandan"
                className="aspect-[4/5] w-full object-cover object-[center_38%]"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-6 pb-7 pt-28 sm:px-8 sm:pb-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75">
                  Personal Profile
                </p>

                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Ritvik Manikandan
                </h2>

                <p className="mt-2 text-[13px] leading-6 text-white/80">
                  Developer · Product Enthusiast · AI Explorer
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Based in Chennai, India
            </span>

            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Portfolio 2026
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
