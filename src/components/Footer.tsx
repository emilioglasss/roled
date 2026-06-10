import { CONFIG } from '@/lib/config'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-bg border-t border-white/5" aria-label="Pie de página">
      <div className="container py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-7 h-7 flex items-center justify-center border border-gold/40">
                <span className="font-display text-gold text-base leading-none">R</span>
              </div>
              <div className="leading-none">
                <span className="block font-display text-sm tracking-[0.1em] text-white">ROLED</span>
                <span className="block text-[9px] font-semibold tracking-[0.3em] uppercase text-gold/60 mt-0.5">Barbería</span>
              </div>
            </div>
            <p className="text-white/30 text-xs max-w-[36ch] leading-relaxed">
              Cortes modernos con atención personalizada. Reservas online simples y rápidas.
            </p>
          </div>

          <nav className="flex flex-wrap gap-6" aria-label="Footer nav">
            {[
              { href: '#galeria', label: 'Galería' },
              { href: '#servicios', label: 'Servicios' },
              { href: '#reservas', label: 'Reservas' },
              { href: CONFIG.instagramUrl, label: 'Instagram', external: true },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/40 hover:text-gold transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={`https://wa.me/${CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 flex items-center justify-center rounded-full bg-[#25d366]/10 border border-[#25d366]/20 text-[#25d366] hover:bg-[#25d366]/20 transition-colors"
            aria-label="WhatsApp"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 1.89.517 3.72 1.51 5.26l-.999 3.648 3.978-.607z" />
            </svg>
          </a>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/20">
          <p>© {year} {CONFIG.businessName}. Todos los derechos reservados.</p>
          <a href="/admin" className="hover:text-white/40 transition-colors">Panel Admin</a>
        </div>
      </div>
    </footer>
  )
}
