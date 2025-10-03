import { tokenService } from '../lib/token-service';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Types
export interface SignupData {
  fullName: string;
  phoneNumber: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  email: string;
  otp: string;
  password: string;
}

export interface SendOTPData {
  email: string;
}

export interface VerifyOTPData {
  email: string;
  otp: string;
}

export interface VerifyEmailData {
  token: string;
}

export interface AuthResponse {
  message: string;
  user?: {
    id: number;
    fullName: string;
    email: string;
  };
  accessToken?: string;
}

// Helper function to make API requests
const makeRequest = async <T>(
  endpoint: string,
  options: RequestInit = {},
  retryCount = 0
): Promise<T> => {
  const url = `${API_BASE_URL}/auth${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  // Add authorization header if available (except for public endpoints)
  const authHeaders = await getAuthHeaders(endpoint);
  
  const config: RequestInit = {
    ...options,
    credentials: 'include', // Always include cookies
    headers: {
      ...defaultHeaders,
      ...authHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    // Handle 401 Unauthorized - try to refresh token
    if (response.status === 401 && retryCount === 0 && endpoint !== '/refresh-token') {
      console.log('🔄 [AUTH SERVICE] 401 received, attempting token refresh...');
      
      const newAccessToken = await tokenService.refreshAccessToken();
      if (newAccessToken) {
        console.log('🔄 [AUTH SERVICE] Token refreshed, retrying request...');
        return makeRequest<T>(endpoint, options, retryCount + 1);
      }
    }

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('An unexpected error occurred');
  }
};

// Helper function to get auth headers
const getAuthHeaders = async (endpoint: string): Promise<Record<string, string>> => {
  // Don't add auth headers for public endpoints
  const publicEndpoints = ['/signin', '/signup', '/refresh-token', '/forgot-password', '/send-otp', '/verify-otp', '/reset-password', '/verify-email', '/test-email'];
  
  if (publicEndpoints.includes(endpoint)) {
    return {};
  }

  return await tokenService.getAuthHeaders();
};

// Auth service functions
export const authService = {
  signup: async (data: SignupData): Promise<AuthResponse> => {
    return makeRequest<AuthResponse>('/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  login: async (data: LoginData): Promise<AuthResponse> => {
    return makeRequest<AuthResponse>('/signin', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  forgotPassword: async (data: ForgotPasswordData): Promise<{ message: string }> => {
    return makeRequest<{ message: string }>('/forgot-password', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  resetPassword: async (data: ResetPasswordData): Promise<{ message: string }> => {
    return makeRequest<{ message: string }>('/reset-password', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  verifyEmail: async (data: VerifyEmailData): Promise<{ message: string }> => {
    return makeRequest<{ message: string }>('/verify-email', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  sendOTP: async (data: SendOTPData): Promise<{ message: string }> => {
    return makeRequest<{ message: string }>('/send-otp', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  verifyOTP: async (data: VerifyOTPData): Promise<AuthResponse> => {
    return makeRequest<AuthResponse>('/verify-otp', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  testEmail: async (data: { email: string }): Promise<{ message: string; otp: string }> => {
    return makeRequest<{ message: string; otp: string }>('/test-email', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  refreshToken: async (): Promise<{ accessToken: string }> => {
    return makeRequest<{ accessToken: string }>('/refresh-token', {
      method: 'POST',
    });
  },
};
