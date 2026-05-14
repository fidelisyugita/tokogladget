const WA_NUMBER = import.meta.env.VITE_WA_NUMBER || '6281234567890';

export function getWhatsAppUrl(productName, type = 'order') {
  let text;
  if (type === 'order') {
    text = `Halo Toko Gladget! Saya ingin memesan *${productName}*. Apakah masih tersedia?`;
  } else {
    text = `Halo Toko Gladget! Saya mau tanya info tentang *${productName}*. Bisa dibantu?`;
  }
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function getGeneralWhatsAppUrl() {
  const text = 'Halo Toko Gladget! Saya mau tanya tentang produk yang tersedia.';
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function formatPrice(price) {
  return new Intl.NumberFormat('id-ID').format(price);
}

export function getConditionBadge(condition) {
  if (condition === 'Baru') return 'badge-new';
  if (condition === 'Bekas - Mulus') return 'badge-used-good';
  return 'badge-used-normal';
}

export const CATEGORIES = [
  'Semua',
  'iPhone 16 Series',
  'iPhone 15 Series',
  'iPhone 14 Series',
  'iPhone 13 Series',
  'Aksesoris',
];
