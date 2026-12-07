
import axios from "axios";
import { useEffect, useState } from "react";
import "./ShowProduct.css";

interface Product {
    id: string;
    name: string;
    data: {
        year: number;
        price: number;
        "CPU model": string;
        "Hard disk size": string;
    };
}

function ShowProduct({ collectionName }: { collectionName: string }) {

    const [products, setProducts] = useState<Product[]>([]);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Individual input states
    const [editName, setEditName] = useState("");
    const [editPrice, setEditPrice] = useState("");

    const API_URL = `https://api.restful-api.dev/collections/${collectionName}/objects`;

    const headers = {
        "x-api-key": "260c0512-b4f9-42a1-97e1-852c9c219dbf"
    };

    // GET PRODUCTS
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const response = await axios.get(API_URL, { headers });
                setProducts(response.data);
            } catch (error) {
                console.error(error);
                alert("Products not found.");
            }
        };

        loadProducts();
    }, [collectionName]);

    // DELETE PRODUCT
    const deleteProduct = async (id: string) => {
        try {
            await axios.delete(`${API_URL}/${id}`, { headers });

            setProducts((prev) =>
                prev.filter((product) => product.id !== id)
            );

        } catch (error) {
            console.error(error);
            alert("Product delete nahi ho saka.");
        }
    };

    // SAVE / UPDATE PRODUCT
    const saveProduct = async (product: Product) => {

        const updatedProduct: Product = {
            ...product,
            name: editName,
            data: {
                ...product.data,
                price: Number(editPrice)
            }
        };

        try {
            await axios.put(
                `${API_URL}/${product.id}`,
                {
                    name: updatedProduct.name,
                    data: updatedProduct.data
                },
                { headers }
            );

            setProducts((prev) =>
                prev.map((item) =>
                    item.id === product.id ? updatedProduct : item
                )
            );

            setEditingId(null);

        } catch (error) {
            console.error(error);
            alert("Product update nahi ho saka.");
        }
    };

    // START EDITING
    const startEditing = (product: Product) => {
        setEditName(product.name);
        setEditPrice(String(product.data?.price ?? ""));
        setEditingId(product.id);
    };

    return (
        <>
            <h1>Show Product</h1>

            {products.map((product) => (
                <div key={product.id}>

                    <h2>{product.name}</h2>

                    <pre>
                        {JSON.stringify(product.data ?? {}, null, 2)}
                    </pre>

                    {editingId === product.id ? (
                        <>
                            <input
                                type="text"
                                placeholder="Product Name"
                                value={editName}
                                onChange={(event) =>
                                    setEditName(event.target.value)
                                }
                            />

                            <input
                                type="number"
                                placeholder="Product Price"
                                value={editPrice}
                                onChange={(event) =>
                                    setEditPrice(event.target.value)
                                }
                            />

                            <button onClick={() => saveProduct(product)}>
                                Save
                            </button>

                            <button onClick={() => setEditingId(null)}>
                                Cancel
                            </button>
                        </>
                    ) : (
                        <button onClick={() => startEditing(product)}>
                            Edit
                        </button>
                    )}

                    <button onClick={() => deleteProduct(product.id)}>
                        Delete
                    </button>

                </div>
            ))}
        </>
    );
}

export default ShowProduct;
