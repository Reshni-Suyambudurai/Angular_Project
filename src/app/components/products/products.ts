import { Component, OnInit, inject, signal } from '@angular/core';
import { ProductService } from '../../services/product';
import { Product } from '../../types/product';
import { CurrencyFormatPipe } from '../../pipes/currency-format.pipe';

@Component({
  selector: 'app-products',
  imports: [CurrencyFormatPipe],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private readonly productService = inject(ProductService);

  readonly allProducts = signal<Product[]>([]);
  readonly visibleProducts = signal<Product[]>([]);
  readonly searchName = signal('');

  ngOnInit(): void {
    this.loadAllProducts();
  }

  loadAllProducts(): void {
    const products = this.productService.getAll();
    this.allProducts.set(products);
    this.visibleProducts.set(products);
  }

  onNameInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchName.set(target.value);
  }

  findByName(): void {
    const filtered = this.productService.getByName(this.searchName());
    this.visibleProducts.set(filtered);
  }

  reset(): void {
    this.searchName.set('');
    this.loadAllProducts();
  }
}
