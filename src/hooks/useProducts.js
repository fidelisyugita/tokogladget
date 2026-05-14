import { useState, useEffect, useCallback } from 'react';
import { fetchProducts, fetchProductById } from '../firebase/products';
import { isConfigured } from '../firebase/config';
import demoProducts from '../data/demoProducts';

export function useProducts(category) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (isConfigured) {
        const data = await fetchProducts(category);
        if (data) {
          setProducts(data);
        } else {
          setProducts(filterDemo(category));
        }
      } else {
        // Use demo data; simulate network delay
        await new Promise((r) => setTimeout(r, 400));
        setProducts(filterDemo(category));
      }
    } catch (err) {
      console.error(err);
      setError('Gagal memuat produk');
      setProducts(filterDemo(category));
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    load();
  }, [load]);

  return { products, loading, error, reload: load };
}

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        if (isConfigured) {
          const data = await fetchProductById(id);
          if (!cancelled) {
            setProduct(data || demoProducts.find((p) => p.id === id) || null);
          }
        } else {
          await new Promise((r) => setTimeout(r, 300));
          if (!cancelled) {
            setProduct(demoProducts.find((p) => p.id === id) || null);
          }
        }
      } catch {
        if (!cancelled) {
          setProduct(demoProducts.find((p) => p.id === id) || null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return { product, loading };
}

function filterDemo(category) {
  if (!category || category === 'Semua') return demoProducts;
  return demoProducts.filter((p) => p.category === category);
}
