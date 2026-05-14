import { useState } from 'react';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import { useProducts } from '../hooks/useProducts';

export default function Home() {
  const [category, setCategory] = useState('Semua');
  const { products, loading } = useProducts(category);

  return (
    <>
      <Hero />
      <CategoryFilter active={category} onChange={setCategory} />
      <ProductGrid products={products} loading={loading} />
    </>
  );
}
