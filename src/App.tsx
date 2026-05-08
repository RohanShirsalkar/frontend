import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppLayout } from './layouts/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { HistoryPage } from './pages/HistoryPage';
import { MastersPage } from './pages/MastersPage';
import { ParcelPage } from './pages/ParcelPage';
import { SettingsPage } from './pages/SettingsPage';
import { TableOrdersPage } from './pages/TableOrdersPage';

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/masters/*" element={<MastersPage />} />
            <Route path="/parcel" element={<ParcelPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/tables/:tableId" element={<TableOrdersPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}