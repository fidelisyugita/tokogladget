import { CATEGORIES } from '../utils/helpers';

export default function CategoryFilter({ active, onChange }) {
  return (
    <div className="category-section container" id="produk">
      <h2 className="section-title">Produk Kami</h2>
      <p className="section-subtitle">
        Pilih kategori atau lihat semua produk tersedia
      </p>
      <div className="category-filter">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${active === cat ? 'active' : ''}`}
            onClick={() => onChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
