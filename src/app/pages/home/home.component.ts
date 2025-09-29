// home.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  imports: [CommonModule, RouterModule, NavbarComponent, ProductCardComponent],
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  cart: { [key: string]: number } = {};

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  async ngOnInit() {
    // تحميل المنتجات من Firebase
    this.products = await this.productService.getProducts();
    
    // إذا ما فيه منتجات، نضيف منتجات تجريبية
    if (!this.products.length) {
      await this.loadInitialProducts();
    }
    
    // مراقبة تغييرات السلة
    this.cartService.cartItems$.subscribe(items => {
      this.cart = {};
      items.forEach(item => {
        this.cart[item.product.id] = item.quantity;
      });
    });
  }

  async loadInitialProducts() {
    const defaultProducts: Product[] = [
      { id: '1', name: 'ورق عنب عادي', category: 'ورق عنب', price: 35, imageBase64: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZTVmN2ZhIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjZweCIgZmlsbD0iIzY2NzA4NSI+MjAweDIwMDwvdGV4dD48L3N2Zz4=' },
      { id: '2', name: 'ورق عنب سبايسي', category: 'ورق عنب', price: 38, imageBase64: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjZweCIgZmlsbD0iIzY2NzA4NSI+MjAweDIwMDwvdGV4dD48L3N2Zz4=' },
      { id: '3', name: 'ورق عنب بدبس رمان', category: 'ورق عنب', price: 40, imageBase64: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZWZmNmZmIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjZweCIgZmlsbD0iIzY2NzA4NSI+MjAweDIwMDwvdGV4dD48L3N2Zz4=' },
      { id: '4', name: 'فتة ورق عنب', category: 'ورق عنب', price: 45, imageBase64: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjlmYWZiIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjZweCIgZmlsbD0iIzY2NzA4NSI+MjAweDIwMDwvdGV4dD48L3N2Zz4=' },
      { id: '5', name: 'سينابون نوتيلا', category: 'سينابون', price: 30, imageBase64: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmVmM2MyIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjZweCIgZmlsbD0iIzkyNDAwZSI+MjAweDIwMDwvdGV4dD48L3N2Zz4=' },
      { id: '6', name: 'سينابون لوتس', category: 'سينابون', price: 32, imageBase64: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmJmNGU2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjZweCIgZmlsbD0iIzkyNTIwZSI+MjAweDIwMDwvdGV4dD48L3N2Zz4=' },
      { id: '7', name: 'سينابون كراميل', category: 'سينابون', price: 28, imageBase64: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZmVmN2NkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjZweCIgZmlsbD0iIzkyNTIwZSI+MjAweDIwMDwvdGV4dD48L3N2Zz4=' },
    ];
    
    // حفظ المنتجات التجريبية في Firebase
    for (const product of defaultProducts) {
      await this.productService.saveProduct(product);
    }
    
    // إعادة تحميل المنتجات
    this.products = await this.productService.getProducts();
  }

  getCategoryList(category: 'ورق عنب' | 'سينابون') {
    return this.products.filter(p => p.category === category);
  }

  addToCart(id: string) {
    const product = this.products.find(p => p.id === id);
    if (product) {
      this.cartService.addToCart(product, 1);
    }
  }

  removeFromCart(id: string) {
    this.cartService.decreaseQuantity(id);
  }

  getTotal(): number {
    return this.cartService.getTotalPrice();
  }

  getTotalCartItems(): number {
    return this.cartService.getTotalItems();
  }

  hasItemsInCart(): boolean {
    return this.getTotalCartItems() > 0;
  }
}