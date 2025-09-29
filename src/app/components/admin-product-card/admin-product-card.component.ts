// admin-product-card.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-admin-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-product-card.component.html'
})
export class AdminProductCardComponent {
  @Input() product!: Product;
  @Output() onEdit = new EventEmitter<Product>();
  @Output() onDelete = new EventEmitter<Product>();

  editProduct() {
    this.onEdit.emit(this.product);
  }

  deleteProduct() {
    this.onDelete.emit(this.product);
  }

  getDiscountPercentage(): number {
    if (!this.product.originalPrice || this.product.originalPrice <= this.product.price) {
      return 0;
    }
    
    const discount = this.product.originalPrice - this.product.price;
    return Math.round((discount / this.product.originalPrice) * 100);
  }
}