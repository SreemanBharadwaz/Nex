// Auth utilities and role-based access control
import React from 'react';
import { UserRole } from './types';

// Mock auth context (will be replaced with real Supabase auth)
export const AuthContext = React.createContext<{
  user: { id: string; name: string; role: UserRole; email: string } | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}>({
  user: null,
  login: async () => {},
  logout: () => {},
});

export const useAuth = () => React.useContext(AuthContext);

// Role-based access control helper
export const Can: React.FC<{ roles: UserRole[]; children: React.ReactNode }> = ({ 
  roles, 
  children 
}) => {
  const { user } = useAuth();
  
  if (!user || !roles.includes(user.role)) {
    return null;
  }
  
  return <>{children}</>;
};

// Check if user has permission
export const hasRole = (user: { role: UserRole } | null, roles: UserRole[]) => {
  return user ? roles.includes(user.role) : false;
};