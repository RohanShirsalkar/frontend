import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { DashboardPage } from "../pages/DashboardPage";
import { HistoryPage } from "../pages/HistoryPage";
import { MastersPage } from "../pages/MastersPage";
import { ParcelPage } from "../pages/ParcelPage";
import { SettingsPage } from "../pages/SettingsPage";
import { TableOrdersPage } from "../pages/TableOrdersPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Redirect root to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* Main Routes */}
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/masters/*" element={<MastersPage />} />
        <Route path="/parcel" element={<ParcelPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/tables/:tableId" element={<TableOrdersPage />} />
      </Route>
    </Routes>
  );
}
