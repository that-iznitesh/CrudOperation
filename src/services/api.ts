import axios from 'axios';
import type { Collection, Product } from '../types';

const api = axios.create({
  baseURL: 'https://api.restful-api.dev',
  headers: { 'x-api-key': import.meta.env.VITE_API_KEY },
});

export const getCollections = async () => {
  const res = await api.get<Collection[]>('/collections');
  return res.data;
};

export const getProducts = async (collection: string) => {
  const res = await api.get<Product[]>(`/collections/${collection}/objects`);
  return res.data;
};

export const updateProduct = (collection: string, product: Product) =>
  api.put(`/collections/${collection}/objects/${product.id}`, {
    name: product.name,
    data: product.data,
  });

export const deleteProduct = (collection: string, id: string) =>
  api.delete(`/collections/${collection}/objects/${id}`);