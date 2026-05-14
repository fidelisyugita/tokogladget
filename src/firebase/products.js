import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  orderBy,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isConfigured } from './config';

const COLLECTION = 'products';

export async function fetchProducts(categoryFilter) {
  if (!isConfigured || !db) return null;

  try {
    let q;
    if (categoryFilter && categoryFilter !== 'Semua') {
      q = query(
        collection(db, COLLECTION),
        where('isAvailable', '==', true),
        where('category', '==', categoryFilter),
        orderBy('createdAt', 'desc')
      );
    } else {
      q = query(
        collection(db, COLLECTION),
        where('isAvailable', '==', true),
        orderBy('createdAt', 'desc')
      );
    }
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.error('Firestore fetchProducts error:', err);
    return null;
  }
}

export async function fetchProductById(productId) {
  if (!isConfigured || !db) return null;

  try {
    const snap = await getDoc(doc(db, COLLECTION, productId));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() };
  } catch (err) {
    console.error('Firestore fetchProductById error:', err);
    return null;
  }
}

export async function seedProducts(products) {
  if (!isConfigured || !db) {
    console.warn('Firebase not configured — cannot seed.');
    return;
  }
  const col = collection(db, COLLECTION);
  for (const p of products) {
    await addDoc(col, { ...p, createdAt: serverTimestamp() });
  }
  console.log(`Seeded ${products.length} products.`);
}
