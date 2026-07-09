import { generateWhatsAppLink, PREFILLED_MESSAGES } from '../../config/contact';
import { useHintaluStore } from '../../store/useHintaluStore';

interface Props {
  mode: "whatsapp" | "modal-form";
  className?: string;
  id?: string;
}

export function ProductCtaButton({ mode, className = "", id }: Props) {
  const openModal = useHintaluStore((state) => state.openModal);

  const handleClick = () => {
    if (mode === "whatsapp") {
      window.open(generateWhatsAppLink(PREFILLED_MESSAGES.buyer), "_blank");
    } else {
      openModal();
    }
  };

  return (
    <button 
      id={id}
      onClick={handleClick}
      className={`bg-[var(--color-hintalu-primary)] text-white px-6 py-2 rounded-full font-medium hover:bg-[var(--color-hintalu-primary-light)] transition-colors ${className}`}
    >
      Daftar Minat
    </button>
  );
}
