import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import { Shield, Lock, FileText } from "lucide-react";
import { Link } from "wouter";

export default function GDPR() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-indigo-100 text-indigo-800 border-indigo-200 px-4 py-2">
            <Shield className="w-4 h-4 mr-2" />
            GDPR Compliance
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            GDPR Information
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Your data protection rights under the General Data Protection Regulation.
          </p>
        </div>

        <Card className="mb-12 border-2 border-indigo-200">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FileText className="w-8 h-8 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Coming Soon</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              We're preparing comprehensive GDPR compliance documentation. Check back soon for detailed information about your data rights.
            </p>
            <Link href="/" className="inline-block">
              <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                Back to Home
              </button>
            </Link>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardContent className="p-6">
              <Shield className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Your Rights</h3>
              <p className="text-slate-600 text-sm">
                Access, rectify, erase, or port your personal data at any time.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <Lock className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Data Security</h3>
              <p className="text-slate-600 text-sm">
                We implement robust security measures to protect your information.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
