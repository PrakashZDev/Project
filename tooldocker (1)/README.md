# ToolDocker E-commerce

A modern, industrial-themed e-commerce platform built with React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with a hamburger menu and slide-in drawer for smaller screens.
- **Product Catalog**: Grid-based product display with categories and filtering.
- **Interactive UI**: Smooth animations using Framer Motion and Headless UI.
- **Global Reach**: World map visualization for client base.
- **Cart Management**: Zustand-powered shopping cart.

## Project Structure

```
/
├── public/             # Static assets (images, icons)
│   └── images/         # Place project images here
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── layout/     # Header, Footer, etc.
│   │   ├── product/    # Product-related components
│   │   └── ui/         # Generic UI elements (Buttons, Modals, etc.)
│   ├── lib/            # Utilities and mock data
│   ├── pages/          # Route components (Home, Shop, etc.)
│   ├── store/          # State management (Zustand)
│   ├── types/          # TypeScript definitions
│   ├── App.tsx         # Main application component
│   └── main.tsx        # Entry point
└── ...
```

## Getting Started

1.  **Install dependencies**:
    ```bash
    npm install
    ```

2.  **Run development server**:
    ```bash
    npm run dev
    ```

3.  **Build for production**:
    ```bash
    npm run build
    ```

## Customization

- **Images**: Place your custom images in `public/images/`. specifically `hero-desktop.jpg` for the homepage hero section.
- **Colors**: Update `tailwind.config.js` or `src/index.css` to change the theme.
