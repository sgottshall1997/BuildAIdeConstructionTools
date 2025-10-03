import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { tokenService } from '../lib/token-service';
import { useAuthToast } from './use-auth-toast';

export const useAuthGuard = (redirectPath: string = '/login') => {
  const [, setLocation] = useLocation();
  const { showLoginRequired } = useAuthToast();

  const checkAuthAndRedirect = () => {
    console.log("🔍 [AUTH GUARD] Checking authentication...");
    
    if (!tokenService.isAuthenticated()) {
      console.log("❌ [AUTH GUARD] User not authenticated, showing login required toast");
      
      // Show toast notification with login button
      showLoginRequired();
      
      return false;
    }
    
    console.log("✅ [AUTH GUARD] User is authenticated");
    return true;
  };

  return {
    isAuthenticated: tokenService.isAuthenticated(),
    checkAuthAndRedirect,
    redirectToLogin: () => {
      showLoginRequired();
    }
  };
};
