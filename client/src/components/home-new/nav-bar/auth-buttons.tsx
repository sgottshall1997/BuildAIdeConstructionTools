import React from 'react'
import { CustomButton } from '@/components/custom-button';
import { useLocation } from 'wouter';

const AuthButtons = () => {
    const [, setLocation] = useLocation();

    const handleSignUp = () => {
        setLocation('/signup');
    };

    const handleLogin = () => {
        setLocation('/login');
    };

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