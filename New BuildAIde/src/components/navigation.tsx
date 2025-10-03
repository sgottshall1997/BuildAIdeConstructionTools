import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Wrench, Menu } from "lucide-react";
import { tokenService } from "@/lib/token-service";
import { useAuthGuard } from "@/hooks/useAuthGuard";

export default function Navigation() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { redirectToLogin } = useAuthGuard();

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  const handleProtectedLinkClick = (e: React.MouseEvent, path: string) => {
    // Define protected routes that require authentication
    const protectedRoutes = [
      "/dashboard", "/project-scheduler", "/estimator", "/scheduler", 
      "/opportunities", "/ai-assistant", "/material-prices", 
      "/real-estate-listings", "/flip-portfolio", "/roi-calculator", 
      "/permit-lookup"
    ];

    if (protectedRoutes.includes(path) && !tokenService.isAuthenticated()) {
      e.preventDefault();
      console.log("🔒 [NAVIGATION] Protected route clicked without authentication:", path);
      redirectToLogin();
    }
  };

  const navItems = [
    { path: "/", label: "Dashboard" },
    { path: "/project-scheduler", label: "Project Scheduler" },
    { path: "/estimator", label: "Bid Estimator" },
    { path: "/scheduler", label: "Permit & Inspection Scheduler" },
    { path: "/opportunities", label: "New Business" },
    { path: "/ai-assistant", label: "AI Assistant" },
    { path: "/material-prices", label: "Material Prices" },
    { path: "/real-estate-listings", label: "Property Listings", section: "House Flipping" },
    { path: "/flip-portfolio", label: "Flip Portfolio" },
    { path: "/roi-calculator", label: "ROI Calculator" },
    { path: "/permit-lookup", label: "Permit Lookup" },
    { path: "/about", label: "About" },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Wrench className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Spence the Builder</h1>
                <p className="text-sm text-slate-500">Smart Tools Suite</p>
              </div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <div key={item.path} className="flex items-center">
                {item.section && (
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wide mr-4 border-l-2 border-slate-300 pl-4">
                    {item.section}
                  </div>
                )}
                <Link
                  href={item.path}
                  onClick={(e) => handleProtectedLinkClick(e, item.path)}
                  className={`font-medium transition-colors ${
                    isActive(item.path)
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="flex flex-col space-y-4 mt-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`block font-medium transition-colors ${
                        isActive(item.path)
                          ? "text-primary"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                      onClick={(e) => {
                        handleProtectedLinkClick(e, item.path);
                        setMobileMenuOpen(false);
                      }}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
