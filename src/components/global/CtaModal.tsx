import { useHintaluStore } from '../../store/useHintaluStore';
import { CollaborationForm } from './CollaborationForm';
import { ProductCtaButton } from './ProductCtaButton';
import { COPY } from '../../content/copy';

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

        <h2 className="text-xl font-bold text-center mb-6">{COPY.modal.header}</h2>

        {!selectedPersona && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-center mb-2">Pilih peran Anda untuk melanjutkan:</p>
            {/* 3 persona buttons — COPY §6 */}
            <button
              onClick={() => selectPersona('investor')}
              className="border py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
            >
              {COPY.modal.personas[0]}
            </button>
            <button
              onClick={() => selectPersona('peternak')}
              className="border py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
            >
              {COPY.modal.personas[1]}
            </button>
            <button
              onClick={() => selectPersona('buyer')}
              className="border py-2 px-4 rounded-md hover:bg-gray-50 transition-colors"
            >
              {COPY.modal.personas[2]}
            </button>
          </div>
        )}

        {selectedPersona === 'buyer' && (
          <div className="text-center">
            <p className="text-sm mb-6 text-[var(--color-hintalu-text-muted)]">
              Anda akan diarahkan ke WhatsApp untuk mendaftarkan minat.
            </p>
            <ProductCtaButton mode="whatsapp" className="w-full" />
            <button
              onClick={() => selectPersona(null)}
              className="text-sm text-gray-500 mt-4 hover:underline"
            >
              ← Kembali
            </button>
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
