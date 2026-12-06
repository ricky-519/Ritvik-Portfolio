
import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const whiteButtonStyle = {
  color: '#ffffff',
  WebkitTextFillColor: '#ffffff',
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  // Close the mobile menu before scrolling to the selected section.
  const handleMobileNavigation = (event, href) => {
    event.preventDefault()

    const target = document.querySelector(href)

    if (!target) {
      closeMenu()
      return
    }

    closeMenu()

    // Update the URL hash without triggering an immediate jump.
    window.history.pushState(null, '', href)

    // Wait for the mobile menu's closing animation to finish.
    window.setTimeout(() => {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 260)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-paper/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">

        {/* Brand */}
        <a
          href="#home"
          onClick={closeMenu}
          aria-label="Ritvik Manikandan - Home"
          className="flex min-w-0 shrink items-center gap-2.5 sm:gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink font-heading text-sm font-bold text-white">
            RM
          </div>

          <div className="min-w-0">
            <p className="whitespace-nowrap font-heading text-[13px] font-bold tracking-tight text-ink sm:text-sm">
              Ritvik Manikandan
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted sm:text-[10px]">
              Portfolio
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="desktop-nav-links items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Contact */}
        <a
          href="#contact"
          style={whiteButtonStyle}
          className="desktop-contact-button shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
        >
          <span style={whiteButtonStyle}>Let's Connect</span>
          <ArrowUpRight size={16} style={whiteButtonStyle} />
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-toggle h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/10 text-ink transition hover:bg-black/5"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-black/5 bg-paper xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={(event) =>
                    handleMobileNavigation(event, link.href)
                  }
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="border-b border-black/5 py-4 text-sm font-medium text-neutral-700 transition hover:text-accent"
                >
                  {link.label}
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={(event) =>
                  handleMobileNavigation(event, '#contact')
                }
                style={whiteButtonStyle}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold transition-all duration-300 hover:bg-accent"
              >
                <span style={whiteButtonStyle}>Let's Connect</span>
                <ArrowUpRight size={16} style={whiteButtonStyle} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
