
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  CalendarDays,
  Code2,
  FileSearch,
  Layers3,
} from 'lucide-react'


const projects = [
  {
    number: '01',
    title: 'Smart OD',
    subtitle: 'Smart OD & Event Management System',
    description:
      'A college-focused platform designed to manage event creation, student registrations, approval workflows, QR-based attendance and notifications.',
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'REST API', 'JWT'],
    category: 'Full-Stack Development',
    status: 'Project',
    icon: CalendarDays,
  },
  {
    number: '02',
    title: 'AURA',
    subtitle: 'AI-Powered Unified Report Analyzer',
    description:
      'An AI-powered application developed to analyze documents and reports, generate summaries and process text using natural language processing.',
    technologies: ['Python', 'Django', 'NLP', 'REST APIs', 'SQLite'],
    category: 'AI & NLP',
    status: 'Hackathon Finalist',
    icon: FileSearch,
  },
  {
    number: '03',
    title: 'OmniML Engine',
    subtitle: 'Object-Oriented Machine Learning Engine',
    description:
      'A modular Python machine learning engine focused on implementing regression, classification and clustering algorithms using object-oriented programming.',
    technologies: ['Python', 'NumPy', 'Pandas', 'Scipy', 'FastAPI', 'Rest API', 'Pytest'],
    category: 'Machine Learning',
    status: 'In Development',
    icon: BrainCircuit,
  },
  {
    number: '04',
    title: 'DataLens',
    subtitle: 'Universal Data Analysis Platform',
    description:
      'A Python-based data analysis platform designed to explore, profile, clean and analyze datasets with statistical analysis and visualizations.',
    technologies: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Plotly', 'Scikit-learn', 'Scipy', 'Statsmodels'],
    category: 'Data Analytics',
    status: 'In Development',
    icon: BarChart3,
  },
  {
    number: '05',
    title: 'Scheme Automata',
    subtitle: 'Government Scheme Eligibility Detection',
    description:
      'A hackathon project focused on identifying government schemes based on eligibility information and user requirements.',
    technologies: ['AI', 'Web Development'],
    category: 'Hackathon Project',
    status: 'InnoClash ’26',
    icon: Layers3,
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Selected Work
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Projects & <span className="text-accent">Experiments.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
            A collection of projects where I explore software development,
            data analytics, artificial intelligence and practical problem
            solving.
          </p>
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => {
            const Icon = project.icon

            return (
              <motion.article
                key={project.number}
                variants={itemVariants}
                className="group relative flex flex-col rounded-[1.75rem] border border-black/8 bg-[#faf9f6] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_15px_45px_rgba(0,0,0,0.06)] sm:p-7"
              >
                {/* Card Header */}
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>

                  <span className="text-xs font-semibold tracking-wider text-neutral-400">
                    {project.number}
                  </span>
                </div>

                {/* Project Information */}
                <div className="mt-6 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    {project.category}
                  </p>

                  <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-neutral-500">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mt-6">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-black/8 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-4">
                  <span className="text-xs font-medium text-neutral-500">
                    {project.status}
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-neutral-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
