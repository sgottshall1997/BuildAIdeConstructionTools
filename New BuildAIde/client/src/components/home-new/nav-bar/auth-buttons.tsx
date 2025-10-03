import React from 'react'
import { CustomButton } from '@/components/custom-button';
import { useLocation } from 'wouter';
import { tokenService } from '@/lib/token-service';
import { useLogout } from '@/hooks/useAuth';
import { useAuthToast } from '@/hooks/use-auth-toast';

const AuthButtons = () => {
    const [, setLocation] = useLocation();
    const logoutMutation = useLogout();
    const { showGenericSuccess } = useAuthToast();
    const isAuthenticated = tokenService.isAuthenticated();

    const handleSignUp = () => {
        setLocation('/signup');
    };

    const handleLogin = () => {
        setLocation('/login');
    };

    const handleLogout = () => {
        console.log("🔍 [AUTH BUTTONS] Logout clicked");
        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                console.log("✅ [AUTH BUTTONS] Logout successful");
                showGenericSuccess("👋 Logout Successful", "You have been logged out successfully.");
                // The useLogout hook will handle redirecting to home page
            },
            onError: (error) => {
                console.error("❌ [AUTH BUTTONS] Logout failed:", error);
            }
        });
    };

    // If user is authenticated, show logout button
    if (isAuthenticated) {
        return (
            <div className='flex gap-[10px]'>
                <CustomButton 
                    variant='outlined' 
                    className={'py-3 px-[50px]'}
                    onClick={handleLogout}
                    disabled={logoutMutation.isPending}
                >
                    {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
                </CustomButton>
            </div>
        );
    }

    // If user is not authenticated, show signup and login buttons
    return (
        <div className='flex gap-[10px]'>
            <CustomButton 
                variant='outlined' 
                className={'py-3 px-[50px]'}
                onClick={handleSignUp}
            >
                Sign Up
            </CustomButton>
            <CustomButton 
                className={'py-3 px-[61px]'}
                onClick={handleLogin}
            >
                Login
            </CustomButton>
        </div>
    );
}

export default AuthButtons;