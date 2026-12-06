
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  Code2,
  BriefcaseBusiness,
  ArrowUpRight,
  Send,
} from 'lucide-react'

const contactDetails = [
  {
    label: 'Email',
    value: 'ritvikmanikandan@gmail.com',
    href: 'mailto:ritvikmanikandan@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '+91 8148963078',
    href: 'tel:+918148963078',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: 'https://linkedin.com/in/ritvik-manikandan-akaricky',
    icon: BriefcaseBusiness,
  },
  {
    label: 'GitHub',
    value: 'Explore my repositories',
    href: 'https://github.com/ricky-519',
    icon: Code2,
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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-paper px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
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
            Get in Touch
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Let's Start a <span className="text-accent">Conversation.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base">
            Have an opportunity, an interesting idea or just want to connect?
            I'd be happy to hear from you. Let's connect and explore what's
            possible.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact Message */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-[2rem] bg-[#171717] p-7 text-white sm:p-9"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                <Send size={22} />
              </div>

              <h3 className="mt-7 font-heading text-2xl font-bold leading-snug sm:text-3xl">
                Have something
                <br />
                in mind?
              </h3>

              <p className="mt-4 max-w-sm text-sm leading-7 text-white/60">
                I'm always interested in connecting with people, exploring
                ideas and discovering opportunities to learn and contribute.
              </p>
            </div>

            {/* Email Button */}
            <a
              href="mailto:ritvikmanikandan@gmail.com"
              className="mt-10 inline-flex w-fit items-center gap-3 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-neutral-900 transition-all duration-300 hover:bg-blue-50 hover:text-accent"
            >
              <span className="text-neutral-900 transition-colors duration-300 hover:text-accent">
                Send me an email
              </span>

              <ArrowUpRight
                size={17}
                className="text-neutral-900 transition-colors duration-300"
              />
            </a>
          </motion.div>

          {/* Contact Details */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {contactDetails.map((item) => {
              const Icon = item.icon

              return (
                <motion.a
                  key={item.label}
                  variants={itemVariants}
                  href={item.href}
                  target={
                    item.label === 'LinkedIn' || item.label === 'GitHub'
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    item.label === 'LinkedIn' || item.label === 'GitHub'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="group flex min-h-40 flex-col justify-between rounded-[1.75rem] border border-neutral-200/80 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg hover:shadow-neutral-200/40 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-neutral-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                    />
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {item.label}
                    </p>

                    <p className="mt-2 break-words text-sm font-bold text-ink">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
