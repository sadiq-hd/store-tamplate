export interface Product {
  id: string;
  name: string;
category: '' | 'ورق عنب' | 'سينابون';
  price: number;
  imageBase64: string;
   originalPrice?: number;        // السعر الأصلي قبل الخصم
  discount?: number;             // نسبة الخصم
  rating?: number;               // التقييم من 1-5
  reviewCount?: number;          // عدد المراجعات
  description?: string;          // وصف المنتج
  isNew?: boolean;              // منتج جديد
  isBestSeller?: boolean;       // الأكثر مبيعاً
}
