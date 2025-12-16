# TaskFlow - Task Management SaaS Landing Page

A modern, responsive landing page for a task management software built with React and Tailwind CSS.

## 🚀 Technologies Used

- **React 18** - Modern UI library for building component-based interfaces
- **TypeScript** - Type-safe JavaScript for better developer experience
- **Tailwind CSS** - Utility-first CSS framework for rapid styling
- **Vite** - Next-generation frontend build tool
- **Lucide React** - Beautiful, consistent icon library

### Why These Technologies?

- **React + TypeScript**: Provides type safety, better IDE support, and catches errors at compile time
- **Tailwind CSS**: Enables rapid prototyping with utility classes while maintaining consistency through design tokens
- **Vite**: Offers instant hot module replacement and optimized production builds
- **Component Architecture**: Each section is a self-contained, reusable component

## 📁 Project Structure

```
src/
├── components/
│   ├── landing/
│   │   ├── Header.tsx       # Navigation with mobile menu
│   │   ├── Hero.tsx         # Main hero section with CTAs
│   │   ├── Features.tsx     # 3 core features display
│   │   ├── HowItWorks.tsx   # 3-step process explanation
│   │   ├── Testimonial.tsx  # Client testimonial section
│   │   └── Footer.tsx       # Footer with links
│   └── ui/
│       └── button.tsx       # Customized button component
├── pages/
│   ├── Index.tsx            # Main landing page
│   └── NotFound.tsx         # 404 page
├── index.css                # Design system & global styles
└── App.tsx                  # App router configuration
```

## 🎨 Design System

The project uses a comprehensive design system defined in `index.css`:

- **Primary Color**: Teal/Cyan (`hsl(185, 72%, 40%)`)
- **Accent Color**: Coral (`hsl(12, 90%, 60%)`) for CTAs
- **Typography**: Plus Jakarta Sans
- **Animations**: Fade-in, float, and hover effects

## 🛠️ How to Run Locally

```bash
# 1. Clone the repository
git clone <repository-url>

# 2. Navigate to project directory
cd taskflow-landing

# 3. Install dependencies
npm install

# 4. Start development server
npm run dev

# 5. Open browser at http://localhost:8080
```

## ✨ Features

1. **Hero Section**: Compelling headline, service description, and CTAs
2. **Features Section**: 3 core product features with icons
3. **How It Works**: 3-step process visualization
4. **Testimonial**: Client feedback with star rating
5. **Footer**: Navigation links and social media

## 📱 Responsive Design

Fully responsive across all breakpoints:
- Mobile (< 768px)
- Tablet (768px - 1024px)
- Desktop (> 1024px)

## 📄 License

MIT License - Feel free to use for personal or commercial projects.
