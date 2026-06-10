'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CONFIG } from '@/lib/config'

const links = [
  { href: '#galeria', label: 'Galería' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#reservas', label: 'Reservas' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-bg/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div className="container flex items-center justify-between h-[72px]">
          <a href="#" className="flex items-center gap-3" aria-label="ROLED Barbería inicio">
            <div className="w-8 h-8 flex items-center justify-center border border-gold/40">
              <span className="font-display text-gold text-lg leading-none">R</span>
            </div>
            <div className="leading-none">
              <span className="block font-display text-sm tracking-[0.1em] text-white">ROLED</span>
              <span className="block text-[9px] font-semibold tracking-[0.3em] uppercase text-gold/70 mt-0.5">Barbería</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white/60 hover:text-white transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#reservas"
              className="hidden md:inline-flex btn-primary text-[11px] py-2.5 px-5"
            >
              Reservar Turno
            </a>
            <button
              className="md:hidden flex flex-col gap-1.5 p-2 w-10 h-10 items-center justify-center"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
            >
              <span
                className={`block w-6 h-px bg-white transition-transform duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
              />
              <span className={`block w-6 h-px bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span
                className={`block w-6 h-px bg-white transition-transform duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-bg flex flex-col justify-center px-8 pt-20"
          >
            <nav className="flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
                  onClick={() => setMenuOpen(false)}
                  className="py-4 border-b border-white/5 font-display text-4xl tracking-wide text-white/80 hover:text-gold transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <motion.a
              href="#reservas"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="btn-primary mt-8 self-start"
            >
              Reservar Turno
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
