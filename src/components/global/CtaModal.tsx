import { useHintaluStore } from '../../store/useHintaluStore';
import { CollaborationForm } from './CollaborationForm';
import { ProductCtaButton } from './ProductCtaButton';

export function CtaModal() {
  const { isModalOpen, selectedPersona, closeModal, selectPersona } = useHintaluStore();

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative text-[var(--color-hintalu-text-primary)]">
        <button 
          onClick={closeModal} 
          className="absolute top-4 right-4 text-gray-400 hover:text-black"
        >
          ✕
        </button>
        
        <h2 className="text-xl font-bold text-center mb-6">Tertarik dengan Hintalu?</h2>
        
        {!selectedPersona && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-center mb-2">Pilih peran Anda untuk melanjutkan:</p>
            <button 
              onClick={() => selectPersona('investor')}
              className="border py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
            >
              Investor
            </button>
            <button 
              onClick={() => selectPersona('peternak')}
              className="border py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
            >
              Mitra Peternak
            </button>
            <div className="text-center mt-4 border-t pt-4">
              <p className="text-sm mb-3">Untuk pelaku usaha / pembeli telur:</p>
              <ProductCtaButton mode="whatsapp" className="w-full" />
            </div>
          </div>
        )}

        {selectedPersona && (selectedPersona === 'investor' || selectedPersona === 'peternak') && (
          <>
            <button 
              onClick={() => selectPersona(null)} 
              className="text-sm text-gray-500 mb-2 hover:underline"
            >
              ← Kembali
            </button>
            <CollaborationForm />
          </>
        )}
      </div>
    </div>
  );
}
