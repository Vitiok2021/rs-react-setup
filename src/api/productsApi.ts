const API_URL = 'https://fakestoreapi.com/products';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error('Error: ' + response.status);
  }

  const result: Product[] = await response.json();

  return result;
}
