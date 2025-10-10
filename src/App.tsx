import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Sidebar } from "./components/layout/Sidebar";
import { Topbar } from "./components/layout/Topbar";
import { AuthContext } from "./lib/auth";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import Projects from "./pages/Projects";
import Leave from "./pages/Leave";
import Attendance from "./pages/Attendance";
import Payroll from "./pages/Payroll";
import Shifts from "./pages/Shifts";
import Users from "./pages/Users";
import Risks from "./pages/Risks";
import Revenue from "./pages/Revenue";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";
import Compliance from "./pages/Compliance";
import AccessControl from "./pages/AccessControl";
import Approvals from "./pages/Approvals";
import Payslips from "./pages/Payslips";

const queryClient = new QueryClient();

const App = () => {
  const [user, setUser] = useState<any>({ id: '1', name: 'Demo User', role: 'ADMIN', email: 'admin@company.com' });

  const login = async (email: string, password: string) => {
    if (email === 'admin@company.com' && password === 'demo123') {
      setUser({ id: '1', name: 'Admin User', role: 'ADMIN', email });
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const logout = () => setUser(null);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContext.Provider value={{ user, login, logout }}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
              <Route path="/*" element={
                user ? (
                  <div className="flex h-screen w-full">
                    <Sidebar />
                    <div className="flex flex-col flex-1 overflow-hidden">
                      <Topbar />
                      <main className="flex-1 overflow-y-auto bg-background">
                        <Routes>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/onboarding" element={<Onboarding />} />
                          <Route path="/access-control" element={<AccessControl />} />
                          <Route path="/compliance" element={<Compliance />} />
                          <Route path="/projects" element={<Projects />} />
                          <Route path="/leave" element={<Leave />} />
                          <Route path="/attendance" element={<Attendance />} />
                          <Route path="/payroll" element={<Payroll />} />
                          <Route path="/shifts" element={<Shifts />} />
                          <Route path="/users" element={<Users />} />
                          <Route path="/risks" element={<Risks />} />
                          <Route path="/revenue" element={<Revenue />} />
                          <Route path="/approvals" element={<Approvals />} />
                          <Route path="/payslips" element={<Payslips />} />
                          <Route path="/settings" element={<Settings />} />
                          <Route path="*" element={<NotFound />} />
                        </Routes>
                      </main>
                    </div>
                  </div>
                ) : <Navigate to="/login" />
              } />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthContext.Provider>
    </QueryClientProvider>
  );
};

export default App;
