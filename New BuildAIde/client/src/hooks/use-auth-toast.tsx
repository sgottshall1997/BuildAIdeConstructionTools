import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useLocation } from "wouter";

interface AuthToastReturn {
  showSuccessToast: (title: string, description: string) => void;
  showErrorToast: (title: string, description: string) => void;
  showGenericError: (title: string, error: string) => void;
  showGenericSuccess: (title: string, message: string) => void;
  showSignupSuccess: (userName: string) => void;
  showSignupError: (error: string) => void;
  showLoginSuccess: (userName: string) => void;
  showLoginError: (error: string) => void;
  showLoginRequired: () => void;
  showForgotPasswordSuccess: () => void;
  showForgotPasswordError: (error: string) => void;
  showOTPSentSuccess: () => void;
  showOTPSentError: (error: string) => void;
  showOTPVerifiedSuccess: () => void;
  showOTPVerifiedError: (error: string) => void;
  showPasswordResetSuccess: () => void;
  showPasswordResetError: (error: string) => void;
  showEmailVerificationSuccess: () => void;
  showEmailVerificationError: (error: string) => void;
}

export function useAuthToast(): AuthToastReturn {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const showSuccessToast = (title: string, description: string) => {
    toast({
      title,
      description,
      variant: "default",
      duration: 5000,
    });
  };

  const showErrorToast = (title: string, description: string) => {
    toast({
      title,
      description,
      variant: "destructive",
      duration: 5000,
    });
  };

  const showSignupSuccess = (userName: string) => {
    showSuccessToast(
      "🎉 Registration Successful!",
      `Welcome to BuildAIde, ${userName}! Please check your email to verify your account.`
    );
  };

  const showSignupError = (error: string) => {
    showErrorToast(
      "Registration Failed",
      error || "Something went wrong during registration. Please try again."
    );
  };

  const showLoginSuccess = (userName: string) => {
    showSuccessToast(
      "✅ Login Successful!",
      `Welcome back, ${userName}! You're now logged in.`
    );
  };

  const showLoginError = (error: string) => {
    showErrorToast(
      "Login Failed",
      error || "Invalid credentials. Please check your email and password."
    );
  };

  const showForgotPasswordSuccess = () => {
    showSuccessToast(
      "📧 Reset Link Sent!",
      "If your email exists in our system, you'll receive a password reset link shortly."
    );
  };

  const showForgotPasswordError = (error: string) => {
    showErrorToast(
      "Reset Request Failed",
      error || "Failed to send reset link. Please try again."
    );
  };

  const showOTPSentSuccess = () => {
    showSuccessToast(
      "📱 OTP Sent!",
      "A verification code has been sent to your email. Please check your inbox."
    );
  };

  const showOTPSentError = (error: string) => {
    showErrorToast(
      "OTP Send Failed",
      error || "Failed to send verification code. Please try again."
    );
  };

  const showOTPVerifiedSuccess = () => {
    showSuccessToast(
      "✅ Code Verified!",
      "Your verification code has been confirmed successfully."
    );
  };

  const showOTPVerifiedError = (error: string) => {
    showErrorToast(
      "Verification Failed",
      error || "Invalid or expired verification code. Please try again."
    );
  };

  const showPasswordResetSuccess = () => {
    showSuccessToast(
      "🔒 Password Reset!",
      "Your password has been successfully updated. You can now log in with your new password."
    );
  };

  const showPasswordResetError = (error: string) => {
    showErrorToast(
      "Password Reset Failed",
      error || "Failed to reset password. Please try again."
    );
  };

  const showEmailVerificationSuccess = () => {
    showSuccessToast(
      "📧 Email Verified!",
      "Your email address has been successfully verified."
    );
  };

  const showEmailVerificationError = (error: string) => {
    showErrorToast(
      "Email Verification Failed",
      error || "Failed to verify email. Please try again."
    );
  };

  const showGenericError = (title: string, error: string) => {
    showErrorToast(
      title,
      error || "Something went wrong. Please try again."
    );
  };

  const showGenericSuccess = (title: string, message: string) => {
    showSuccessToast(title, message);
  };

  const showLoginRequired = () => {
    const loginAction = (
      <ToastAction
        altText="Login"
        onClick={() => {
          console.log("🔍 [AUTH TOAST] Login button clicked");
          setLocation('/login');
        }}
        className="bg-blue-600 hover:bg-blue-700 text-white border-blue-600 hover:border-blue-700"
      >
        Login
      </ToastAction>
    );

    toast({
      title: "🔒 Login Required",
      description: "Please log in to access this feature.",
      variant: "destructive",
      duration: 8000, // Show longer so user has time to read and click
      action: loginAction,
    });
  };

  return {
    // Generic methods
    showSuccessToast,
    showErrorToast,
    showGenericError,
    showGenericSuccess,
    
    // Specific auth methods
    showSignupSuccess,
    showSignupError,
    showLoginSuccess,
    showLoginError,
    showLoginRequired,
    showForgotPasswordSuccess,
    showForgotPasswordError,
    showOTPSentSuccess,
    showOTPSentError,
    showOTPVerifiedSuccess,
    showOTPVerifiedError,
    showPasswordResetSuccess,
    showPasswordResetError,
    showEmailVerificationSuccess,
    showEmailVerificationError,
  } as const;
}
