import React from "react";
import AuthLayout from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

const TestAuthLayout = () => {
  return (
    <AuthLayout
      title="Register Your Account"
      subtitle="Setting up an account takes less than one minute"
      tagline="Back To Where Renovation Begins with Clarity"
      description="Enter your personal information to connect with us!"
    >
      <div className="w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Register Your Account</h1>
          <p className="text-gray-600">Setting up an account takes less than one minute</p>
        </div>

        {/* Form Fields */}
        <div className="space-y-6">
          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">Full Name</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg width="12" height="16" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.00292587 15.3799C0.00292587 12.1662 2.6081 9.56107 5.82176 9.56107C9.03543 9.56107 11.6406 12.1662 11.6406 15.3799H0.00292587ZM5.82176 8.83372C3.41058 8.83372 1.45763 6.88077 1.45763 4.46959C1.45763 2.05841 3.41058 0.105469 5.82176 0.105469C8.23294 0.105469 10.1859 2.05841 10.1859 4.46959C10.1859 6.88077 8.23294 8.83372 5.82176 8.83372Z" fill="#3A3A3A"/>
                </svg>
              </div>
              <Input
                id="fullName"
                type="text"
                placeholder="Enter name"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.4828 5.33985H11.8802C12.266 5.33985 12.5788 5.65265 12.5788 6.03851V14.4224C12.5788 14.8083 12.266 15.1211 11.8802 15.1211H0.701587C0.31573 15.1211 0.00292587 14.8083 0.00292587 14.4224V6.03851C0.00292587 5.65265 0.31573 5.33985 0.701587 5.33985H2.09891V4.64118C2.09891 2.32602 3.97571 0.449219 6.29087 0.449219C8.60603 0.449219 10.4828 2.32602 10.4828 4.64118V5.33985ZM9.08552 5.33985V4.64118C9.08552 3.09774 7.83429 1.84654 6.29087 1.84654C4.74743 1.84654 3.49623 3.09774 3.49623 4.64118V5.33985H9.08552ZM2.79757 7.43583V8.83315H4.19489V7.43583H2.79757ZM2.79757 9.53181V10.9291H4.19489V9.53181H2.79757ZM2.79757 11.6278V13.0251H4.19489V11.6278H2.79757Z" fill="#3A3A3A"/>
                </svg>
              </div>
              <Input
                id="phone"
                type="tel"
                defaultValue="+92 334 6574 433"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Email Address */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0.665731 0.869141H12.596C12.962 0.869141 13.2587 1.14559 13.2587 1.4866V11.366C13.2587 11.707 12.962 11.9835 12.596 11.9835H0.665731C0.299685 11.9835 0.00294113 11.707 0.00294113 11.366V1.4866C0.00294113 1.14559 0.299685 0.869141 0.665731 0.869141ZM6.67101 6.23051L2.42028 2.8683L1.56234 3.80969L6.67929 7.85704L11.7041 3.8059L10.8366 2.87209L6.67101 6.23051Z" fill="#3A3A3A"/>
                </svg>
              </div>
              <Input
                id="email"
                type="email"
                defaultValue="example@gmail.com"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password" className="text-sm font-medium text-gray-700">Password</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.4828 5.33985H11.8802C12.266 5.33985 12.5788 5.65265 12.5788 6.03851V14.4224C12.5788 14.8083 12.266 15.1211 11.8802 15.1211H0.701587C0.31573 15.1211 0.00292587 14.8083 0.00292587 14.4224V6.03851C0.00292587 5.65265 0.31573 5.33985 0.701587 5.33985H2.09891V4.64118C2.09891 2.32602 3.97571 0.449219 6.29087 0.449219C8.60603 0.449219 10.4828 2.32602 10.4828 4.64118V5.33985ZM9.08552 5.33985V4.64118C9.08552 3.09774 7.83429 1.84654 6.29087 1.84654C4.74743 1.84654 3.49623 3.09774 3.49623 4.64118V5.33985H9.08552ZM2.79757 7.43583V8.83315H4.19489V7.43583H2.79757ZM2.79757 9.53181V10.9291H4.19489V9.53181H2.79757ZM2.79757 11.6278V13.0251H4.19489V11.6278H2.79757Z" fill="#3A3A3A"/>
                </svg>
              </div>
              <Input
                id="password"
                type="password"
                defaultValue="**********"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg className="h-5 w-5 text-gray-400 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">Confirm Password</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg width="13" height="16" viewBox="0 0 13 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10.4828 5.33985H11.8802C12.266 5.33985 12.5788 5.65265 12.5788 6.03851V14.4224C12.5788 14.8083 12.266 15.1211 11.8802 15.1211H0.701587C0.31573 15.1211 0.00292587 14.8083 0.00292587 14.4224V6.03851C0.00292587 5.65265 0.31573 5.33985 0.701587 5.33985H2.09891V4.64118C2.09891 2.32602 3.97571 0.449219 6.29087 0.449219C8.60603 0.449219 10.4828 2.32602 10.4828 4.64118V5.33985ZM9.08552 5.33985V4.64118C9.08552 3.09774 7.83429 1.84654 6.29087 1.84654C4.74743 1.84654 3.49623 3.09774 3.49623 4.64118V5.33985H9.08552ZM2.79757 7.43583V8.83315H4.19489V7.43583H2.79757ZM2.79757 9.53181V10.9291H4.19489V9.53181H2.79757ZM2.79757 11.6278V13.0251H4.19489V11.6278H2.79757Z" fill="#3A3A3A"/>
                </svg>
              </div>
              <Input
                id="confirmPassword"
                type="password"
                defaultValue="**********"
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                <svg className="h-5 w-5 text-gray-400 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start space-x-3">
            <Checkbox
              id="terms"
              defaultChecked
              className="mt-1"
            />
            <Label htmlFor="terms" className="text-sm text-gray-700">
              Creating an account means you are okay with our{" "}
              <a href="#" className="text-blue-600 hover:underline">Terms and Conditions of Service</a>,{" "}
              <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>, and{" "}
              <a href="#" className="text-blue-600 hover:underline">Default Notification Settings</a>.
            </Label>
          </div>

          {/* Register Button */}
          <Button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg">
            Register
          </Button>

          {/* Separator */}
          <Separator className="my-6" />
          <div className="text-center">
            <p className="text-sm text-gray-500">Or register with</p>
          </div>

          {/* Google Button */}
          <Button variant="outline" className="w-full py-3 border-gray-300 hover:bg-gray-50">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </Button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <a href="/login" className="text-blue-600 hover:underline font-medium">Log in</a>
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

export default TestAuthLayout;
