# CalHub - All Calculators in One Place

A modern, beautiful calculator platform built with React, TypeScript, and Tailwind CSS. CalHub provides a comprehensive collection of calculators for finance, health, math, construction, and more.

![CalHub](https://via.placeholder.com/1200x600/16a34a/ffffff?text=CalHub+Calculators)

## 🚀 Features

- **180+ Calculator Types** across 12 major categories
- **Modern Wise-style UI** with dark mode support
- **Real-time Calculations** with instant results
- **Responsive Design** works on all devices
- **SEO Optimized** for better discoverability
- **TypeScript** for type safety and better DX
- **No External Dependencies** for core calculations

## 📊 Calculator Categories

### Finance (45+ calculators)
- Mortgage Calculator
- Loan Calculator
- Auto Loan Calculator
- Compound Interest Calculator
- Sales Tax Calculator
- Tip Calculator
- Discount Calculator
- And more...

### Health & Fitness (25+ calculators)
- BMI Calculator
- Calorie Calculator
- Body Fat Calculator
- BMR Calculator
- And more...

### Math (30+ calculators)
- Percentage Calculator
- Basic Calculator
- Scientific Calculator
- Fraction Calculator
- And more...

### Time & Date (10+ calculators)
- Age Calculator
- Date Calculator
- Time Duration Calculator
- And more...

### Construction (15+ calculators)
- Concrete Calculator
- Tile Calculator
- Square Footage Calculator
- And more...

### Science & Engineering (15+ calculators)
- Ohm's Law Calculator
- Speed Calculator
- And more...

### And More Categories
- Conversion Calculators
- Statistics Calculators
- Lifestyle Calculators
- Education Calculators
- Computer & IT Calculators

## 🛠️ Tech Stack

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Zustand** - State Management

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/bhanuprakashsfdc/calhub.git

# Navigate to project directory
cd calhub

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
calhub/
├── public/              # Static assets
├── src/
│   ├── calculators/     # Calculator components
│   │   ├── finance/     # Finance calculators
│   │   ├── health/      # Health calculators
│   │   ├── math/        # Math calculators
│   │   ├── time/        # Time calculators
│   │   └── ...          # Other categories
│   ├── components/      # Shared components
│   │   ├── CalculatorLayout.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   ├── pages/           # Page components
│   │   ├── HomePage.tsx
│   │   ├── CategoryPage.tsx
│   │   └── CalculatorPage.tsx
│   ├── data/            # Calculator data
│   │   └── calculators.ts
│   ├── store/           # State management
│   │   └── useStore.ts
│   ├── types/           # TypeScript types
│   │   └── index.ts
│   ├── App.tsx          # Main app component
│   ├── main.tsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind configuration
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── README.md            # This file
```

## 🎨 Design System

### Colors

- **Primary (Green):** `#16a34a` - Used for main actions and highlights
- **Secondary (Blue):** `#3b82f6` - Used for secondary actions
- **Background (Dark):** `#0a0a0a` - Dark mode background
- **Surface:** `#1f2937` - Card and surface backgrounds

### Typography

- **Headings:** Bold, large fonts (up to 7xl)
- **Body:** Inter font family
- **Labels:** Consistent `label` class styling

### Components

- **Cards:** Rounded-xl with hover shadows
- **Buttons:** Rounded-lg with transition effects
- **Inputs:** Consistent `input-field` class
- **Results:** Dark panel with gradient accents

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Use TypeScript for all new code
- Follow the existing code style
- Add tests for new calculators
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by calculator.net's comprehensive calculator library
- Design influenced by Wise's modern UI patterns
- Built with love by the CalHub team

## 📞 Support

- **Website:** [CalHub](https://calhub.com)
- **Issues:** [GitHub Issues](https://github.com/bhanuprakashsfdc/calhub/issues)
- **Email:** support@calhub.com

## 🗺️ Roadmap

### Phase 1 (Completed) ✅
- Core calculator platform
- Wise-style UI design
- 14 essential calculators
- Dark mode support

### Phase 2 (In Progress) 🚧
- 50+ calculators
- Advanced visualizations
- Export functionality
- Mobile app

### Phase 3 (Planned) 📋
- AI-powered suggestions
- User accounts
- Cloud sync
- API access

---

**Made with ❤️ by CalHub Team**