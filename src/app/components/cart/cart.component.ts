// cart.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { CartService, CartItem } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, NavbarComponent],
  templateUrl: './cart.component.html'
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  
  // Form fields
  phoneNumber: string = '';
  deliveryOption: 'pickup' | 'delivery' = 'pickup';
  address: string = '';
  notes: string = '';

  constructor(private cartService: CartService) {}

  ngOnInit() {
    // Subscribe to cart changes
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
    });
  }

  // Check if cart has items
  hasItemsInCart(): boolean {
    return this.cartItems.length > 0;
  }

  // Get cart items
  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  // Add item to cart
  addToCart(productId: string) {
    this.cartService.increaseQuantity(productId);
  }

  // Remove item from cart
  removeFromCart(productId: string) {
    this.cartService.decreaseQuantity(productId);
  }

  // Get total cart items count
  getTotalCartItems(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

  // Get total cart value
  getTotal(): number {
    return this.cartItems.reduce((total, item) => total + item.totalPrice, 0);
  }

  // Form validation
  isFormValid(): boolean {
    const hasPhone = this.phoneNumber.trim().length > 0;
    const hasValidDelivery = this.deliveryOption === 'pickup' || 
                           (this.deliveryOption === 'delivery' && this.address.trim().length > 0);
    
    return hasPhone && hasValidDelivery && this.hasItemsInCart();
  }

  // Send order via WhatsApp
  sendOrderOnWhatsApp() {
    if (!this.isFormValid()) {
      alert('يرجى ملء جميع البيانات المطلوبة');
      return;
    }

    // Build items list
    const items = this.cartItems
      .map(item => `${item.quantity}x ${item.product.name} - ${item.totalPrice} ريال`)
      .join('%0A');

    const total = this.getTotal();
    const deliveryText = this.deliveryOption === 'pickup' ? 'استلام من المحل' : 'توصيل للمنزل';
    const addressText = this.deliveryOption === 'delivery' ? `%0A📍 العنوان: ${this.address}` : '';
    const notesText = this.notes.trim() ? `%0A📝 ملاحظات: ${this.notes}` : '';
    
    const message = `السلام عليكم، أبغى أطلب الطلبات التالية:%0A%0A📦 *المنتجات:*%0A${items}%0A%0A💰 *المجموع الكلي:* ${total} ريال%0A📱 *رقم الجوال:* ${this.phoneNumber}%0A🚚 *طريقة الاستلام:* ${deliveryText}${addressText}${notesText}%0A%0Aأنتظر تأكيدكم، وشكراً مقدمًا 🌷`;
    
    const phone = '966553065029';
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
    
    // Clear cart after sending order
    this.cartService.clearCart();
    
    // Show success message
    alert('تم إرسال طلبك بنجاح! سيتم التواصل معك قريباً');
  }
}