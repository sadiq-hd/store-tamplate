# Grape Leaves & Cinnamon Rolls Store

> A modern e-commerce platform for ordering fresh grape leaves and cinnamon rolls, built with cutting-edge technologies

[![Angular](https://img.shields.io/badge/Angular-18-red?logo=angular)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10-orange?logo=firebase)](https://firebase.google.com/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

---

## Features

### For Customers
- **Easy browsing** - Simple and attractive interface for product display
- **Smart cart** - Add and remove products effortlessly
- **Discount system** - Display prices before and after discount
- **Product badges** - Highlight new and best-selling products
- **Auto calculation** - Calculate total with VAT included
- **WhatsApp integration** - Send orders directly via WhatsApp

### Admin Dashboard
- **Add products** - Comprehensive form for adding products
- **Edit & delete** - Full product management
- **Image upload** - Support for image upload with instant preview
- **Discount system** - Add discounts with percentage preview
- **Categories** - Organize products by category
- **Cloud storage** - Secure storage with Firebase

---

## Tech Stack

### Frontend
- **Angular 18** - Powerful framework for modern applications
- **TypeScript** - Strongly typed language
- **Standalone Components** - Modern and isolated component architecture
- **TailwindCSS** - Fast and flexible styling
- **Responsive Design** - Compatible with all devices

### Backend & Database
- **Firebase Firestore** - Fast NoSQL database
- **Real-time Sync** - Instant data synchronization
- **Base64 Images** - Store images directly in database

### Tools
- **Angular CLI** - Advanced development tools
- **RxJS** - Reactive programming
- **FormsModule** - Two-way data binding forms

---

## Installation & Setup

### Requirements
```bash
Node.js >= 18.x
npm >= 9.x
Angular CLI >= 18.x
```

### Installation Steps

1. **Clone the project**
```bash
git clone https://github.com/your-username/store-template.git
cd store-template
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup Firebase**
```bash
# Create a project in Firebase Console
# Copy connection credentials to src/environments/environment.ts
```

4. **Run the project**
```bash
ng serve
```

5. **Open browser**
```
http://localhost:4200
```

---

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/              # Navigation bar
│   │   ├── product-card/        # Product card (display)
│   │   └── admin-product-card/  # Product card (admin)
│   ├── pages/
│   │   ├── home/                # Home page
│   │   ├── cart/                # Cart page
│   │   └── admin/               # Admin dashboard
│   ├── services/
│   │   ├── product.service.ts   # Product service
│   │   └── cart.service.ts      # Cart service
│   ├── models/
│   │   └── product.ts           # Product model
│   └── app.routes.ts            # App routes
├── environments/
│   ├── environment.ts           # Development settings
│   └── environment.prod.ts      # Production settings
└── styles.css                   # Global styles
```

---

## Configuration

### Firebase Configuration

Create file `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  },
  whatsappNumber: '966XXXXXXXXX'
};
```

---

## Pages

### Home Page (`/`)
- Display products in horizontal scrollable layout
- Categorized view (Grape Leaves / Cinnamon Rolls)
- Add to cart directly
- Floating cart button

### Cart Page (`/cart`)
- Display added products
- Modify quantities
- Calculate total with tax
- Send order via WhatsApp

### Admin Dashboard (`/admin`)
- Add/edit product form
- Display products horizontally (mobile) or Grid (desktop)
- Delete products
- Filter by category

---

## Design

### Main Colors
- **Pink**: `#ec4899` - Interactive elements
- **Purple**: `#9333ea` - Gradients
- **Green**: `#16a34a` - Positive actions
- **Red**: `#dc2626` - Delete and alerts

### Responsive Breakpoints
```css
sm: 640px   /* Large phones */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Large screens */
```

---

## Data Model

### Product Model
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  category: 'ورق عنب' | 'سينابون';
  imageBase64: string;
  description?: string;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
}
```

---

## Firebase Free Tier Limits

### Firestore
- **Storage**: 1 GB
- **Reads**: 50,000 / day
- **Writes**: 20,000 / day
- **Deletes**: 20,000 / day

### Estimation for 20 Products
- **Storage usage**: ~20 MB (2% of available)
- **Free tier lifetime**: Years without worry

---

## Future Development

### Roadmap
- [ ] User authentication system
- [ ] Order tracking
- [ ] Rating system
- [ ] New order notifications
- [ ] Sales reports
- [ ] Coupon system
- [ ] Multi-language support
- [ ] Mobile app (Flutter/React Native)

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the project
2. Create a Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Developer

**Made with love using Angular & Firebase**

### Contact
- GitHub: [@your-username](https://github.com/your-username)
- Email: your.email@example.com
- LinkedIn: [Your Name](https://linkedin.com/in/your-profile)

---

## Acknowledgments

- [Angular Team](https://angular.io/) - For the amazing framework
- [Firebase](https://firebase.google.com/) - For the cloud infrastructure
- [Tailwind CSS](https://tailwindcss.com/) - For rapid styling
- Arab Developer Community

---

## Notes

### Performance Tips
- Use Lazy Loading for large pages
- Compress images before upload
- Use Service Worker for caching

### Security
- Don't share Firebase credentials in Git
- Use Environment Variables
- Enable Firebase Security Rules

---

**If you like this project, don't forget to give it a star!**