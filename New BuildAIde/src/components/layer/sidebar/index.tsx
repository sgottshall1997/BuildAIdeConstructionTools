import React, { useState } from "react";
import { useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import {
  whiteLogo,
  contractor_tools,
  homeiconsblue,
  homeiconswhite,
  calenderblue,
  calenderwhite,
  fileblue,
  filewhite,
  eventblue,
  eventwhite,
  coinblue,
  coinwhite,
  gameblue,
  gamewhite,
  userblue,
  userwhite,
  searchblue,
  searchwhite,
  currencyblue,
  currencywhite,
} from "@/assets/svg";
import { contractorMenuConfig, homeownerMenuConfig, MenuConfig } from "@/config/menuItems";

interface SideBarProps {
  onMenuClick: (page: string) => void;
  activePage: string;
  isOpen: boolean;
  onToggle: () => void;
  userType?: 'contractor' | 'homeowner';
}

const SideBar = ({
  onMenuClick,
  activePage,
  isOpen,
  onToggle,
  userType = 'contractor'
}: SideBarProps) => {
  const [, setLocation] = useLocation();
  
  // Get menu configuration based on user type
  const menuConfig: MenuConfig = userType === 'homeowner' ? homeownerMenuConfig : contractorMenuConfig;

  // Icon mapping from string names to actual imported icons
  const iconMap: { [key: string]: string } = {
    homeiconsblue,
    homeiconswhite,
    calenderblue,
    calenderwhite,
    fileblue,
    filewhite,
    eventblue,
    eventwhite,
    coinblue,
    coinwhite,
    gameblue,
    gamewhite,
    userblue,
    userwhite,
    searchblue,
    searchwhite,
    currencyblue,
    currencywhite,
  };

  const handleLogoClick = () => {
    setLocation("/");
  };

  const MenuItem = ({
    iconActive,
    iconInactive,
    text,
  }: {
    iconActive: string;
    iconInactive: string;
    text: string;
  }) => {
    const isActive = activePage === text;

    return (
      <div
        onClick={() => onMenuClick(text)}
        className={`flex items-center gap-2 sm:gap-3 h-[36px] sm:h-[40px] rounded-[8px] sm:rounded-[10px] cursor-pointer transition px-2 sm:px-3
          ${
            isActive
              ? "bg-white text-[#1D3679]"
              : "hover:bg-white/20 text-white"
          }`}
      >
        <img
          src={isActive ? iconMap[iconActive] : iconMap[iconInactive]}
          alt={text}
          className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] flex-shrink-0"
        />
        {/* Text only visible when sidebar is expanded */}
        {isOpen && (
          <span className="text-xs sm:text-sm pt-[1px] font-medium whitespace-nowrap overflow-hidden">
            {text}
          </span>
        )}
      </div>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Mobile Menu Button - Always visible on mobile when sidebar is closed */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="fixed top-3 left-3 z-50 md:hidden bg-[#1D3679] text-white p-2.5 rounded-lg shadow-lg hover:bg-[#1D3679]/90 transition-colors border border-white/20"
          aria-label="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Sidebar */}
      <div
        className={`h-screen pr-3 max-w-full bg-[linear-gradient(111.18deg,#1D3679_8.14%,#137DC5_125.55%)] flex flex-col transition-all duration-300 ${
          isOpen ? 'w-[280px] sm:w-[290px]' : 'w-[70px] sm:w-[80px]'
        } ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } fixed md:relative z-50`}
      >
      {/* Header with Logo and Close Button */}
      <div className="pl-3 sm:pl-4 pt-3">
        <div className={`flex items-center mb-3 ${isOpen ? 'justify-between' : 'justify-center'}`}>
          {/* Logo - only show when sidebar is open */}
          {isOpen && (
            <div 
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity duration-200"
              onClick={handleLogoClick}
            >
              <img
                src={whiteLogo}
                className="w-[50px] h-[60px] sm:w-[60px] sm:h-[70px]"
                alt="Logo"
              />
            </div>
          )}
          {/* Menu Toggle Button - Always visible */}
          <button
            onClick={onToggle}
            className="text-white hover:opacity-80 transition-opacity duration-200 p-1"
            aria-label="Toggle Sidebar"
          >
            {isOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex flex-col gap-1">
          {/* Main Tools - Only show when on the main tools page */}
          {activePage === menuConfig.mainTitle && (
            <div 
              className="flex items-center gap-2 sm:gap-3 h-[36px] sm:h-[40px] rounded-[8px] sm:rounded-[10px] cursor-pointer transition px-2 sm:px-3 bg-white text-[#1D3679] hover:opacity-80"
              onClick={() => onMenuClick(menuConfig.mainTitle)}
            >
              <img
                src={contractor_tools} // You can make this dynamic too if needed
                alt={menuConfig.mainTitle}
                className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] flex-shrink-0"
              />
              {isOpen && (
                <span className="text-xs sm:text-sm font-medium whitespace-nowrap overflow-hidden">
                  {menuConfig.mainTitle}
                </span>
              )}
            </div>
          )}

          {isOpen && (
            <p className="uppercase text-[10px] sm:text-xs pl-3 sm:pl-4 text-white/70 mb-3 mt-4">Menu</p>
          )}
          {menuConfig.menuItems.map((item, index) => (
            <MenuItem
              key={index}
              iconActive={item.iconActive}
              iconInactive={item.iconInactive}
              text={item.text}
            />
          ))}
        </nav>
      </div>

      {/* Switch Mode Section */}
      {isOpen && (
        <div className="pl-5 sm:pl-7 pr-3 sm:pr-4 pt-4 font-poppins font-normal text-white">
          <p className="uppercase text-[10px] sm:text-xs text-white/70 mb-3 sm:mb-4">Switch Mode</p>
          <div className="flex items-center justify-between">
            <span className="text-xs sm:text-sm">{menuConfig.switchModeText}</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-8 h-4 sm:w-10 sm:h-5 bg-gray-400 rounded-full peer peer-checked:bg-white transition-colors"></div>
              <div className="absolute left-0.5 top-0.5 sm:left-1 sm:top-1 w-3 h-3 bg-white rounded-full peer-checked:translate-x-4 sm:peer-checked:translate-x-5 peer-checked:bg-[#1D3679] transition-transform"></div>
            </label>
          </div>
        </div>
      )}
      </div>
    </>
  );
};

export default SideBar;
