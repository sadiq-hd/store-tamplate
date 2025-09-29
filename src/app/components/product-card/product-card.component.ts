import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() qty: number = 0;

  // وضع المسؤول (لإظهار أزرار تعديل وحذف)
  @Input() adminMode: boolean = false;

  @Output() add = new EventEmitter<string>();
  @Output() remove = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  addToCart() {
    this.add.emit(this.product.id);
  }

  increaseQty() {
    this.add.emit(this.product.id);
  }

  decreaseQty() {
    if (this.qty > 0) {
      this.remove.emit(this.product.id);
    }
  }

  editProduct() {
    this.edit.emit(this.product.id);
  }

  deleteProduct() {
    this.delete.emit(this.product.id);
  }

  getStarsArray(): number[] {
    return [1, 2, 3, 4, 5];
  }

  hasDiscount(): boolean {
    return !!(this.product.originalPrice && 
              this.product.originalPrice > this.product.price);
  }

  getDiscountPercentage(): number {
    if (!this.hasDiscount()) return 0;
    const discount = this.product.originalPrice! - this.product.price;
    return Math.round((discount / this.product.originalPrice!) * 100);
  }
}
