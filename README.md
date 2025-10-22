# Construction Website - Industrial Theme

A modern, responsive construction company website built with React and Tailwind CSS, featuring an industrial/raw design theme.

## 🏭 Theme: Industrial/Raw

- **Visual Elements**: Exposed textures, concrete backgrounds, dark metals, strong typography
- **Vibe**: Bold, rugged, mechanical
- **Perfect for**: Construction companies, architecture firms, industrial brands

## 🚀 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Industrial Theme**: Custom color palette with concrete, steel, and rust tones
- **Clean Architecture**: Organized component structure
- **Optimized Performance**: Efficient code and minimal dependencies
- **Modern Typography**: Inter font family with industrial styling
- **Accessibility**: Focus states and semantic HTML

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Header.jsx      # Navigation header
│   ├── Hero.jsx        # Hero section
│   ├── Services.jsx    # Services showcase
│   └── Footer.jsx      # Site footer
├── pages/              # Page components (future expansion)
├── assets/             # Static assets
│   ├── images/         # Image files
│   └── icons/          # Icon files
├── utils/              # Utility functions
│   └── helpers.js      # Common helper functions
├── hooks/              # Custom React hooks (future)
├── styles/             # Additional stylesheets (future)
├── App.jsx             # Main application component
├── App.css             # Component-specific styles
└── index.css           # Global styles and theme
```

## 🎨 Design System

### Color Palette
- **Concrete**: Light gray tones (#f5f5f5 to #212121)
- **Steel**: Dark metal tones (#2c2c2c to #1a1a1a)
- **Rust**: Orange accent colors (#ff6b35 to #d84315)
- **Safety**: Industrial safety colors (yellow, red, green, blue)

### Typography
- **Primary**: Inter (sans-serif)
- **Monospace**: Roboto Mono
- **Weights**: 400, 500, 600, 700, 800, 900

### Components
- **Industrial Cards**: Bordered cards with hover effects
- **Steel Texture**: Gradient backgrounds
- **Concrete Pattern**: Subtle dot pattern backgrounds
- **Industrial Buttons**: Bold, uppercase styling

## 🛠️ Technologies Used

- **React 19** - Modern React with latest features
- **Tailwind CSS 4** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **ESLint** - Code linting and formatting

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Performance Optimizations

- **Code Splitting**: Component-based architecture
- **Image Optimization**: Responsive images with proper sizing
- **CSS Optimization**: Tailwind CSS purging unused styles
- **Font Loading**: Optimized Google Fonts loading
- **Bundle Size**: Minimal dependencies for faster loading

## 🔧 Customization

### Adding New Components
1. Create component in `src/components/`
2. Import and use in `App.jsx`
3. Follow existing naming conventions

### Modifying Theme
1. Update colors in `tailwind.config.js`
2. Modify CSS variables in `src/index.css`
3. Update component styles as needed

### Adding Pages
1. Create page component in `src/pages/`
2. Add routing logic (when implementing React Router)
3. Update navigation in `Header.jsx`

## 📄 License

This project is licensed under the MIT License.

---

**Built with Industrial Excellence** 🏗️