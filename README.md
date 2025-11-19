# Azzrak Task - Food Delivery Landing Page

A modern, responsive food delivery landing page built with React and TypeScript, featuring an elegant UI with interactive carousels, category sections, and customer feedback.

## Features

- **Responsive Design**: Fully responsive layout that works seamlessly across all devices
- **Interactive Hero Section**: Eye-catching hero carousel with auto-play functionality
- **Category Browsing**: Browse food categories with beautiful card layouts
- **Food Menu**: Display food items organized by categories
- **Customer Feedback**: Carousel-based customer testimonials and reviews
- **Modern UI Components**: Built with Radix UI primitives and custom styled components
- **Smooth Animations**: Enhanced user experience with Tailwind CSS animations

## Tech Stack

### Core Technologies

- **React 19.2.0** - Latest version of React for building the user interface
- **TypeScript 5.9.3** - Type-safe JavaScript for better development experience
- **Vite 7.2.2** - Next-generation frontend tooling for fast development

### Styling & UI

- **Tailwind CSS 4.1.17** - Utility-first CSS framework for rapid UI development
- **@tailwindcss/vite** - Tailwind CSS integration with Vite
- **Radix UI** - Unstyled, accessible UI components
- **class-variance-authority** - Component variant management
- **clsx** & **tailwind-merge** - Conditional class name utilities
- **Lucide React** - Beautiful icon library
- **tw-animate-css** - Tailwind CSS animation utilities

### Carousel & Interactions

- **Embla Carousel React 8.6.0** - Lightweight carousel library
- **Embla Carousel Autoplay** - Auto-play plugin for carousels

### Code Quality

- **ESLint 9.39.1** - Linting and code quality enforcement
- **TypeScript ESLint** - TypeScript-specific linting rules
- **React Hooks ESLint Plugin** - Enforce React Hooks best practices

## Project Structure

```
src/
├── components/
│   ├── category/       # Category display components
│   ├── feedback/       # Customer feedback & testimonials
│   ├── food/          # Food menu components
│   ├── footer/        # Footer component
│   ├── header/        # Header & top navigation
│   ├── hero/          # Hero section with carousel
│   └── ui/            # Reusable UI components (button, card, carousel)
├── pages/
│   └── HomePage.tsx   # Main landing page
├── lib/
│   └── utils.ts       # Utility functions
└── assets/
    └── images/        # Image assets
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd azzrak-task
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint for code quality checks
- `npm run preview` - Preview production build locally

## Building for Production

```bash
npm run build
```

The build output will be in the `dist` folder, ready for deployment.

## Component Architecture

The project follows a modular component architecture:

- **UI Components**: Reusable, styled components using Radix UI and Tailwind CSS
- **Feature Components**: Specific feature implementations (hero, categories, feedback)
- **Page Components**: Complete page layouts combining multiple features
- **Type Safety**: Full TypeScript support across all components

## Contributing

Feel free to submit issues and pull requests for improvements.
