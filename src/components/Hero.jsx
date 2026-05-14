import { ShieldCheck, Truck, Headphones } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-badge">
          <span className="badge-dot" />
          Terpercaya sejak 2020
        </div>

        <h1>
          Gadget Pilihan,
          <br />
          <span className="highlight">Harga Terpercaya.</span>
        </h1>

        <p className="hero-subtitle">
          Jual beli iPhone baru &amp; bekas berkualitas di Indonesia.
          Semua produk dicek keasliannya, garansi toko, dan bisa dicicil.
        </p>

        <div className="hero-actions">
          <a href="#produk" className="btn-primary">
            Lihat Produk
          </a>
          <a
            href={`https://wa.me/${import.meta.env.VITE_WA_NUMBER || '6281234567890'}?text=${encodeURIComponent('Halo Toko Gladget! Saya mau tanya tentang produk yang tersedia.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Chat WhatsApp
          </a>
        </div>

        <div className="hero-trust">
          <div className="trust-item">
            <ShieldCheck size={18} />
            <span>100% Original</span>
          </div>
          <div className="trust-item">
            <Truck size={18} />
            <span>Kirim Seluruh Indonesia</span>
          </div>
          <div className="trust-item">
            <Headphones size={18} />
            <span>Garansi Toko</span>
          </div>
        </div>
      </div>
    </section>
  );
}
