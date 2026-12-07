export interface Collection {
  collectionName: string;
  objectCount: number;
}

export interface Product {
  id: string;
  name: string;
  data: { price?: number; [key: string]: unknown } | null;
}