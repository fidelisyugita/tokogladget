import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, MessageCircle, Smartphone, Sun, Moon } from 'lucide-react';
import { getGeneralWhatsAppUrl } from '../utils/helpers';
import { useTheme } from '../hooks/useTheme';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand" onClick={() => setMobileOpen(false)}>
            <span className="brand-icon">
              <Smartphone size={18} color="#0a0a0f" />
            </span>
            <span className="brand-text">Toko Gladget</span>
          </Link>

          <ul className="navbar-links">
            <li>
              <Link to="/" className="active">
                Beranda
              </Link>
            </li>
            <li>
              <a href="#produk">Produk</a>
            </li>
            <li>
              <a href="#tentang">Tentang</a>
            </li>
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-wa desktop-only"
            >
              <MessageCircle size={16} />
              Chat Kami
            </a>

            <button
              className="navbar-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <Link to="/" className="active" onClick={() => setMobileOpen(false)}>
          Beranda
        </Link>
        <a href="#produk" onClick={() => setMobileOpen(false)}>
          Produk
        </a>
        <a href="#tentang" onClick={() => setMobileOpen(false)}>
          Tentang
        </a>
        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMobileOpen(false)}
          style={{ color: '#25d366' }}
        >
          <MessageCircle size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 8 }} />
          Chat via WhatsApp
        </a>
        <button 
          className="theme-toggle mobile-theme-toggle" 
          onClick={() => {
            toggleTheme();
            setMobileOpen(false);
          }}
          style={{ marginTop: 'auto', alignSelf: 'flex-start', padding: '12px 16px', display: 'flex', gap: '8px', alignItems: 'center' }}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          {theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
        </button>
      </div>
    </>
  );
}
