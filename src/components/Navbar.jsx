import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ siteSettings, editorName }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const brandName = siteSettings?.portfolio_name || editorName || 'ROSÉUSSE';

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#0B1120]/90 backdrop-blur-xl border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.28)]'
          : 'bg-[#0B1120]/75 backdrop-blur-md border-white/5'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-[#61A8FF] via-[#8CC4FF] to-[#61A8FF] origin-left"
      />

      <div className="max-w-[1120px] mx-auto px-5 min-h-[72px] flex items-center justify-between gap-6">
        {/* Brand */}
        <a
          href="#accueil"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          {siteSettings?.logo_url ? (
            <img src={siteSettings.logo_url} alt={brandName} className="h-8 w-auto object-contain" />
          ) : null}
          <span className="font-display font-bold text-[1.1rem] tracking-[-0.03em] text-[#EEF3FF]">
            {brandName}
            <span className="text-[#61A8FF]">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-[0.92rem] text-[#A7B3C9]" aria-label="Navigation principale">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#EEF3FF] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#61A8FF] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-4 rounded-[11px] bg-[#61A8FF] hover:bg-[#86BDFF] text-[#071426] text-sm font-semibold transition-colors"
          >
            Me contacter
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 rounded-[10px] bg-[#111A2D] border border-white/10 text-[#EEF3FF] flex items-center justify-center"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0B1120]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="max-w-[1120px] mx-auto px-5 py-5 flex flex-col gap-3">
              <nav aria-label="Navigation mobile" className="flex flex-col gap-3">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-base font-medium text-[#A7B3C9] hover:text-[#EEF3FF] py-1.5 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center min-h-[46px] px-5 rounded-[11px] bg-[#61A8FF] text-[#071426] text-sm font-semibold"
              >
                Me contacter
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
