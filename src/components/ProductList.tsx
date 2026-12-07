import { useEffect, useState } from 'react';
import { deleteProduct, getProducts, updateProduct } from '../services/api';
import ProductCard from './ProductCard.tsx';
import type { Product } from '../types';

function ProductList({ collection }: { collection: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false; // purani request ka response ignore karne ke liye

    getProducts(collection)
      .then((data) => !ignore && setProducts(data))
      .catch(() => !ignore && setError('Products load nahi ho sake.'))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [collection]);

  const handleSave = async (updated: Product) => {
    try {
      await updateProduct(collection, updated);
      setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setError('');
      return true;
    } catch {
      setError('Product update nahi ho saka.');
      return false;
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(collection, id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setError('');
    } catch {
      setError('Product delete nahi ho saka.');
    }
  };

  if (loading) return <p className="info">Loading...</p>;

  return (
    <section>
      <h2 className="section-title">
        {collection} <span className="count">{products.length} products</span>
      </h2>

      {error && <p className="alert">{error}</p>}
      {!error && products.length === 0 && <p className="info">Koi product nahi mila.</p>}

      <div className="grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSave={handleSave}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;