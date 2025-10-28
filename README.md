# ShopUp - Modern E-Commerce Store

A full-featured e-commerce application built with **Next.js 16**, **React 19**, **Redux Toolkit**, and **Tailwind CSS v4**. ShopUp provides a seamless shopping experience with product browsing, filtering, cart management, and checkout functionality.

## 🚀 Features

- **Product Browsing**: Browse products from FakeStore API with real-time search and filtering
- **Category Filtering**: Filter products by category with dynamic category loading
- **Advanced Sorting**: Sort by featured, price (low-to-high, high-to-low), and rating
- **Shopping Cart**: Add/remove items with persistent cart state using Redux and redux-persist
- **Checkout Flow**: Complete checkout process with shipping and payment information
- **Responsive Design**: Mobile-first design that works seamlessly on all devices
- **Dark Mode Support**: Full dark mode support with theme switching
- **Infinite Scroll**: Lazy-load products with Intersection Observer API
- **Product Details**: Detailed product pages with image gallery and related products

## 📋 Tech Stack

### Core Framework

- **Next.js 16** - React framework with App Router
- **React 19.2** - UI library with latest features
- **TypeScript** - Type-safe development

### State Management & Persistence

- **Redux Toolkit** - Predictable state management
- **React-Redux** - React bindings for Redux
- **Redux-Persist** - Automatic state persistence to localStorage

### Styling & UI

- **Tailwind CSS v4** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Lucide React** - Icon library (548+ icons)
- **shadcn/ui** - Pre-built component library

### Development Tools

- **ESLint** - Code linting
- **TypeScript** - Static type checking

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ or higher
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone or extract the project**

   ```bash
   # If using the ZIP file, extract it first

   cd myproject
   ```

2. **Install dependencies**

   ```bash
   npm install

   # or

   yarn install

   # or

   pnpm install
   ```

3. **Run the development server**

   ```bash
   npm run dev

   # or

   yarn dev

   # or

   pnpm dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3030`
   - The app will auto-reload as you make changes

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Architecture

### Directory Structure

```myproject/
├── app/                         # Next.js App Router pages
│   ├── page.tsx                 # Home page with product grid
│   ├── layout.tsx               # Root layout with Redux provider
│   ├── globals.css              # Global styles and design tokens
│   ├── loading.tsx              # Loading skeleton
│   ├── cart/
│   │   └── page.tsx             # Shopping cart page
│   ├── checkout/
│   │   └── page.tsx             # Checkout page
│   └── product/
│       └── [id]/page.tsx        # Dynamic product detail page
│
├── components/                  # Reusable React components
│   ├── Header.tsx               # Navigation header with cart icon
│   ├── ProductGrid.tsx          # Grid layout for products
│   ├── ProductCard.tsx          # Individual product card
│   ├── CompactProductCard.tsx   # Compact product card variant
│   ├── CartItemComponent.tsx    # Cart item with quantity controls
│   ├── ProductImageGallery.tsx  # Image gallery for product details
│   ├── RelatedProducts.tsx      # Related products section
│   ├── ShippingInformation.tsx  # Shipping form component
│   ├── PaymentInformation.tsx   # Payment form component
│   ├── OrderSummery.tsx         # Order summary display
│   ├── OrderComplete.tsx        # Order confirmation page
│   ├── ReduxProvider.tsx        # Redux provider wrapper
│   ├── theme-provider.tsx       # Theme provider for dark mode
│
├── features/                    # Redux slices (state management)
│   ├── cart/
│   │   └── cartSlice.ts         # Cart state management
│   └── theme/
│       └── themeSlice.ts        # Theme state management
│
├── hooks/                       # Custom React hooks
│   ├── useCart.tsx              # Cart management hook
│   ├── useTheme.tsx             # Theme management hook
│
├── store/                       # Redux store configuration
│   └── store.ts                 # Redux store setup with persist
│
├── utils/                       # Utility functions
│   └── performance.ts           # Product filtering and search utilities
│
├── lib/                         # Library-level helpers
│   └── utils.ts                 # Helper (e.g., `cn` for classnames)
│
├── public/                      # Static assets
│   ├── placeholder-_.{jpg,svg}  # Placeholder images
│   └── _.svg                    # SVG icons
│
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── next.config.mjs              # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration
└── eslint.config.mjs            # ESLint configuration
```

### Key Components

#### **Home Page (`app/page.tsx`)**

- Fetches products from FakeStore API
- Implements search, filtering, and sorting
- Infinite scroll pagination with Intersection Observer
- Responsive product grid

#### **Cart Management**

- Redux slice manages cart state with add/remove/update quantity
- Redux-persist automatically saves cart to localStorage
- `useCart` hook provides easy access to cart operations
- Cart page shows items with order summary

#### **Checkout Flow**

- Multi-step checkout: Shipping → Payment → Confirmation
- Form validation for shipping and payment information
- Order summary with tax calculation

#### **Product Details (`app/product/[id]/page.tsx`)**

- Dynamic routing with product ID
- Image gallery with multiple product images
- Related products section
- Add to cart functionality

### State Management

#### Redux Store Structure

```typescript
{
cart: {
items: CartItem[],
totalQuantity: number
},
theme: {
isDark: boolean
}
}
```

#### Cart Slice (`features/cart/cartSlice.ts`)

- `addToCart(product)` - Add product to cart
- `removeFromCart(productId)` - Remove product from cart
- `updateQuantity(productId, quantity)` - Update item quantity
- `clearCart()` - Clear all items

#### Utilities (`utils/performance.ts`)

- `searchProducts()` - Efficient product search
- `filterProductsByCategory()` - Category filtering
- `getTopProductsByRatingAndPrice()` - Featured products ranking

#### Lazy Loading

- Intersection Observer for infinite scroll
- Next.js Image optimization (when used)
- Code splitting with dynamic imports

### 📱 Responsive Breakpoints

- **Mobile**: < 768px (default)
- **Tablet**: 768px - 1024px (`md:` prefix)
- **Desktop**: > 1024px (`lg:` prefix)

### ⏱️ Development Time

**Estimated Time Breakdown:**

- Project Setup & Configuration: 35 minutes
- Home Page & Product Grid: 1 hour 45 minutes
- Cart Management & Redux: 1 hour 30 minutes
- Checkout Flow: 1 hour 20 minutes
- Product Details Page: 1 hour 10 minutes
- Styling & Responsive Design: 1 hour 30 minutes
- Testing & Bug Fixes: 50 minutes
- **Total: ~8 hours**

---
