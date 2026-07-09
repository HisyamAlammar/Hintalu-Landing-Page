import { Link, useLocation } from 'react-router-dom';
import { useHintaluStore } from '../../store/useHintaluStore';

export function FloatingNavbar() {
  const openModal = useHintaluStore((state) => state.openModal);
  const location = useLocation();

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass-panel px-6 py-3 flex flex-wrap justify-center items-center gap-4 md:gap-6 text-sm font-medium w-[90%] md:w-auto max-w-4xl">
      <div className="font-bold text-lg text-[var(--color-hintalu-primary)] mr-2 md:mr-4">
        Hintalu
      </div>
      <Link to="/" className={`hover:text-[var(--color-hintalu-primary)] transition-colors ${location.pathname === '/' ? 'text-[var(--color-hintalu-primary)]' : ''}`}>Home</Link>
      <Link to="/produk" className={`hover:text-[var(--color-hintalu-primary)] transition-colors ${location.pathname === '/produk' ? 'text-[var(--color-hintalu-primary)]' : ''}`}>Produk</Link>
      <Link to="/teknologi" className={`hover:text-[var(--color-hintalu-primary)] transition-colors ${location.pathname === '/teknologi' ? 'text-[var(--color-hintalu-primary)]' : ''}`}>Teknologi</Link>
      <Link to="/simulasi" className={`hover:text-[var(--color-hintalu-primary)] transition-colors ${location.pathname === '/simulasi' ? 'text-[var(--color-hintalu-primary)]' : ''}`}>Simulasi</Link>
      <Link to="/tentang-kami" className={`hover:text-[var(--color-hintalu-primary)] transition-colors ${location.pathname === '/tentang-kami' ? 'text-[var(--color-hintalu-primary)]' : ''}`}>Tentang Kami</Link>
      
      <button 
        onClick={openModal}
        className="ml-0 md:ml-4 bg-[var(--color-hintalu-primary)] text-white px-5 py-2 rounded-full hover:bg-[var(--color-hintalu-primary-light)] transition-colors"
      >
        Kolaborasi
      </button>
    </nav>
  );
}
