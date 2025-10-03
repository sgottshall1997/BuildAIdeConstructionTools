import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import { Wrench, Hammer, Calculator, Calendar } from "lucide-react";
import { Link } from "wouter";

export default function Tools() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-cyan-100 text-cyan-800 border-cyan-200 px-4 py-2">
            <Wrench className="w-4 h-4 mr-2" />
            Tools Overview
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Our Tools
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Explore our suite of AI-powered construction planning and management tools.
          </p>
        </div>

        <Card className="mb-12 border-2 border-cyan-200">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Wrench className="w-8 h-8 text-cyan-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Coming Soon</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              We're preparing a comprehensive overview of all our tools. Check back soon to explore everything BuildAIde has to offer!
            </p>
            <Link href="/" className="inline-block">
              <button className="px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors">
                Back to Home
              </button>
            </Link>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-6">
              <Calculator className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Estimating Tools</h3>
              <p className="text-slate-600 text-sm">
                AI-powered bid estimation and cost calculation tools.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <Calendar className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Planning Tools</h3>
              <p className="text-slate-600 text-sm">
                Schedule building, budget planning, and timeline management.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <Hammer className="w-8 h-8 text-orange-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Project Management</h3>
              <p className="text-slate-600 text-sm">
                Subcontractor tracking, expense management, and more.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <Wrench className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">AI Assistant</h3>
              <p className="text-slate-600 text-sm">
                Smart AI guidance for all your construction questions.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
