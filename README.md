# ⚡️ Digidaw Brutalist Dashboard

A high-performance, premium Admin Dashboard built with **React**, **TypeScript**, **Tailwind CSS**, and the powerful [**digidaw-brutalist-ui**](https://www.npmjs.com/package/digidaw-brutalist-ui) library.

![Dashboard Preview](image.png)

## 🚀 Features

- **Neo-Brutalist Design System**: High-contrast, bold aesthetics following the Digidaw design philosophy.
- **Library Native**: 100% integration with `digidaw-brutalist-ui` for consistent UI/UX.
- **Fully Responsive**: Optimized for Mobile, Tablet, and Desktop views.
- **Dark Mode Support**: Built-in theme switching system powered by `ThemeProvider`.
- **Pre-built Pages**:
  - 📊 **Overview**: Dynamic metrics and activity feeds.
  - 📈 **Analytics**: Interactive charts using library-native components.
  - 👥 **Customers**: Complete customer management with pagination.
  - 🛍️ **Products & Invoices**: Styled list and detail views.
  - 🔐 **Authentication**: Modern, bold Login and Register templates.
  - ⚙️ **Settings**: Unified theme and account management.

## 🛠 Tech Stack

- **Frontend**: React 19 + Vite
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + Digidaw Brutalist UI
- **Icons**: Lucide React
- **Animations**: Framer Motion (via UI Library)

## 📦 Getting Started

### 1. Clone the repository
```bash
git clone git@github.com:digidaw-tech/Digidaw-Brutalist-Dashboard.git
cd Digidaw-Brutalist-Dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

## 🏗 Project Structure

```text
src/
├── components/     # High-level UI and Layout components
│   ├── cards/      # Metric and specialized cards
│   └── layout/     # Sidebar, TopBar, and DashboardLayout
├── pages/          # All dashboard views (Overview, Login, etc.)
├── assets/         # Static resources (images, svgs)
├── routes.tsx      # Application routing logic
└── main.tsx        # App entry point with Global Styles
```

## 📜 License

Created by **Digidaw Tech**. Internal use only.

---
*Built with ⚡️ and Brutalism.*
