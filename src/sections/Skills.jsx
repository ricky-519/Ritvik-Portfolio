
import { motion } from 'framer-motion'
import {
  Code2,
  Database,
  BrainCircuit,
  Wrench,
  Globe,
  Layers3,
  Terminal,
  GitBranch,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Building logic and solving problems through code.',
    icon: Code2,
    skills: ['Python', 'Java', 'C', 'SQL'],
  },
  {
    title: 'Frontend Development',
    description: 'Creating responsive and interactive user interfaces.',
    icon: Globe,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'Backend & Databases',
    description: 'Working with server-side logic, APIs and data storage.',
    icon: Database,
    skills: [ 'MySQL', 'MongoDB','Django', 'REST APIs', 'SQLite', 'Node.js', 'Express.js'],
  },
  {
    title: 'Data Science & Machine Learning',
    description: 'Exploring data, building models and extracting insights.',
    icon: BrainCircuit,
    skills: [
      'Data Analysis',
      'Data Processing',
      'Machine Learning',
      'NLP',
      'Data Visualization',
    ],
  },
  {
    title: 'Tools & Platforms',
    description: 'Tools that support development and collaboration.',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
  {
    title: 'Core Concepts',
    description: 'Fundamentals that guide effective software development.',
    icon: Layers3,
    skills: [
      'OOP',
      'Problem Solving',
      'Algorithms',
      'Responsive Design',
      'API Integration',
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' },
  },
}

export default function Skills() {
  return (
    <section id="skills" className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            What I Work With
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Skills & <span className="text-accent">Expertise.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
            A growing set of technical skills and tools that I use to build
            applications, work with data and explore intelligent solutions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.12 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <motion.article
                key={group.title}
                variants={itemVariants}
                className="group rounded-2xl border border-neutral-200/80 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg hover:shadow-neutral-200/40 sm:p-6"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <h3 className="font-heading text-base font-bold text-ink sm:text-lg">
                  {group.title}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-6 text-muted sm:text-sm">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-neutral-200 bg-paper px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors duration-200 hover:border-accent/40 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
