import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../services/auth-service';
import { tokenService } from '../lib/token-service';
import { useAuthToast } from './use-auth-toast';
import { useLocation } from 'wouter';

// Auth mutation keys
export const authKeys = {
  all: ['auth'] as const,
  signup: () => [...authKeys.all, 'signup'] as const,
  signin: () => [...authKeys.all, 'signin'] as const,
  forgotPassword: () => [...authKeys.all, 'forgotPassword'] as const,
  resetPassword: () => [...authKeys.all, 'resetPassword'] as const,
  sendOTP: () => [...authKeys.all, 'sendOTP'] as const,
  verifyOTP: () => [...authKeys.all, 'verifyOTP'] as const,
  refreshToken: () => [...authKeys.all, 'refreshToken'] as const,
};

// Signup hook
export const useSignup = () => {
  const [, setLocation] = useLocation();
  const authToast = useAuthToast() as any;
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: authKeys.signup(),
    mutationFn: authService.signup,
    onSuccess: (response) => {
      console.log('Signup successful:', response);
      authToast.showSignupSuccess(response.user?.fullName || 'User');
      
      // Store access token and user data if provided
      if (response.accessToken && response.user) {
        const userData = {
          id: response.user.id.toString(),
          fullName: response.user.fullName,
          email: response.user.email
        };
        tokenService.setTokens(response.accessToken, userData);
      }
      
      // Redirect to home page
      setTimeout(() => {
        setLocation('/');
      }, 2000);
    },
    onError: (error: Error) => {
      console.error('Signup failed:', error);
      authToast.showSignupError(error.message);
    },
  });
};

// Signin hook
export const useSignin = () => {
  const [, setLocation] = useLocation();
  const authToast = useAuthToast() as any;
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: authKeys.signin(),
    mutationFn: authService.login,
    onSuccess: (response) => {
      console.log('Login successful:', response);
      authToast.showLoginSuccess(response.user?.fullName || 'User');
      
      // Store access token and user data (refresh token is in httpOnly cookie)
      if (response.accessToken && response.user) {
        const userData = {
          id: response.user.id.toString(),
          fullName: response.user.fullName,
          email: response.user.email
        };
        tokenService.setTokens(response.accessToken, userData);
      }
      
      // Invalidate and refetch user data
      queryClient.invalidateQueries({ queryKey: ['user'] });
      
      // Redirect to home page
      setTimeout(() => {
        setLocation('/');
      }, 2000);
    },
    onError: (error: Error) => {
      console.error('Login failed:', error);
      authToast.showLoginError(error.message);
    },
  });
};

// Forgot password hook
export const useForgotPassword = () => {
  const authToast = useAuthToast() as any;

  return useMutation({
    mutationKey: authKeys.forgotPassword(),
    mutationFn: authService.forgotPassword,
    onSuccess: (response) => {
      console.log('✅ [FORGOT PASSWORD HOOK] Request successful:', response);
      authToast.showForgotPasswordSuccess();
    },
    onError: (error: Error) => {
      console.error('❌ [FORGOT PASSWORD HOOK] Request failed:', error);
      authToast.showForgotPasswordError(error.message);
    },
  });
};

// Send OTP hook
export const useSendOTP = () => {
  const authToast = useAuthToast() as any;

  return useMutation({
    mutationKey: authKeys.sendOTP(),
    mutationFn: authService.sendOTP,
    onSuccess: (response) => {
      console.log('OTP sent successfully:', response);
      authToast.showOTPSentSuccess();
    },
    onError: (error: Error) => {
      console.error('Send OTP failed:', error);
      authToast.showOTPSentError(error.message);
    },
  });
};

// Verify OTP hook
export const useVerifyOTP = () => {
  const [, setLocation] = useLocation();
  const authToast = useAuthToast() as any;

  return useMutation({
    mutationKey: authKeys.verifyOTP(),
    mutationFn: authService.verifyOTP,
    onSuccess: (response, variables) => {
      console.log('OTP verified successfully:', response);
      authToast.showOTPVerifiedSuccess();
      
      // Redirect to create new password with email and OTP
      setTimeout(() => {
        setLocation(`/create-new-password?email=${encodeURIComponent(variables.email)}&otp=${variables.otp}`);
      }, 2000);
    },
    onError: (error: Error) => {
      console.error('Verify OTP failed:', error);
      authToast.showOTPVerifiedError(error.message);
    },
  });
};

// Reset password hook
export const useResetPassword = () => {
  const [, setLocation] = useLocation();
  const authToast = useAuthToast() as any;

  return useMutation({
    mutationKey: authKeys.resetPassword(),
    mutationFn: authService.resetPassword,
    onSuccess: (response) => {
      console.log('Password reset successful:', response);
      authToast.showPasswordResetSuccess();
      
      // Redirect to login page
      setTimeout(() => {
        setLocation('/login');
      }, 2000);
    },
    onError: (error: Error) => {
      console.error('Password reset failed:', error);
      authToast.showPasswordResetError(error.message);
    },
  });
};

// Refresh token hook
export const useRefreshToken = () => {
  return useMutation({
    mutationKey: authKeys.refreshToken(),
    mutationFn: authService.refreshToken,
    onSuccess: (response) => {
      console.log('Token refresh successful');
      // Store new access token (refresh token is automatically updated in cookie by server)
      tokenService.setTokens(response.accessToken);
    },
    onError: (error: Error) => {
      console.error('Token refresh failed:', error);
      // Clear tokens on refresh failure
      tokenService.clearTokens();
      // Redirect to login page
      window.location.href = '/login';
    },
  });
};

// Logout hook
export const useLogout = () => {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const authToast = useAuthToast() as any;

  return useMutation({
    mutationFn: async () => {
      // Clear tokens
      tokenService.clearTokens();
      // Clear all cached data
      queryClient.clear();
    },
    onSuccess: () => {
      console.log('Logout successful');
      authToast.showGenericSuccess('👋 Logout Successful', 'You have been logged out successfully.');
      setLocation('/'); // Redirect to landing page instead of login
    },
  });
};
