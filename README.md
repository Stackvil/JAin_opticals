# Jain Opticals Clone - Eyewear E-commerce Website

A modern, responsive e-commerce website for eyewear products, inspired by Jain Opticals.

## Features

- 🛍️ **Product Catalog**: Browse eyeglasses, sunglasses, contact lenses, and accessories
- 🛒 **Shopping Cart**: Add items, update quantities, and manage your cart
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Beautiful, clean interface with Tailwind CSS
- 🔍 **Category Filtering**: Filter products by brand
- 💾 **Local Storage**: Cart persists across page refreshes

## Tech Stack

- **React 18** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
├── src/
│   ├── components/      # Reusable components (Navbar, Footer)
│   ├── pages/          # Page components (Home, Products, Cart)
│   ├── context/        # React Context (CartContext)
│   ├── data/           # Product data
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── index.html
└── package.json
```

## Pages

- **Home** (`/`) - Landing page with featured products and deals
- **Products** (`/products/:category`) - Category-based product listings
- **Cart** (`/cart`) - Shopping cart and checkout

## Categories

- Eyeglasses
- Sunglasses
- Contact Lenses
- Accessories

## License

MIT

