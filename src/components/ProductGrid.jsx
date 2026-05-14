import { PackageOpen } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, loading }) {
  if (loading) {
    return (
      <div className="container product-section">
        <div className="loading-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div className="skeleton-card" key={i}>
              <div className="skeleton skeleton-image" />
              <div className="skeleton-body">
                <div className="skeleton skeleton-line short" />
                <div className="skeleton skeleton-line long" />
                <div className="skeleton skeleton-line medium" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="container product-section">
        <div className="empty-state">
          <PackageOpen size={56} />
          <h3>Belum ada produk</h3>
          <p>Produk untuk kategori ini belum tersedia. Coba kategori lain!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container product-section">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
