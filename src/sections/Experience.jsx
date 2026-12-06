
import { motion } from 'framer-motion'
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

const experiences = [
  {
    company: 'Adrenalin eSystems Limited',
    role: 'Product Intern',
    type: 'On-site Internship',
    period: '22 October 2026 – 22 December 2026',
    location: 'SIPCOT IT Park, Siruseri, Chennai',
    status: 'Ongoing',
    description:
      'Working on product-related activities, data analysis and machine learning concepts while gaining practical exposure to product development.',
    responsibilities: [
      'Worked on data analysis tasks and explored data-driven approaches.',
      'Developed an understanding of machine learning concepts and workflows.',
      'Gained practical exposure to product development and its processes.',
    ],
  },
  {
    company: 'Cognifyz Technologies',
    role: 'Front-End Developer Intern',
    type: 'Internship',
    period: 'June 2025 – July 2025',
    location: 'Remote',
    status: 'Completed',
    description:
      'Completed a one-month frontend development internship focused on building responsive web interfaces and implementing interactive functionality.',
    responsibilities: [
      'Developed a Daily Schedule Planner using HTML, CSS and JavaScript.',
      'Integrated APIs to support dynamic application functionality.',
      'Designed and validated user forms.',
      'Improved interface responsiveness across different screen sizes.',
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Professional Journey
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Experience & <span className="text-accent">Growth.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
            My professional journey through internships, practical projects
            and opportunities to learn, build and grow as a developer.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.12 }}
          className="relative space-y-5"
        >
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.company}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-neutral-200/80 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg hover:shadow-neutral-200/40 sm:p-7 lg:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                {/* Main Information */}
                <div className="flex-1">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <BriefcaseBusiness size={21} strokeWidth={1.8} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-muted">
                          {experience.type}
                        </span>

                        {experience.status === 'Ongoing' && (
                          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-accent">
                            Ongoing
                          </span>
                        )}

                        {experience.status === 'Completed' && (
                          <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[10px] font-semibold text-neutral-600">
                            Completed
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading text-lg font-bold leading-snug text-ink sm:text-xl">
                        {experience.role}
                      </h3>

                      <p className="mt-1 text-sm font-semibold text-accent">
                        {experience.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-muted">
                    {experience.description}
                  </p>

                  <div className="mt-5">
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-ink">
                      Key Contributions
                    </h4>

                    <ul className="space-y-2.5">
                      {experience.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-6 text-neutral-600"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Dates and Location */}
                <div className="flex shrink-0 flex-col gap-3 border-t border-neutral-200 pt-4 text-xs text-muted lg:w-64 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-1">
                  <div className="flex items-start gap-2">
                    <CalendarDays
                      size={15}
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span className="leading-5">{experience.period}</span>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin
                      size={15}
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span className="leading-5">{experience.location}</span>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute right-5 top-5 hidden text-neutral-300 transition-colors duration-300 group-hover:text-accent sm:block">
                <ArrowUpRight size={19} />
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
