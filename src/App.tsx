import { useEffect, useState } from 'react';
import { getCollections } from './services/api';
import ProductList from './components/ProductList.tsx';
import type { Collection } from './types';

function App() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getCollections()
      .then(setCollections)
      .catch(() => setError('Collections does not load.'));
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Product Manager</h1>
      </header>

      {error && <p className="alert">{error}</p>}

      <div className="chips">
        {collections.map((col) => (
          <button
            key={col.collectionName}
            className={`chip ${selected === col.collectionName ? 'active' : ''}`}
            onClick={() => setSelected(col.collectionName)}
          >
            {col.collectionName}
            <span className="badge">{col.objectCount}</span>
          </button>
        ))}
      </div>


      {selected && <ProductList key={selected} collection={selected} />}
    </div>
  );
}

export default App;