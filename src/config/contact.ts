export const CONTACT_CONFIG = {
  whatsappNumber: "6281234567890", // Placeholder
  email: "hello@hintalu.com",
};

export function generateWhatsAppLink(message: string) {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}

export const PREFILLED_MESSAGES = {
  buyer: "Halo, saya tertarik mendaftar sebagai calon mitra/pembeli awal Telur Itik Hintalu.",
  investor: (nama: string, pesan: string) => `Halo, saya ${nama}, tertarik sebagai Investor untuk Hintalu. ${pesan}`,
  peternak: (nama: string, pesan: string) => `Halo, saya ${nama}, tertarik sebagai Mitra Peternak untuk Hintalu. ${pesan}`,
};
