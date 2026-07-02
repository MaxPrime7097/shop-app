import { Component, input, output } from '@angular/core';
import { Product } from '../../models/product.model';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-modal-product-view',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './modal-product-view.html',
  styleUrl: './modal-product-view.css',
})
export class ModalProductView {
  product = input<Product>();
  close = output<void>();
  favoriteAdded = output<Product>();

  onClose() {
    this.close.emit();
  }

  onAddToFavorites() {
    const p = this.product();
    if (p) {
      this.favoriteAdded.emit(p);
    }
  }
}
