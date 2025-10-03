import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import { Cookie, Settings, Shield } from "lucide-react";

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge className="mb-6 bg-amber-100 text-amber-800 border-amber-200 px-4 py-2">
            <Cookie className="w-4 h-4 mr-2" />
            Cookie Policy
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Cookie Policy
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <Card className="mb-8">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">What Are Cookies?</h2>
            <p className="text-slate-600 leading-relaxed">
              Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our platform.
            </p>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-4">
              <Settings className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-bold text-slate-900">How We Use Cookies</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Essential Cookies</h3>
                <p className="text-slate-600">Required for the platform to function properly. These cannot be disabled.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Performance Cookies</h3>
                <p className="text-slate-600">Help us understand how you use our platform to improve performance.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Functional Cookies</h3>
                <p className="text-slate-600">Remember your preferences and settings for a personalized experience.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex items-center mb-4">
              <Shield className="w-6 h-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-slate-900">Your Control</h2>
            </div>
            <p className="text-slate-600 leading-relaxed mb-4">
              You can control cookies through your browser settings. However, please note that disabling certain cookies may affect the functionality of our platform.
            </p>
            <ul className="space-y-2 text-slate-600">
              <li>• Manage cookies in your browser preferences</li>
              <li>• Clear cookies and browsing data anytime</li>
              <li>• Opt out of non-essential cookies</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Questions?</h2>
            <p className="text-amber-100">
              If you have questions about our use of cookies, please contact us.
            </p>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
