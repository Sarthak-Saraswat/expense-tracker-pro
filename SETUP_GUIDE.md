# 🚀 Complete Setup Guide for ExpenseTracker Pro

This guide will walk you through setting up the ExpenseTracker Pro project in Visual Studio Code and preparing it for GitHub deployment.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- **Visual Studio Code** - [Download here](https://code.visualstudio.com/)
- **GitHub Account** - [Sign up here](https://github.com/)

## 🛠️ Step 1: Initial Setup

### 1.1 Create Project Directory
```bash
# Create a new directory for your project
mkdir expense-tracker-pro
cd expense-tracker-pro

# Initialize Git repository
git init
```

### 1.2 Copy Project Files
Copy all the project files from this Bolt project into your local directory:

```
expense-tracker-pro/
├── src/
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
├── index.html
└── ... (all other files)
```

## 🔧 Step 2: Install Dependencies

```bash
# Install all project dependencies
npm install

# Verify installation
npm run dev
```

Your development server should start at `http://localhost:5173`

## 💻 Step 3: Visual Studio Code Setup

### 3.1 Open Project in VS Code
```bash
# Open the project in VS Code
code .
```

### 3.2 Install Recommended Extensions
VS Code will prompt you to install recommended extensions. Click "Install All" or install them manually:

- **Prettier** - Code formatter
- **ESLint** - JavaScript/TypeScript linting
- **Tailwind CSS IntelliSense** - Tailwind CSS support
- **TypeScript and JavaScript Language Features** - Enhanced TS support
- **Auto Rename Tag** - Automatically rename paired HTML/JSX tags
- **Path Intellisense** - Autocomplete filenames
- **Error Lens** - Highlight errors inline

### 3.3 Configure VS Code Settings
The project includes VS Code settings in `.vscode/settings.json` that will:
- Enable format on save
- Configure ESLint auto-fix
- Set up Tailwind CSS support
- Configure TypeScript preferences

## 🌐 Step 4: GitHub Setup

### 4.1 Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the repository details:
   - **Repository name**: `expense-tracker-pro`
   - **Description**: `A modern expense tracking application with multi-currency support`
   - **Visibility**: Public (or Private if preferred)
   - **Initialize**: Don't initialize with README (we already have files)

### 4.2 Connect Local Repository to GitHub

```bash
# Add your GitHub repository as the remote origin
git remote add origin https://github.com/yourusername/expense-tracker-pro.git

# Add all files to staging
git add .

# Create initial commit
git commit -m "feat: initial commit with complete expense tracker app"

# Push to GitHub
git push -u origin main
```

## 🚀 Step 5: Development Workflow

### 5.1 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

### 5.2 Development Best Practices

1. **Create Feature Branches**
   ```bash
   git checkout -b feature/new-feature-name
   # Make your changes
   git add .
   git commit -m "feat: add new feature"
   git push origin feature/new-feature-name
   ```

2. **Follow Commit Conventions**
   - `feat:` - New features
   - `fix:` - Bug fixes
   - `docs:` - Documentation
   - `style:` - Formatting
   - `refactor:` - Code refactoring

3. **Test Before Committing**
   ```bash
   npm run lint    # Check for linting errors
   npm run build   # Ensure build works
   ```

## 🌍 Step 6: Deployment Options

### 6.1 Netlify (Recommended)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository for automatic deployments

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`

### 6.2 Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts** to configure your deployment

### 6.3 GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add deploy script to package.json**
   ```json
   {
     "scripts": {
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy**
   ```bash
   npm run build
   npm run deploy
   ```

## 🔍 Step 7: Project Structure Overview

```
src/
├── components/           # Reusable UI components
│   ├── Currency/        # Currency selector and related
│   ├── Dashboard/       # Dashboard-specific components
│   ├── Expenses/        # Expense management components
│   └── Layout/          # Header, Sidebar, etc.
├── contexts/            # React Context providers
│   ├── CurrencyContext.tsx
│   └── ExpenseContext.tsx
├── pages/               # Main page components
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## 🎨 Step 8: Customization

### 8.1 Branding
- Update `index.html` title and meta tags
- Modify the logo and colors in `src/components/Layout/Sidebar.tsx`
- Customize the color scheme in `tailwind.config.js`

### 8.2 Features
- Add new expense categories in `src/utils/storage.ts`
- Extend currency support in `src/utils/currency.ts`
- Add new pages by creating components in `src/pages/`

### 8.3 Styling
- Modify Tailwind configuration for custom colors/fonts
- Update component styles using Tailwind classes
- Add custom CSS in `src/index.css` if needed

## 🐛 Step 9: Troubleshooting

### Common Issues

1. **Node modules not found**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **TypeScript errors**
   ```bash
   npx tsc --noEmit
   ```

3. **Build failures**
   ```bash
   npm run lint
   npm run build
   ```

4. **Git issues**
   ```bash
   git status
   git add .
   git commit -m "fix: resolve issues"
   ```

### Getting Help

- Check the [Issues](https://github.com/yourusername/expense-tracker-pro/issues) page
- Review the [Contributing Guide](CONTRIBUTING.md)
- Check VS Code's integrated terminal for error messages

## ✅ Step 10: Verification Checklist

Before pushing to GitHub, verify:

- [ ] All dependencies installed (`npm install` successful)
- [ ] Development server runs (`npm run dev`)
- [ ] Build completes without errors (`npm run build`)
- [ ] No linting errors (`npm run lint`)
- [ ] TypeScript compiles without errors
- [ ] Git repository initialized and connected to GitHub
- [ ] All files committed and pushed
- [ ] VS Code extensions installed and working
- [ ] Project structure matches the expected layout

## 🎉 Congratulations!

You now have a fully functional ExpenseTracker Pro application set up in Visual Studio Code and ready for GitHub! The app includes:

- ✨ Modern React with TypeScript
- 🎨 Beautiful Tailwind CSS styling
- 💱 Multi-currency support (15+ currencies)
- 📊 Interactive charts and analytics
- 📱 Fully responsive design
- 🔧 Professional development setup

## 📚 Next Steps

1. **Explore the Features**: Try adding expenses, switching currencies, and viewing analytics
2. **Customize**: Modify colors, add categories, or extend functionality
3. **Deploy**: Choose a deployment platform and make your app live
4. **Contribute**: Consider contributing back to the project
5. **Learn**: Use this as a foundation to learn more about React, TypeScript, and modern web development

Happy coding! 🚀