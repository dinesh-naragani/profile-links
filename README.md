# Dinesh Naragani - Portfolio

A beautiful, modern portfolio website built with React and featuring an interactive Galaxy background using WebGL shaders.

## ✨ Features

- **Interactive Galaxy Background**: Stunning animated starfield with WebGL shaders using OGL
- **Modern Design**: Clean, minimalist design with smooth animations and hover effects
- **Responsive**: Fully responsive design that works on all devices
- **F1 Fonts**: Uses F1 Regular, F1 Turbo, and F1 Torque fonts for a unique look
- **Glass Morphism**: Beautiful glassmorphism effects on portfolio cards
- **Smooth Animations**: Staggered animations and floating effects

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd profile-links
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🛠️ Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
profile-links/
├── public/
│   ├── profile.jpg
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Galaxy.jsx          # WebGL Galaxy background component
│   │   ├── Galaxy.css
│   │   ├── Profile.jsx         # Main profile component
│   │   └── Profile.css
│   ├── App.jsx                 # Main app component
│   ├── App.css
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Galaxy Background

The Galaxy component uses WebGL shaders to create an interactive starfield background with the following features:

- **Mouse Interaction**: Stars respond to mouse movement
- **Customizable**: Adjustable density, glow intensity, saturation, and hue
- **Performance Optimized**: Efficient WebGL rendering
- **Transparent Background**: Allows for overlay content

### Galaxy Props

```jsx
<Galaxy 
  mouseRepulsion={false}      // Disable mouse repulsion
  mouseInteraction={true}     // Enable mouse interaction
  density={1.5}              // Star density
  glowIntensity={0.5}        // Star glow intensity
  saturation={0.8}           // Color saturation
  hueShift={240}             // Color hue shift
  transparent={true}         // Transparent background
/>
```

## 🎯 Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **OGL**: WebGL library for the Galaxy component
- **CSS3**: Advanced styling with animations and effects
- **Font Awesome**: Icons for social links

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Design Features

- **Glassmorphism**: Translucent cards with backdrop blur
- **Gradient Effects**: Beautiful color gradients throughout
- **Hover Animations**: Smooth hover effects on all interactive elements
- **Staggered Animations**: Cards animate in with delays
- **Floating Effects**: Social icons have subtle floating animations

## 🔧 Customization

### Colors
The color scheme can be customized in the CSS files:
- Primary gradient: `#60a5fa` to `#a78bfa`
- Background: `#0a0e14` to `#1a252f`
- Text: `#f8fafc` to `#e2e8f0`

### Fonts
The project uses F1 fonts with fallbacks:
- F1 Regular: General text
- F1 Turbo: Headings and titles
- F1 Torque: Card titles

### Galaxy Settings
Adjust the Galaxy component props to customize the background:
- `density`: Controls star density
- `glowIntensity`: Controls star brightness
- `saturation`: Controls color intensity
- `hueShift`: Controls color palette

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Dinesh Naragani**
- Email: dineshnaragani4295@gmail.com
- Instagram: [@dineshhh.06](https://instagram.com/dineshhh.06)
- LinkedIn: [dinesh-naragani](https://linkedin.com/in/dinesh-naragani)
- GitHub: [dinesh-n-06](https://github.com/dinesh-n-06)
- Website: [dineshn.xyz](https://dineshn.xyz)

## 🌟 Acknowledgments

- OGL library for WebGL functionality
- Font Awesome for icons
- Google Fonts for typography
