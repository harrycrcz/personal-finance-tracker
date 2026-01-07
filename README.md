# Personal Finance Tracker

A comprehensive personal finance management application built with React. Track monthly transactions, manage budgets by category, and visualize your financial data with interactive charts and analytics.

## 🌐 Live Demo

**[View Live](https://personal-finance-tracker-iota-sand.vercel.app/)**

## ✨ Features

- **Monthly Finance Overview** - View total income, expenses, and balance at a glance
- **Transaction Management** - Record income and expense transactions with categories and dates
- **Budget Management** - Set spending limits for different expense categories
- **Real-Time Monitoring** - Track actual spending against budget targets
- **Interactive Dashboard** - Visual progress bars showing budget utilization
- **Statistical Analysis** - Multiple chart types to understand spending patterns:
  - Pie charts for expense distribution
  - Line charts for income/expense evolution
  - Bar charts comparing actual spending vs budget
- **Flexible Time Periods** - View statistics by month, semester, or year
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Budget Alerts** - Visual indicators when spending exceeds budget

## 🛠️ Tech Stack

### Frontend

- **React 19** - UI library with hooks for state management
- **Vite** - Fast build tool and dev server
- **Recharts** - Composable charting library for data visualization
- **Tailwind CSS 3** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern JavaScript features

### Styling & UI

- **Tailwind CSS** - Responsive, utility-driven design
- **Custom color scheme** - Primary, secondary, and accent colors

### Tools

- **Vite** - Development server with HMR (Hot Module Replacement)
- **Vercel** - Hosting and deployment

## 📋 Project Structure

```
personal-finance-tracker/
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx
│   │   ├── TransactionForm.jsx
│   │   ├── Footer.jsx
│   │   └── ...other components
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── FinanzasMensuales.jsx
│   │   ├── GestionarPresupuesto.jsx
│   │   └── MisEstadisticas.jsx
│   ├── utils/
│   │   └── financeUtils.js
│   ├── App.jsx
│   └── main.jsx
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/harrycrcz/personal-finance-tracker.git
   cd personal-finance-tracker
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Navigate to `http://localhost:5173` (Vite's default port)

### Build for Production

```bash
npm run build
npm run preview
```

## 📊 Key Features Explained

### 1. Monthly Finance Dashboard

- **Real-time calculations** of income, expenses, and balance
- **Transaction list** filtered by current month
- **Quick navigation** to other sections
- Shows transactions with:
  - Category and amount
  - Date of transaction
  - Color-coded by type (income = green, expense = red)

### 2. Budget Management

- **Category-based budgets** - Set limits for each expense category
- **Visual progress tracking** - See how much of your budget you've used
- **Edit functionality** - Update budgets on the fly
- **Budget alerts** - Red highlighting when spending exceeds budget
- **Total budget overview** - See your entire monthly allocation at a glance

### 3. Advanced Analytics

Multiple visualization types to analyze spending patterns:

#### Pie Chart - Expense Distribution

- Shows where your money goes
- Percentage breakdown by category
- Color-coded by category

#### Line Chart - Income vs Expenses Evolution

- Track trends over time
- Toggle between monthly, semester, or annual views
- Compare income and expense patterns
- Identify spending trends

#### Bar Chart - Budget vs Actual

- Compare intended spending (budget) vs actual spending
- See which categories exceeded limits
- Plan better for next month

## 🧠 Technical Highlights

### State Management

- Uses React hooks (useState, useEffect) for local state management
- Props drilling for component communication
- Centralized utility functions for calculations

### Data Calculations

All financial calculations are centralized in `utils/financeUtils.js`:

- `calcularTotalIngresos()` - Sum all income transactions
- `calcularTotalGastos()` - Sum all expense transactions
- `calcularBalance()` - Calculate net balance
- `calcularGastosPorCategoria()` - Breakdown spending by category
- `calcularGastoRealCategoria()` - Get actual spending per category

### Component Architecture

- **Smart components** - Handle data and logic (pages)
- **Presentational components** - Focus on UI display
- **Reusable utilities** - Shared calculations across components

### Chart Implementation

Uses Recharts for professional data visualization:

- Responsive containers that adapt to screen size
- Custom colors matching app theme
- Interactive tooltips for data exploration
- Proper legends and axis labels

## 🎨 Design System

### Color Palette

- **Primary** - Main action color (indigo)
- **Secondary** - Secondary actions
- **Success** - Green for income/positive
- **Danger** - Red for expenses/negative
- **Neutral** - Gray scale for UI elements

### Responsive Design

- **Mobile-first** approach using Tailwind
- **Breakpoints**: sm (640px), md (768px), lg (1024px)
- **Grid layouts** that adapt to screen size
- **Touch-friendly** button sizes

## 📱 User Flows

### Flow 1: Adding a Transaction

1. User goes to "Finanzas Mensuales"
2. Fills out TransactionForm (category, amount, date, type)
3. Transaction appears in the list
4. Balance updates automatically

### Flow 2: Setting a Budget

1. User navigates to "Gestionar Presupuesto"
2. Selects a category to edit
3. Enters budget amount
4. Progress bar shows utilization
5. Alerts if spending exceeds budget

### Flow 3: Analyzing Spending

1. User goes to "Mis Estadísticas"
2. Sees pie chart of expense distribution
3. Views line chart evolution by month/semester/year
4. Compares actual vs budget in bar chart
5. Identifies areas to optimize spending

## 🔑 Key Concepts Demonstrated

### Data Processing

- **Array methods** (filter, map, reduce) for calculations
- **Date handling** - Working with JavaScript Date objects
- **Financial calculations** - Accurate money handling and formatting

### Component Patterns

- **Controlled components** - Form inputs managed by React state
- **Conditional rendering** - Show/hide UI based on data
- **Event handling** - Form submission and button clicks
- **Props passing** - Communication between components

### Visualization

- **Charting libraries** - Integration with Recharts
- **Data transformation** - Converting raw data for chart consumption
- **Responsive design** - Charts adapt to screen size

## 🚢 Deployment

### Deploy to Vercel

1. **Push to GitHub**

   ```bash
   git add .
   git commit -m "feat: add finance tracker features"
   git push
   ```

2. **Connect to Vercel**

   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Click "Deploy"

3. **Access your site**
   - Vercel provides a live URL automatically
   - Your app is now live!

## 📚 What I Learned Building This

- **React state management** - Using hooks effectively
- **Component composition** - Building reusable, modular components
- **Data visualization** - Integrating and customizing Recharts
- **Financial calculations** - Accurate money handling and formatting
- **Responsive design** - Creating mobile-first layouts with Tailwind
- **Utility functions** - Centralizing business logic
- **Form handling** - Managing form state and validation
- **Date manipulation** - Working with JavaScript Date objects
- **Performance optimization** - Efficient re-renders and calculations

## 🔮 Future Enhancements

- [ ] **Recurring transactions** - Auto-add monthly bills
- [ ] **Transaction categories** - Customizable categories
- [ ] **Data export** - Download reports as CSV/PDF
- [ ] **Dark mode** - Theme toggle
- [ ] **Local storage** - Persist data in browser
- [ ] **Backend integration** - Save data to database
- [ ] **User authentication** - Multi-user support
- [ ] **Goal tracking** - Set and monitor savings goals
- [ ] **Notifications** - Alerts for budget milestones
- [ ] **Mobile app** - React Native version
- [ ] **Receipt scanning** - OCR for expense tracking
- [ ] **Multi-currency** - Support different currencies

## 💡 Challenges & Solutions

### Challenge 1: Efficient Financial Calculations

**Problem:** Recalculating totals for every render could be slow
**Solution:** Created utility functions that perform calculations once, with proper memoization where needed

### Challenge 2: Complex Date Logic

**Problem:** Grouping transactions by month/semester/year for analytics
**Solution:** Created helper functions that filter transactions by date ranges, then map to chart data

### Challenge 3: Responsive Charts

**Problem:** Charts needed to adapt to different screen sizes
**Solution:** Used Recharts' ResponsiveContainer component with proper height management

### Challenge 4: Budget Comparison

**Problem:** Comparing actual spending to budgets across categories
**Solution:** Mapped budget data with actual spending using `calcularGastoRealCategoria()` utility

## 🎯 Performance Optimizations

- **Utility functions** - Centralized calculations prevent duplication
- **Conditional rendering** - Only render what's needed
- **Proper state management** - Avoid unnecessary re-renders
- **Chart optimization** - Recharts handles rendering efficiently

## 📖 Resources Used

- [React Documentation](https://react.dev)
- [Recharts Documentation](https://recharts.org)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

## 🙋 Questions or Feedback?

Feel free to reach out or open an issue on GitHub.

---

**Built by:** Renato 'Harry' Cristaldo.  
**Last Updated:** January 2025.  
**Status:** Active Development.
