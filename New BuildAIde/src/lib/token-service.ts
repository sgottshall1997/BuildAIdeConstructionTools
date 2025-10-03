import { authService } from '../services/auth-service';

// Token service functions
export const tokenService = {
  // Get access token from localStorage
  getAccessToken: (): string | null => {
    return localStorage.getItem('accessToken');
  },

  // Store access token and user data in localStorage (refresh token is in httpOnly cookie)
  setTokens: (accessToken: string, userData?: { id: string; fullName: string; email: string }): void => {
    localStorage.setItem('accessToken', accessToken);
    if (userData) {
      localStorage.setItem('userData', JSON.stringify(userData));
    }
  },

  // Clear tokens (access token from localStorage, refresh token cookie will be cleared by server)
  clearTokens: (): void => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('userData');
  },

  // Check if user is authenticated (only check access token, refresh token is in cookie)
  isAuthenticated: (): boolean => {
    return !!tokenService.getAccessToken();
  },

  // Get user information from localStorage (stored during login)
  getUserFromToken: (): { id: string; fullName: string; email: string } | null => {
    try {
      const userData = localStorage.getItem('userData');
      if (!userData) return null;
      
      return JSON.parse(userData);
    } catch (error) {
      console.error('Error getting user data from localStorage:', error);
      return null;
    }
  },

  // Get valid access token (refresh if needed)
  getValidAccessToken: async (): Promise<string | null> => {
    const accessToken = tokenService.getAccessToken();

    if (!accessToken) {
      return null;
    }

    // Check if access token is expired (basic check - you might want to decode JWT)
    if (tokenService.isTokenExpired(accessToken)) {
      console.log('🔄 [TOKEN SERVICE] Access token expired, refreshing...');
      return await tokenService.refreshAccessToken();
    }

    return accessToken;
  },

  // Refresh access token using refresh token from cookie
  refreshAccessToken: async (): Promise<string | null> => {
    try {
      console.log('🔄 [TOKEN SERVICE] Refreshing access token...');
      
      const response = await authService.refreshToken();
      
      console.log('✅ [TOKEN SERVICE] Token refresh successful');
      
      // Store new access token (refresh token is automatically updated in cookie by server)
      // Note: We don't have user data during refresh, so we only update the access token
      tokenService.setTokens(response.accessToken);
      
      return response.accessToken;
    } catch (error) {
      console.error('❌ [TOKEN SERVICE] Token refresh failed:', error);
      
      // Clear tokens on refresh failure
      tokenService.clearTokens();
      
      // Redirect to login page
      window.location.href = '/login';
      
      return null;
    }
  },

  // Basic token expiry check (you might want to decode JWT for more accurate check)
  isTokenExpired: (token: string): boolean => {
    try {
      // Simple check - in production, you should decode the JWT and check expiry
      // For now, we'll assume tokens expire after 15 minutes
      const tokenData = JSON.parse(atob(token.split('.')[1]));
      const expiryTime = tokenData.exp * 1000; // Convert to milliseconds
      const currentTime = Date.now();
      
      // Add 5 minute buffer to refresh before actual expiry
      return currentTime >= (expiryTime - 5 * 60 * 1000);
    } catch (error) {
      console.error('❌ [TOKEN SERVICE] Error checking token expiry:', error);
      // If we can't decode the token, assume it's expired
      return true;
    }
  },

  // Add authorization header to requests
  getAuthHeaders: async (): Promise<Record<string, string>> => {
    const accessToken = await tokenService.getValidAccessToken();
    
    if (!accessToken) {
      return {};
    }

    return {
      'Authorization': `Bearer ${accessToken}`,
    };
  },
};
