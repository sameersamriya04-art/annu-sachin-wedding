/**
 * Production-ready seam. Today the catalogue comes from src/data/catalog.ts.
 * Later, implement CatalogService against a real backend (product database / admin
 * dashboard — e.g. Shopify, Medusa, Strapi or a custom API) and swap `catalog` below.
 * Orders, payments (e.g. Razorpay) and shipping should live behind similar
 * interfaces on the server — never in this front-end.
 */
import { CATEGORIES, PRODUCTS, type Category, type Product } from '../data/catalog';

export interface CatalogService {
  listCategories(): Promise<Category[]>;
  listProducts(filter?: { category?: string }): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
}

export interface OrderService {
  /** Not implemented in the demo: enquiries go to WhatsApp instead. */
  createOrder(lines: { productId: string; size: string; qty: number }[]): Promise<{ orderId: string }>;
}

export const localCatalog: CatalogService = {
  listCategories: async () => CATEGORIES,
  listProducts: async (f) => PRODUCTS.filter((p) => !f?.category || p.category === f.category),
  getProduct: async (id) => PRODUCTS.find((p) => p.id === id),
};

export const catalog = localCatalog;
