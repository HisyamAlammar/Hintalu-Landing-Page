import { Link, useLocation } from 'react-router-dom';
import { useHintaluStore } from '../../store/useHintaluStore';
import { useState } from 'react';

export function FloatingNavbar() {
  const openModal = useHintaluStore((state) => state.openModal);
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/produk', label: 'Produk' },
    { to: '/teknologi', label: 'Teknologi' },
    { to: '/simulasi', label: 'Simulasi' },
    { to: '/tentang-kami', label: 'Tentang Kami' },
  ];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass-panel px-4 md:px-6 py-3 w-[92%] md:w-auto max-w-4xl">
      <div className="flex items-center justify-between md:justify-center gap-4 md:gap-6">
        <div className="font-bold text-lg text-[var(--color-hintalu-primary)]">
          Hintalu
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`hover:text-[var(--color-hintalu-primary)] transition-colors ${location.pathname === link.to ? 'text-[var(--color-hintalu-primary)]' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={openModal}
            className="ml-2 bg-[var(--color-hintalu-primary)] text-white px-5 py-2 rounded-full hover:bg-[var(--color-hintalu-primary-light)] transition-colors text-sm"
          >
            Kolaborasi
          </button>
        </div>

        {/* Mobile hamburger — DESIGN §B.1 */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[var(--color-hintalu-text-primary)] p-1"
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-white/20 flex flex-col gap-3 text-sm font-medium">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className={`py-1 hover:text-[var(--color-hintalu-primary)] transition-colors ${location.pathname === link.to ? 'text-[var(--color-hintalu-primary)]' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={() => { openModal(); setMenuOpen(false); }}
            className="bg-[var(--color-hintalu-primary)] text-white px-5 py-2 rounded-full hover:bg-[var(--color-hintalu-primary-light)] transition-colors mt-2"
          >
            Kolaborasi
          </button>
        </div>
      )}
    </nav>
  );
}
