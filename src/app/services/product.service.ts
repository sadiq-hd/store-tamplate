import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  setDoc,
  getDoc
} from 'firebase/firestore';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private db;
  private productsCollection = 'products';

  constructor() {
    const app = initializeApp(environment.firebase);
    this.db = getFirestore(app);
  }

  async getProducts(): Promise<Product[]> {
    try {
      const querySnapshot = await getDocs(collection(this.db, this.productsCollection));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Product));
    } catch (error) {
      console.error('Error getting products:', error);
      return [];
    }
  }

  async saveProduct(product: Product): Promise<void> {
    try {
      // تنظيف البيانات: حذف الحقول undefined
      const cleanProduct: any = {
        name: product.name,
        price: product.price,
        category: product.category,
        imageBase64: product.imageBase64
      };

      // إضافة الحقول الاختيارية فقط إذا كانت موجودة
      if (product.description) cleanProduct.description = product.description;
      if (product.originalPrice) cleanProduct.originalPrice = product.originalPrice;
      if (product.rating) cleanProduct.rating = product.rating;
      if (product.reviewCount !== undefined) cleanProduct.reviewCount = product.reviewCount;
      if (product.isNew !== undefined) cleanProduct.isNew = product.isNew;
      if (product.isBestSeller !== undefined) cleanProduct.isBestSeller = product.isBestSeller;

      if (product.id) {
        // محاولة التحقق إذا المنتج موجود في Firebase
        const productRef = doc(this.db, this.productsCollection, product.id);
        const docSnap = await getDoc(productRef);
        
        if (docSnap.exists()) {
          // تحديث منتج موجود
          await updateDoc(productRef, cleanProduct);
        } else {
          // المنتج مو موجود، نضيفه كمنتج جديد
          await addDoc(collection(this.db, this.productsCollection), cleanProduct);
        }
      } else {
        // إضافة منتج جديد
        await addDoc(collection(this.db, this.productsCollection), cleanProduct);
      }
    } catch (error) {
      console.error('Error saving product:', error);
      throw error;
    }
  }

  async deleteProduct(id: string): Promise<void> {
    try {
      await deleteDoc(doc(this.db, this.productsCollection, id));
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
}