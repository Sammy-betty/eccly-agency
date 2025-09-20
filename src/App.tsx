import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import CRMRouter from "./pages/crm/CRMRouter";
import ProjectsRouter from "./pages/projects/ProjectsRouter";
import SalesRouter from "./pages/sales/SalesRouter";
import HRRouter from "./pages/hr/HRRouter";
import AffiliatesRouter from "./pages/affiliates/AffiliatesRouter";
import SupportRouter from "./pages/support/SupportRouter";
import ServicesRouter from "./pages/services/ServicesRouter";
import TimeRouter from "./pages/time/TimeRouter";
import ReportsRouter from "./pages/reports/ReportsRouter";
import RealtimeRouter from "./pages/realtime/RealtimeRouter";
import SetupRouter from "./pages/setup/SetupRouter";
import UtilsRouter from "./pages/utils/UtilsRouter";
import APIRouter from "./pages/api/APIRouter";
import Calendar from "./pages/Calendar";
import NotFound from "./pages/NotFound";
import DatabaseTest from "./pages/DatabaseTest";
import TestAllReports from "./pages/TestAllReports";
import TestComponent from "./pages/TestComponent";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/" element={
              <ProtectedRoute>
                <AppLayout><Dashboard /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <AppLayout><Dashboard /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/crm/*" element={
              <ProtectedRoute>
                <AppLayout><CRMRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/projects/*" element={
              <ProtectedRoute>
                <AppLayout><ProjectsRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/calendar" element={
              <ProtectedRoute>
                <AppLayout><Calendar /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/workspace/*" element={
              <ProtectedRoute>
                <AppLayout><ProjectsRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/sales/*" element={
              <ProtectedRoute>
                <AppLayout><SalesRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/hr/*" element={
              <ProtectedRoute>
                <AppLayout><HRRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/affiliates/*" element={
              <ProtectedRoute>
                <AppLayout><AffiliatesRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/support/*" element={
              <ProtectedRoute>
                <AppLayout><SupportRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/services/*" element={
              <ProtectedRoute>
                <AppLayout><ServicesRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/time/*" element={
              <ProtectedRoute>
                <AppLayout><TimeRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/reports/*" element={
              <ProtectedRoute>
                <AppLayout><ReportsRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/rt/*" element={
              <ProtectedRoute>
                <AppLayout><RealtimeRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/setup/*" element={
              <ProtectedRoute>
                <AppLayout><SetupRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/utils/*" element={
              <ProtectedRoute>
                <AppLayout><UtilsRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/api/*" element={
              <ProtectedRoute>
                <AppLayout><APIRouter /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/test-db" element={
              <ProtectedRoute>
                <AppLayout><DatabaseTest /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/test-reports" element={
              <ProtectedRoute>
                <AppLayout><TestAllReports /></AppLayout>
              </ProtectedRoute>
            } />
            <Route path="/test" element={<TestComponent />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
