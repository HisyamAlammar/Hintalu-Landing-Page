import { useState } from 'react';
import { generateWhatsAppLink, PREFILLED_MESSAGES } from '../../config/contact';
import { useHintaluStore } from '../../store/useHintaluStore';

export function CollaborationForm() {
  const selectedPersona = useHintaluStore((state) => state.selectedPersona);
  const closeModal = useHintaluStore((state) => state.closeModal);
  
  const [nama, setNama] = useState('');
  const [pesan, setPesan] = useState('');
  
  if (selectedPersona !== 'investor' && selectedPersona !== 'peternak') return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim() || !pesan.trim()) return;

    const message = selectedPersona === 'investor' 
      ? PREFILLED_MESSAGES.investor(nama, pesan)
      : PREFILLED_MESSAGES.peternak(nama, pesan);
      
    window.open(generateWhatsAppLink(message), "_blank");
    closeModal();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
      <div>
        <label className="block text-sm font-medium mb-1">Nama Lengkap</label>
        <input 
          required 
          type="text" 
          value={nama} 
          onChange={(e) => setNama(e.target.value)}
          className="w-full px-3 py-2 border rounded-md"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Ceritakan kebutuhan/ketertarikan Anda</label>
        <textarea 
          required 
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          className="w-full px-3 py-2 border rounded-md h-24"
        />
      </div>
      
      <button 
        type="submit" 
        className="w-full bg-[var(--color-hintalu-primary)] text-white py-2 rounded-md hover:bg-[var(--color-hintalu-primary-light)] transition-colors mt-2"
      >
        Lanjutkan via WhatsApp
      </button>

      <p className="text-xs text-[var(--color-hintalu-text-muted)] text-center mt-2">
        Data yang Anda isi hanya digunakan untuk menyusun pesan WhatsApp — tidak disimpan di server kami. Lihat <a href="/kebijakan-privasi" className="underline hover:text-[var(--color-hintalu-primary)]">Kebijakan Privasi</a>.
      </p>
    </form>
  );
}
