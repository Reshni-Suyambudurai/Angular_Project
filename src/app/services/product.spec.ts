import { TestBed } from '@angular/core/testing';

import { ProductService } from './product';

describe('ProductService', () => {
  let service: ProductService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getAll should return 5 products', () => {
    expect(service.getAll().length).toBe(5);
  });

  it('getByName should filter products by name', () => {
    const results = service.getByName('laptop');
    expect(results.length).toBe(1);
    expect(results[0].name).toBe('Laptop Pro 14');
  });

  it('getByName with empty string should return all products', () => {
    expect(service.getByName('').length).toBe(5);
  });
});
