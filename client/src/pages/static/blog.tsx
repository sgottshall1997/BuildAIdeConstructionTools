import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import { BookOpen, PenTool, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <Badge className="mb-6 bg-orange-100 text-orange-800 border-orange-200 px-4 py-2">
            <BookOpen className="w-4 h-4 mr-2" />
            Blog & Insights
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            BuildAIde Blog
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Construction insights, industry trends, and AI technology updates.
          </p>
        </div>

        <Card className="mb-12 border-2 border-orange-200">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <PenTool className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Coming Soon</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Our blog is currently under construction (pun intended!). We'll be sharing valuable insights about construction, AI, and industry trends very soon.
            </p>
            <Link href="/" className="inline-block">
              <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors">
                Back to Home
              </button>
            </Link>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardContent className="p-6">
              <TrendingUp className="w-8 h-8 text-green-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Industry Trends</h3>
              <p className="text-slate-600 text-sm">
                Stay updated with the latest construction industry trends and innovations.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <BookOpen className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">AI Insights</h3>
              <p className="text-slate-600 text-sm">
                Learn how AI is transforming construction planning and execution.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
