# 💰 ExpenseTracker Pro

A modern, feature-rich expense tracking application built with React, TypeScript, and Tailwind CSS. Track your expenses across multiple currencies with beautiful analytics and insights.

## ✨ Features

### 🎯 Core Features
- **Expense Management**: Add, edit, delete, and categorize expenses
- **Multi-Currency Support**: 15+ supported currencies with real-time conversion
- **Visual Analytics**: Interactive charts and spending insights
- **Category Management**: Custom categories with icons and colors
- **Advanced Filtering**: Filter expenses by category, amount, date, and payment method
- **Responsive Design**: Works perfectly on desktop and mobile devices

### 🌍 Currency Features
- **Real-time Conversion**: Automatic currency conversion throughout the app
- **15+ Currencies**: USD, EUR, GBP, INR, JPY, CAD, AUD, CHF, CNY, SGD, HKD, KRW, MXN, BRL, ZAR
- **Smart Formatting**: Proper number formatting for different currencies
- **Exchange Rate Management**: Manual refresh with loading states

### 📊 Analytics & Insights
- **Monthly Trends**: Bar charts showing spending patterns
- **Category Breakdown**: Pie charts with percentage distributions
- **Spending Insights**: AI-like insights about spending habits
- **Key Metrics**: Total spending, daily averages, and trend analysis

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/expense-tracker-pro.git
   cd expense-tracker-pro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Recharts** - Beautiful, composable charts
- **Lucide React** - Beautiful & consistent icons
- **date-fns** - Modern JavaScript date utility library

### State Management
- **React Context API** - Global state management
- **Local Storage** - Data persistence

### Development Tools
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Currency/        # Currency-related components
│   ├── Dashboard/       # Dashboard-specific components
│   ├── Expenses/        # Expense management components
│   └── Layout/          # Layout components (Header, Sidebar)
├── contexts/            # React Context providers
│   ├── CurrencyContext.tsx
│   └── ExpenseContext.tsx
├── pages/               # Page components
│   ├── Analytics.tsx
│   ├── Budgets.tsx
│   ├── Categories.tsx
│   ├── Dashboard.tsx
│   ├── Expenses.tsx
│   └── Settings.tsx
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
│   ├── analytics.ts
│   ├── currency.ts
│   └── storage.ts
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#EF4444)
- **Gray Scale**: Various shades for text and backgrounds

### Typography
- **Font Family**: System fonts (Inter, SF Pro, etc.)
- **Font Weights**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Line Heights**: 150% for body text, 120% for headings

### Spacing
- **Base Unit**: 8px
- **Scale**: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors

# Type Checking
npm run type-check   # Run TypeScript compiler
```

## 🌐 Currency Support

The app supports 15 major currencies with automatic conversion:

| Currency | Code | Symbol | Region |
|----------|------|--------|---------|
| US Dollar | USD | $ | United States |
| Euro | EUR | € | European Union |
| British Pound | GBP | £ | United Kingdom |
| Indian Rupee | INR | ₹ | India |
| Japanese Yen | JPY | ¥ | Japan |
| Canadian Dollar | CAD | C$ | Canada |
| Australian Dollar | AUD | A$ | Australia |
| Swiss Franc | CHF | CHF | Switzerland |
| Chinese Yuan | CNY | ¥ | China |
| Singapore Dollar | SGD | S$ | Singapore |
| Hong Kong Dollar | HKD | HK$ | Hong Kong |
| South Korean Won | KRW | ₩ | South Korea |
| Mexican Peso | MXN | $ | Mexico |
| Brazilian Real | BRL | R$ | Brazil |
| South African Rand | ZAR | R | South Africa |

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Optimized layout with collapsible sidebar
- **Mobile**: Touch-friendly interface with bottom navigation

## 🔒 Data Storage

Currently uses browser localStorage for data persistence. Features include:
- **Automatic Backup**: Data is automatically saved
- **Export Functionality**: Export data as CSV
- **Data Validation**: Input validation and error handling

## 🚀 Deployment

### Netlify (Recommended)
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set up continuous deployment from your Git repository

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run build && npm run deploy`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Lucide](https://lucide.dev/) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Recharts](https://recharts.org/) for the charting library
- [Vite](https://vitejs.dev/) for the fast build tool

## 📞 Support

If you have any questions or need help, please:
1. Check the [Issues](https://github.com/yourusername/expense-tracker-pro/issues) page
2. Create a new issue if your question isn't answered
3. Contact the maintainers

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**