import React, { useState, useRef, useEffect } from "react";
import { Search, Bell } from "lucide-react";
import { useLocation } from "wouter";
import { rightmenu } from "@/assets/svg";
import { tokenService } from "@/lib/token-service";
import { useLogout } from "@/hooks/useAuth";
import { useAuthToast } from "@/hooks/use-auth-toast";

interface HeaderDashboardProps {
  userType?: 'contractor' | 'homeowner';
  title?: string;
  userName?: string;
  userInitials?: string;
}

const HeaderDashboard = ({ 
  userType = 'contractor', 
  title,
  userName,
  userInitials 
}: HeaderDashboardProps) => {
  const [showMenu, setShowMenu] = useState(false);
  const [, setLocation] = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);
  const logoutMutation = useLogout();
  const { showGenericSuccess } = useAuthToast();

  // Get user information from token
  const userFromToken = tokenService.getUserFromToken();
  
  // Dynamic content based on user type and token data
  const headerTitle = title || (userType === 'homeowner' ? 'Homeowner Tools' : 'Contractor Tools');
  const displayName = userName || userFromToken?.fullName || (userType === 'homeowner' ? 'Sarah Johnson' : 'John Smith');
  const displayRole = userType === 'homeowner' ? 'Homeowner' : 'Contractor';
  
  // Generate initials from the actual name
  const generateInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };
  
  const displayInitials = userInitials || generateInitials(displayName);

  // close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    console.log("🔍 [DASHBOARD HEADER] Logout clicked");
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        console.log("✅ [DASHBOARD HEADER] Logout successful");
        showGenericSuccess("👋 Logout Successful", "You have been logged out successfully.");
        setShowMenu(false);
        // The useLogout hook will handle redirecting to home page
      },
      onError: (error) => {
        console.error("❌ [DASHBOARD HEADER] Logout failed:", error);
      }
    });
  };

  return (
    <div className="flex h-[65px] sm:h-[75px] border-[1px] font-poppins border-b-[#F3F3F3] items-center justify-between bg-white px-2 sm:px-4 py-2 sm:py-3 w-full">
      {/* Left: Rightmenu icon + Contractor Tools title */}
      <div className="flex items-center gap-2 sm:gap-4">
        <img
          src={rightmenu}
          alt="Right Menu"
          className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer"
        />
        <h1 
          className="font-poppins font-semibold text-base sm:text-lg md:text-xl leading-5 sm:leading-6 tracking-[0%] align-middle ml-12 sm:ml-0"
          style={{ color: '#2A2A2A' }}
        >
          <span className="sm:hidden">{userType === 'homeowner' ? 'Homeowner' : 'Contractor'}</span>
          <span className="hidden sm:inline">{headerTitle}</span>
        </h1>
      </div>

      {/* Middle: Search bar - Hidden on mobile */}
      <div className="hidden md:flex">
        <div className="flex items-center bg-white rounded-[10px] border border-[#E5E7EB] px-3 py-1 w-[300px] lg:w-[432px] h-[36px] sm:h-[42px] mr-5">
          <Search className="text-[#9CA3AF] w-4 h-4" />
          <input
            type="text"
            placeholder="Search anything"
            className="bg-transparent outline-none px-2 text-sm w-full"
          />
        </div>
      </div>

      {/* Right: Notifications + Profile */}
      <div className="flex items-center gap-2 sm:gap-4 pr-2 relative" ref={menuRef}>
        <div className="relative cursor-pointer">
          <Bell className="text-gray-500 w-4 h-4 sm:w-5 sm:h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>

        <div className="text-right">
          <p className="text-xs sm:text-sm font-medium">{displayName}</p>
          <p className="text-xs text-gray-400">{displayRole}</p>
        </div>

        {/* Avatar */}
        <div
          className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-900 text-white flex items-center justify-center rounded-full text-xs sm:text-sm font-bold cursor-pointer hover:bg-blue-800 transition-colors"
          onClick={() => {
            console.log("Avatar clicked, toggling menu");
            setShowMenu((prev) => !prev);
          }}
        >
          {displayInitials}
        </div>

        {/* Dropdown Menu */}
        {showMenu && (
          <div className="absolute right-0 top-14 bg-white border border-gray-200 rounded-lg shadow-lg w-48 py-2 z-50">
            <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-100 sm:hidden">
              {displayName}
            </div>
            <button
              onClick={() => {
                console.log("Logout button clicked");
                handleLogout();
              }}
              disabled={logoutMutation.isPending}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <span>{logoutMutation.isPending ? 'Logging out...' : 'Logout'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeaderDashboard;
