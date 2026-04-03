import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { DashboardLayout } from './components';
import {
    OverviewPage,
    AnalyticsPage,
    CustomersPage,
    TransactionsPage,
    ProductsPage,
    InvoicesPage,
    CalendarPage,
    SettingsPage,
    LoginPage,
    RegisterPage,
} from './pages';

// ── Route Definitions ──────────────────────────────
const routes: RouteObject[] = [
    {
        path: '/login',
        element: <LoginPage />,
    },
    {
        path: '/register',
        element: <RegisterPage />,
    },
    {
        path: '/',
        element: <DashboardLayout />,
        children: [
            { index: true, element: <OverviewPage /> },
            { path: 'analytics', element: <AnalyticsPage /> },
            { path: 'customers', element: <CustomersPage /> },
            { path: 'transactions', element: <TransactionsPage /> },
            { path: 'products', element: <ProductsPage /> },
            { path: 'invoices', element: <InvoicesPage /> },
            { path: 'calendar', element: <CalendarPage /> },
            { path: 'settings', element: <SettingsPage /> },
        ],
    },
];

// ── Router Instance ────────────────────────────────
export const router = createBrowserRouter(routes);

export default routes;
