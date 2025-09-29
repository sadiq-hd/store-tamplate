// admin.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { AdminProductCardComponent } from '../../components/admin-product-card/admin-product-card.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent, AdminProductCardComponent],
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  products: Product[] = [];
  selectedCategory: string = '';
  preview: string = '';
  isEditing: boolean = false;
  editingProductId: string = '';

  newProduct: Partial<Product> = {
    name: '',
    price: 0,
    category: undefined,
    imageBase64: '',
    description: '',
    originalPrice: undefined,
    rating: undefined,
    reviewCount: 0,
    isNew: false,
    isBestSeller: false
  };

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  async loadProducts() {
    this.products = await this.productService.getProducts();
  }

  get filteredProducts(): Product[] {
    if (!this.selectedCategory) {
      return this.products;
    }
    return this.products.filter(p => p.category === this.selectedCategory);
  }

  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('يرجى اختيار ملف صورة صحيح');
        return;
      }

      if (file.size > 10 * 1024 * 1024) {
        alert('حجم الصورة يجب أن يكون أقل من 10 ميجابايت');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.preview = e.target.result;
        this.newProduct.imageBase64 = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage() {
    this.preview = '';
    this.newProduct.imageBase64 = '';
  }

  isFormValid(): boolean {
    const hasName = !!this.newProduct.name?.trim();
    const hasCategory = !!this.newProduct.category;
    const hasImage = !!this.newProduct.imageBase64;
    const hasOriginalPrice = !!this.newProduct.originalPrice && this.newProduct.originalPrice > 0;
    
    // إذا كان هناك سعر بعد الخصم، يجب أن يكون أقل من السعر الأصلي
    const validDiscountPrice = !this.newProduct.price || 
                               (this.newProduct.price > 0 && 
                                (!this.newProduct.originalPrice || this.newProduct.price <= this.newProduct.originalPrice));
    
    return hasName && hasCategory && hasImage && hasOriginalPrice && validDiscountPrice;
  }

  async saveProduct() {
    if (!this.isFormValid()) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    // إذا لم يتم إدخال سعر بعد الخصم، استخدم السعر الأصلي
    const finalPrice = this.newProduct.price && this.newProduct.price > 0 
      ? this.newProduct.price 
      : this.newProduct.originalPrice!;

    const product: Product = {
      id: this.isEditing ? this.editingProductId : this.generateId(),
      name: this.newProduct.name!.trim(),
      price: finalPrice,
      category: this.newProduct.category! as 'ورق عنب' | 'سينابون',
      imageBase64: this.newProduct.imageBase64!,
      description: this.newProduct.description?.trim() || undefined,
      originalPrice: this.newProduct.originalPrice || undefined,
      rating: this.newProduct.rating || undefined,
      reviewCount: this.newProduct.reviewCount || 0,
      isNew: this.newProduct.isNew || false,
      isBestSeller: this.newProduct.isBestSeller || false
    };

    try {
      await this.productService.saveProduct(product);
      await this.loadProducts();
      this.resetForm();
      
      let message = this.isEditing ? 'تم تحديث المنتج بنجاح!' : 'تم حفظ المنتج بنجاح!';
      if (product.originalPrice && product.originalPrice > product.price) {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        message += `\nتم تطبيق خصم ${discount}%`;
      }
      if (product.isNew) message += '\nتم تمييزه كمنتج جديد';
      if (product.isBestSeller) message += '\nتم تمييزه كالأكثر مبيعاً';
      
      alert(message);
    } catch (error) {
      console.error('Error saving product:', error);
      alert('حدث خطأ أثناء حفظ المنتج');
    }
  }

  editProduct(product: Product) {
    this.isEditing = true;
    this.editingProductId = product.id;
    this.newProduct = { ...product };
    this.preview = product.imageBase64;
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit() {
    this.isEditing = false;
    this.editingProductId = '';
    this.resetForm();
  }

  calculateDiscountPercentage(): number {
    if (!this.newProduct.originalPrice || !this.newProduct.price || 
        this.newProduct.originalPrice <= this.newProduct.price) {
      return 0;
    }
    
    const discount = this.newProduct.originalPrice - this.newProduct.price;
    return Math.round((discount / this.newProduct.originalPrice) * 100);
  }

  private generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  resetForm() {
    this.isEditing = false;
    this.editingProductId = '';
    this.newProduct = {
      name: '',
      price: 0,
      category: undefined,
      imageBase64: '',
      description: '',
      originalPrice: undefined,
      rating: undefined,
      reviewCount: 0,
      isNew: false,
      isBestSeller: false
    };
    this.preview = '';
  }

  confirmDelete(product: Product) {
    const confirmed = confirm(`هل أنت متأكد من حذف "${product.name}"؟\n\nهذا الإجراء لا يمكن التراجع عنه.`);
    
    if (confirmed) {
      this.deleteProduct(product.id);
    }
  }

  async deleteProduct(id: string) {
    try {
      await this.productService.deleteProduct(id);
      await this.loadProducts();
      
      alert('تم حذف المنتج بنجاح');
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('حدث خطأ أثناء حذف المنتج');
    }
  }

  getProductCount(category: string): number {
    return this.products.filter(p => p.category === category).length;
  }
}