// cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product';

export interface CartItem {
  product: Product;
  quantity: number;
  totalPrice: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private storageKey = 'client-cart';
  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  
  // Observable للاشتراك في تغييرات السلة
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {
    // تحميل السلة من localStorage عند بدء التطبيق
    this.loadCartFromStorage();
  }

  // تحميل السلة من localStorage
  private loadCartFromStorage(): void {
    const cartData = localStorage.getItem(this.storageKey);
    if (cartData) {
      try {
        const cartItems = JSON.parse(cartData);
        this.cartItemsSubject.next(cartItems);
      } catch (error) {
        console.error('Error loading cart from storage:', error);
        this.cartItemsSubject.next([]);
      }
    }
  }

  // حفظ السلة في localStorage
  private saveCartToStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.cartItemsSubject.value));
  }

  // الحصول على عناصر السلة الحالية
  getCartItems(): CartItem[] {
    return this.cartItemsSubject.value;
  }

  // إضافة منتج للسلة
  addToCart(product: Product, quantity: number = 1): void {
    const currentItems = this.getCartItems();
    const existingItemIndex = currentItems.findIndex(item => item.product.id === product.id);

    if (existingItemIndex > -1) {
      // إذا كان المنتج موجود، زيادة الكمية
      currentItems[existingItemIndex].quantity += quantity;
      currentItems[existingItemIndex].totalPrice = 
        currentItems[existingItemIndex].quantity * product.price;
    } else {
      // إضافة منتج جديد
      const newItem: CartItem = {
        product,
        quantity,
        totalPrice: product.price * quantity
      };
      currentItems.push(newItem);
    }

    this.cartItemsSubject.next(currentItems);
    this.saveCartToStorage();
  }

  // زيادة كمية منتج معين
  increaseQuantity(productId: string): void {
    const currentItems = this.getCartItems();
    const itemIndex = currentItems.findIndex(item => item.product.id === productId);
    
    if (itemIndex > -1) {
      currentItems[itemIndex].quantity++;
      currentItems[itemIndex].totalPrice = 
        currentItems[itemIndex].quantity * currentItems[itemIndex].product.price;
      
      this.cartItemsSubject.next(currentItems);
      this.saveCartToStorage();
    }
  }

  // تقليل كمية منتج معين
  decreaseQuantity(productId: string): void {
    const currentItems = this.getCartItems();
    const itemIndex = currentItems.findIndex(item => item.product.id === productId);
    
    if (itemIndex > -1) {
      currentItems[itemIndex].quantity--;
      
      if (currentItems[itemIndex].quantity <= 0) {
        // إزالة المنتج إذا أصبحت الكمية صفر
        currentItems.splice(itemIndex, 1);
      } else {
        // تحديث السعر الإجمالي
        currentItems[itemIndex].totalPrice = 
          currentItems[itemIndex].quantity * currentItems[itemIndex].product.price;
      }
      
      this.cartItemsSubject.next(currentItems);
      this.saveCartToStorage();
    }
  }

  // إزالة منتج من السلة نهائياً
  removeFromCart(productId: string): void {
    const currentItems = this.getCartItems();
    const filteredItems = currentItems.filter(item => item.product.id !== productId);
    
    this.cartItemsSubject.next(filteredItems);
    this.saveCartToStorage();
  }

  // مسح السلة بالكامل
  clearCart(): void {
    this.cartItemsSubject.next([]);
    localStorage.removeItem(this.storageKey);
  }

  // الحصول على عدد المنتجات الإجمالي
  getTotalItems(): number {
    return this.getCartItems().reduce((total, item) => total + item.quantity, 0);
  }

  // الحصول على السعر الإجمالي
  getTotalPrice(): number {
    return this.getCartItems().reduce((total, item) => total + item.totalPrice, 0);
  }

  // التحقق من وجود منتج معين في السلة
  isInCart(productId: string): boolean {
    return this.getCartItems().some(item => item.product.id === productId);
  }

  // الحصول على كمية منتج معين
  getProductQuantity(productId: string): number {
    const item = this.getCartItems().find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  }

  // تحديث كمية منتج معين مباشرة
  updateQuantity(productId: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const currentItems = this.getCartItems();
    const itemIndex = currentItems.findIndex(item => item.product.id === productId);
    
    if (itemIndex > -1) {
      currentItems[itemIndex].quantity = quantity;
      currentItems[itemIndex].totalPrice = 
        quantity * currentItems[itemIndex].product.price;
      
      this.cartItemsSubject.next(currentItems);
      this.saveCartToStorage();
    }
  }
}