import { Component, input } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

@Component({
  selector: 'app-product-item',
  imports: [],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  product = input.required<Product>();
}
