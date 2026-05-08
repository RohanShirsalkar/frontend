import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { AppLayout } from './layouts/AppLayout';

import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { HistoryPage } from './pages/HistoryPage';
import { MastersPage } from './pages/MastersPage';
import { ParcelPage } from './pages/ParcelPage';
import { SettingsPage } from './pages/SettingsPage';
import { TableOrdersPage } from './pages/TableOrdersPage';
import { BillingPage } from './pages/BillingPage';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Route */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Routes Wrapper */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/history" element={<HistoryPage />} />
                <Route path="/parcel" element={<ParcelPage />} />
                <Route path="/tables/:tableId" element={<TableOrdersPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/billing/:orderId" element={<BillingPage />} />
                
                {/* Admin Only Route */}
                <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                  <Route path="/masters/*" element={<MastersPage />} />
                </Route>
              </Route>
            </Route>
            
            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" />
      </AuthProvider>
    </QueryClientProvider>
  );
}