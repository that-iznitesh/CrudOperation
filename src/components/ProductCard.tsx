import { useState } from 'react';
import type { Product } from '../types';

interface Props {
  product: Product;
  onSave: (product: Product) => Promise<boolean>;
  onDelete: (id: string) => void;
}

function ProductCard({ product, onSave, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(product.name);
  const [price, setPrice] = useState(String(product.data?.price ?? ''));

  const startEditing = () => {
    setName(product.name);
    setPrice(String(product.data?.price ?? ''));
    setIsEditing(true);
  };

  const handleSave = async () => {
    const ok = await onSave({
      ...product,
      name: name.trim(),
      data: { ...product.data, price: Number(price) },
    });
    if (ok) setIsEditing(false);
  };

  const canSave = name.trim() !== '' && price !== '';

  return (
    <article className="card">
      <h3>{product.name}</h3>

      <dl className="details">
        {Object.entries(product.data ?? {}).map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{String(value)}</dd>
          </div>
        ))}
      </dl>

      {isEditing ? (
        <div className="form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Product name"
          />
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
          />
          <div className="actions">
            <button className="btn primary" onClick={handleSave} disabled={!canSave}>
              Save
            </button>
            <button className="btn" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="actions">
          <button className="btn" onClick={startEditing}>
            Edit
          </button>
          <button className="btn danger" onClick={() => onDelete(product.id)}>
            Delete
          </button>
        </div>
      )}
    </article>
  );
}

export default ProductCard;