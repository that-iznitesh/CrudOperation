import { useState, useEffect } from 'react'
import './App.css'
import axios from "axios";
import ShowProduct from './ShowProduct.tsx';

interface Collection {
  collectionName: string;
  objectCount: number;
}


function App() {
  const [cols, setCols] = useState<Collection[]>([]);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);

  const loadData = async()=>{
    try{
        const res= await axios.get(
         'https://api.restful-api.dev/collections',
          { headers: { 'x-api-key': '260c0512-b4f9-42a1-97e1-852c9c219dbf' } }
        );
        console.log(res.data);
        const data: Collection[] = res.data.map((col:Collection) => ({
          collectionName: col.collectionName,
          objectCount: col.objectCount
        }));
        setCols(data);
    }
    catch(error){
         console.log(error);
    }
  }
  useEffect(() => {
    loadData();
  },[]);

  return (
    <>
      <h1>The Details of collection are below</h1>

      <div>
        {cols.map((col: Collection) => (
          <button
            key={col.collectionName}
            onClick={() => setSelectedCollection(col.collectionName)}
            aria-pressed={selectedCollection === col.collectionName}
          >
            {col.collectionName}
          </button>
        ))}
      </div>

      {selectedCollection && <ShowProduct collectionName={selectedCollection} />}
    </>
  )
}

export default App
