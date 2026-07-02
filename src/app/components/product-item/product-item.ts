import { Component, input, output } from '@angular/core';
import { Product } from '../../models/product.model';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-product-item',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  product = input.required<Product>();

  displayProductViewModal = output<Product>();

  onProductClick() {
    this.displayProductViewModal.emit(this.product());
  }
}
