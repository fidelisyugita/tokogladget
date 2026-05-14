import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Smartphone,
  Cpu,
  Info,
} from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import {
  formatPrice,
  getConditionBadge,
  getWhatsAppUrl,
} from '../utils/helpers';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading } = useProduct(id);

  if (loading) {
    return (
      <div className="detail-page container">
        <div className="detail-back skeleton" style={{ width: 120, height: 20 }} />
        <div className="detail-grid" style={{ marginTop: 32 }}>
          <div className="skeleton" style={{ aspectRatio: '1', borderRadius: 20 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="skeleton skeleton-line short" />
            <div className="skeleton skeleton-line long" style={{ height: 32 }} />
            <div className="skeleton skeleton-line medium" style={{ height: 28 }} />
            <div className="skeleton" style={{ height: 140, borderRadius: 14 }} />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="detail-page container">
        <button className="detail-back" onClick={() => navigate('/')}>
          <ArrowLeft size={18} />
          Kembali
        </button>
        <div className="empty-state">
          <Info size={56} />
          <h3>Produk tidak ditemukan</h3>
          <p>Produk ini mungkin sudah tidak tersedia.</p>
        </div>
      </div>
    );
  }

  const hasImage = product.imageUrl && product.imageUrl.trim() !== '';
  const specs = product.specs || {};

  return (
    <div className="detail-page container">
      <button className="detail-back" onClick={() => navigate('/')}>
        <ArrowLeft size={18} />
        Kembali ke Beranda
      </button>

      <div className="detail-grid">
        {/* Image */}
        <div className="detail-image-section">
          <div className="detail-main-image">
            {hasImage ? (
              <img src={product.imageUrl} alt={product.name} />
            ) : (
              <div className="detail-placeholder">
                <Smartphone size={80} />
                <span style={{ fontSize: '0.9rem' }}>{product.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="detail-info">
          <div className="detail-category">{product.category}</div>

          <h1 className="detail-name">{product.name}</h1>

          <div className="detail-price-row">
            <div className="detail-price">
              <span className="currency">Rp </span>
              {formatPrice(product.price)}
            </div>
            <div className="detail-badges">
              <span className={`badge ${getConditionBadge(product.condition)}`}>
                {product.condition}
              </span>
            </div>
          </div>

          <p className="detail-description">{product.description}</p>

          {/* Specs */}
          {Object.keys(specs).length > 0 && (
            <div className="detail-specs">
              <h3>
                <Cpu size={16} />
                Spesifikasi
              </h3>
              <div className="spec-grid">
                {Object.entries(specs).map(([key, value]) => (
                  <div className="spec-item" key={key}>
                    <div className="spec-label">{key}</div>
                    <div className="spec-value">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick info */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {product.storage !== '-' && (
              <span>💾 {product.storage}</span>
            )}
            <span>🎨 {product.color}</span>
          </div>

          {/* CTA */}
          <div className="detail-actions">
            <a
              href={getWhatsAppUrl(product.name, 'order')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa-large"
            >
              <MessageCircle size={20} />
              Pesan via WhatsApp
            </a>
            <a
              href={getWhatsAppUrl(product.name, 'info')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wa-outline"
            >
              <Phone size={20} />
              Tanya Info Produk
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
