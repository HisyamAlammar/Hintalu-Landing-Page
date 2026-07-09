import { Link } from 'react-router-dom';
import { CONTACT_CONFIG } from '../../config/contact';

export function GlobalFooter() {
  return (
    <footer className="w-full bg-[var(--color-hintalu-bg-dark)] text-white py-12 px-8 mt-24 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="font-bold text-xl mb-2 text-[var(--color-hintalu-accent-gold)]">Hintalu</h3>
          <p className="text-sm text-gray-400">© 2026 Hintalu. All rights reserved.</p>
        </div>
        
        <div className="flex gap-6 text-sm">
          <Link to="/kebijakan-privasi" className="hover:text-[var(--color-hintalu-accent-gold)] transition-colors">
            Kebijakan Privasi
          </Link>
          <a href={`mailto:${CONTACT_CONFIG.email}`} className="hover:text-[var(--color-hintalu-accent-gold)] transition-colors">
            {CONTACT_CONFIG.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
