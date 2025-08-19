import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/contact', label: 'Contact' },
]

const Navbar  = () => {
  const [open, setOpen] = React.useState(false)
  const location = useLocation()

  React.useEffect(() => {
    // Close menu on route change
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="relative mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <NavLink to="/" className="text-lg font-semibold tracking-tight hover:text-primary transition-colors">
         My <span className="text-primary">Portfolio</span> 
        </NavLink>

        <ul className="hidden sm:flex items-center gap-6 text-foreground/90">
          {navItems.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `relative text-sm transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-foreground'}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{label}</span>
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-0 -bottom-1 h-0.5 bg-primary"
                      initial={false}
                      animate={{ width: isActive ? '100%' : 0, opacity: isActive ? 1 : 0.6 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="sm:hidden inline-flex items-center justify-center rounded-md border border-border px-3 py-2 text-sm hover:bg-accent/40 transition-colors"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              className="sm:hidden absolute left-0 top-full w-full bg-background/95 backdrop-blur border-b border-border shadow-md"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
            >
              <ul className="px-4 py-3 space-y-1">
                {navItems.map(({ to, label }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-md px-3 py-2 text-sm transition-colors ${isActive ? 'text-primary bg-accent/40' : 'text-foreground hover:bg-accent/30'}`
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Navbar 