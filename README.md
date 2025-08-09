# Dinesh Naragani - Portfolio

A modern, responsive portfolio website built with React and Vite, featuring an animated background and professional design.

## ✨ Features

- **Modern React 18** with Vite build tool
- **Animated Squares Background** with interactive hover effects
- **Responsive Design** optimized for all devices
- **Professional UI** with Gilroy font and smooth animations
- **SEO Optimized** with meta tags and Open Graph
- **Performance Optimized** for production deployment
- **Social Media Integration** with custom SVG icons

## 🚀 Live Demo

Visit the live portfolio: **[dineshn.xyz](https://dineshn.xyz)**

## 🛠️ Technologies Used

- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **CSS3** - Advanced styling with animations
- **HTML5 Canvas** - Animated background
- **Gilroy Font** - Professional typography
- **Vercel** - Production deployment

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd profile-links
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🏗️ Project Structure

```
profile-links/
├── public/
│   ├── index.html          # Main HTML file
│   ├── profile.jpg         # Profile image
│   └── favicon.ico         # Favicon
├── src/
│   ├── components/
│   │   ├── Profile.jsx     # Main profile component
│   │   ├── Profile.css     # Profile styles
│   │   ├── Squares.jsx     # Animated background
│   │   └── Squares.css     # Background styles
│   ├── App.jsx             # Main app component
│   ├── App.css             # App styles
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── vercel.json             # Vercel deployment config
└── README.md               # Project documentation
```

## 🎨 Customization

### Colors & Styling
- **Background**: Pure black (`#000000`)
- **Text**: White (`#ffffff`)
- **Buttons**: Light grey (`#f5f5f5`) with hover effects
- **Font**: Gilroy (300-900 weights)

### Social Links
Update the `socialLinks` array in `src/components/Profile.jsx`:
```javascript
const socialLinks = [
  {
    href: "mailto:your-email@example.com",
    icon: "email-svg",
    title: "Email"
  },
  // Add more social links...
]
```

### Portfolio Cards
Update the `portfolioCards` array in `src/components/Profile.jsx`:
```javascript
const portfolioCards = [
  {
    href: "https://your-project.com",
    title: "Project Name"
  },
  // Add more projects...
]
```

## 🚀 Deployment

### Vercel (Recommended)
1. **Connect your GitHub repository to Vercel**
2. **Deploy automatically** - Vercel will detect the Vite configuration
3. **Custom domain** - Add your domain in Vercel dashboard

### Manual Deployment
1. **Build the project**
   ```bash
   npm run build
   ```
2. **Upload the `dist` folder** to your hosting provider

## ⚡ Performance Optimizations

- **Code Splitting**: Vendor chunks for React libraries
- **Asset Optimization**: Compressed images and minified code
- **Caching**: Long-term caching for static assets
- **Security Headers**: XSS protection and content security
- **SEO**: Meta tags and Open Graph optimization

## 🔧 Configuration Files

### `vercel.json`
- **Build settings** for Vercel deployment
- **Security headers** for production
- **Caching rules** for optimal performance
- **SPA routing** configuration

### `vite.config.js`
- **Production build** optimization
- **Code splitting** configuration
- **Console removal** in production
- **Dependency optimization**

## 📱 Responsive Design

- **Desktop**: Full layout with all features
- **Tablet**: Optimized spacing and sizing
- **Mobile**: Compact layout with touch-friendly buttons

## 🎯 Features

### Animated Background
- **Interactive Squares**: Hover effects on grid
- **Smooth Animation**: Diagonal movement
- **Performance Optimized**: Canvas-based rendering

### Professional Design
- **Modern Typography**: Gilroy font family
- **Smooth Animations**: CSS transitions and keyframes
- **Glassmorphism Effects**: Subtle overlays and shadows
- **Hover Interactions**: Enhanced user experience

### Social Integration
- **Custom SVG Icons**: Scalable and crisp
- **Hover Effects**: Smooth animations
- **Accessibility**: Proper ARIA labels

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **Website**: [dineshn.xyz](https://dineshn.xyz)
- **Email**: dineshnaragani4295@gmail.com
- **LinkedIn**: [Dinesh Naragani](https://linkedin.com/in/dinesh-naragani)
- **GitHub**: [dinesh-naragani](https://github.com/dinesh-naragani)

---

Built with ❤️ by Dinesh Naragani
