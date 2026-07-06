import { Injectable } from '@angular/core';
import { Product } from '../types/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly products: Product[] = [
    { id: 1, name: 'Laptop Pro 14', category: 'Electronics', price: 1299 },
    { id: 2, name: 'Coffee Mug', category: 'Kitchen', price: 12 },
    { id: 3, name: 'Wireless Mouse', category: 'Electronics', price: 25 },
    { id: 4, name: 'Notebook A5', category: 'Stationery', price: 7 },
    { id: 5, name: 'Desk Lamp', category: 'Home', price: 32 },
  ];

  getAll(): Product[] {
    return [...this.products];
  }

  getByName(name: string): Product[] {
    const normalizedName = name.trim().toLowerCase();

    if (!normalizedName) {
      return this.getAll();
    }

    return this.products.filter((product) =>
      product.name.toLowerCase().includes(normalizedName)
    );
  }
}
