import { Component } from '@angular/core';
import { ProductItem } from '../product-item/product-item';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  imports: [ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products: Product[] = [
    { id: 1, name: 'Robe', price: '25 000 XAF', image: 'assets/images/products/product1.jpeg' },
    { id: 2, name: 'Chemise', price: '15 000 XAF', image: 'assets/images/products/product2.jpeg' },
    { id: 3, name: 'Pantalon', price: '20 000 XAF', image: 'assets/images/products/product3.png' },
    { id: 4, name: 'Veste', price: '35 000 XAF', image: 'assets/images/products/product4.png' },
    { id: 5, name: 'Jupe', price: '18 000 XAF', image: 'assets/images/products/product1.jpeg' },
    { id: 6, name: 'Pull', price: '22 000 XAF', image: 'assets/images/products/product2.jpeg' },
    { id: 7, name: 'Manteau', price: '45 000 XAF', image: 'assets/images/products/product3.png' },
    { id: 8, name: 'Short', price: '12 000 XAF', image: 'assets/images/products/product4.png' },
  ];
}
