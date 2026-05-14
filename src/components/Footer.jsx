import { Smartphone, MapPin, Clock, Mail } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../utils/helpers';

export default function Footer() {
  return (
    <footer className="footer" id="tentang">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <span className="brand-icon">
                <Smartphone size={16} color="#0a0a0f" />
              </span>
              <span>Toko Gladget</span>
            </div>
            <p className="footer-desc">
              Tempat jual beli iPhone baru &amp; bekas terpercaya di Indonesia.
              Semua produk dicek keasliannya dan bergaransi toko. Melayani
              pengiriman ke seluruh Indonesia.
            </p>
          </div>

          <div>
            <h4>Navigasi</h4>
            <ul className="footer-links">
              <li>
                <a href="#produk">Semua Produk</a>
              </li>
              <li>
                <a href="#produk">iPhone Baru</a>
              </li>
              <li>
                <a href="#produk">iPhone Bekas</a>
              </li>
              <li>
                <a href="#produk">Aksesoris</a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Kontak</h4>
            <ul className="footer-links">
              <li>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                >
                  <Mail size={14} />
                  WhatsApp
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-tertiary)', fontSize: '0.88rem' }}>
                <MapPin size={14} />
                Indonesia
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-tertiary)', fontSize: '0.88rem' }}>
                <Clock size={14} />
                Setiap hari, 09:00 - 21:00
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Toko Gladget. All rights reserved.</p>
          <p>Gadget Pilihan, Harga Terpercaya.</p>
        </div>
      </div>
    </footer>
  );
}
