
import { motion } from 'framer-motion'
import {
  GraduationCap,
  Code2,
  BrainCircuit,
  Lightbulb,
  School,
  MapPin,
  ArrowUpRight,
  Database,
  Layers3,
} from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description:
      'Building responsive frontend interfaces, backend services, APIs and complete web applications using modern technologies.',
  },
  {
    icon: Database,
    title: 'Data Analytics & Data Science',
    description:
      'Working with data processing, statistical analysis and visualization to discover patterns and extract meaningful insights.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    description:
      'Exploring machine learning algorithms, natural language processing and intelligent applications to solve practical problems.',
  },
  {
    icon: Layers3,
    title: 'Product Development',
    description:
      'Understanding user needs, analyzing requirements and transforming ideas into useful software products and solutions.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving & Innovation',
    description:
      'Approaching challenging problems with logical thinking, creativity and a focus on developing practical solutions.',
  },
  {
    icon: GraduationCap,
    title: 'Continuous Learning',
    description:
      'Expanding technical knowledge and gaining experience through internships, independent projects, academic work and hackathons.',
  },
]

const education = [
  {
    icon: School,
    level: 'Higher Secondary Education',
    institution: 'Boaz Public School',
    location: 'Chennai',
    period: 'Graduated 2024',
    description: 'Completed higher secondary education.',
  },
  {
    icon: GraduationCap,
    level: 'Undergraduate',
    institution: 'Rajalakshmi Institute of Technology',
    location: 'Chennai',
    period: '2024 — 2028',
    description: 'B.E. Computer Science and Engineering.',
  },
]

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Get to know me
          </p>

          <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <h2 className="max-w-2xl font-heading text-4xl font-extrabold leading-tight tracking-[-0.05em] text-ink sm:text-5xl lg:text-6xl">
              More than code.
              <br />
              <span className="text-accent">A mindset to build.</span>
            </h2>

            <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">
              I'm a Computer Science student interested in technology,
              software development, artificial intelligence and
              building products that solve real-world problems.
            </p>
          </div>
        </motion.div>

        {/* Introduction and highlights */}
        <div className="mt-10 grid gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-[2rem] bg-[#f5f5f2] p-7 sm:p-9"
          >
            <div>
              <span className="inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-neutral-600">
                A little about myself
              </span>

              <h3 className="mt-6 font-heading text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                Curious by nature.
                <br />
                Driven by technology.
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-7 text-muted sm:text-base">
                <p>
                  I'm pursuing a B.E. in Computer Science and
                  Engineering at Rajalakshmi Institute of Technology,
                  Chennai. My academic journey began at Boaz Public
                  School, where I completed my higher secondary
                  education.
                </p>

                <p>
                  I enjoy developing web applications, exploring
                  artificial intelligence and working with data.
                  I like taking an idea, understanding the problem
                  behind it and turning it into a practical solution.
                </p>

                <p>
                  Through internships, academic work, hackathons and
                  independent projects, I'm continuously developing
                  my technical knowledge and understanding of how
                  software products are built.
                </p>
              </div>
            </div>

            <a
              href="#projects"
              className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-accent"
            >
              Explore my projects
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* Six focus and professional strength cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-[1.75rem] border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_15px_45px_rgba(0,0,0,0.05)] sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-ink">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
              Academic background
            </p>
            <h3 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Education
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {education.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={item.institution}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-[1.75rem] border border-black/8 p-7 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-accent">
                      <Icon size={22} />
                    </div>

                    <span className="rounded-full bg-[#f5f5f2] px-3 py-1.5 text-xs font-semibold text-neutral-600">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-6 text-xs font-bold uppercase tracking-wider text-accent">
                    {item.level}
                  </p>

                  <h4 className="mt-3 font-heading text-xl font-bold leading-snug text-ink">
                    {item.institution}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-xs font-medium text-neutral-500">
                    <MapPin size={14} />
                    {item.location}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
