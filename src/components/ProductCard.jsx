import { useNavigate } from 'react-router-dom';
import { MessageCircle, Smartphone } from 'lucide-react';
import { formatPrice, getConditionBadge, getWhatsAppUrl } from '../utils/helpers';

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleWaClick = (e) => {
    e.stopPropagation();
    window.open(getWhatsAppUrl(product.name, 'order'), '_blank');
  };

  const hasImage = product.imageUrl && product.imageUrl.trim() !== '';

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-card-image">
        {hasImage ? (
          <img src={product.imageUrl} alt={product.name} loading="lazy" />
        ) : (
          <div className="product-placeholder">
            <div className="placeholder-icon">
              <Smartphone size={28} />
            </div>
            <span className="placeholder-name">{product.name}</span>
          </div>
        )}
        <div className="product-card-badges">
          <span className={`badge ${getConditionBadge(product.condition)}`}>
            {product.condition}
          </span>
          {product.isFeatured && (
            <span className="badge badge-featured">★ Unggulan</span>
          )}
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-card-category">{product.category}</div>
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-specs">
          {product.storage !== '-' ? `${product.storage} · ` : ''}
          {product.color}
        </p>

        <div className="product-card-footer">
          <div className="product-card-price">
            <span className="currency">Rp</span>{' '}
            {formatPrice(product.price)}
          </div>
          <button className="btn-card-wa" onClick={handleWaClick}>
            <MessageCircle size={14} />
            Pesan
          </button>
        </div>
      </div>
    </div>
  );
}
