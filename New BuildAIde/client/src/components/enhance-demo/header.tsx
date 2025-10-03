import React from 'react'
import { Badge } from "@/components/ui/badge";
import { HardHat, Home, Target } from 'lucide-react';
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

const Header = ({ selectedView, setSelectedView, setShowTour }: any) => {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Badge className="bg-yellow-400 text-yellow-900 mb-4">
            🚀 INTERACTIVE DEMO MODE
          </Badge>
          <h1 className="text-4xl font-bold mb-2">ConstructionSmartTools Demo</h1>
          <p className="text-xl text-blue-100 mb-6">
            Experience the power of AI-driven construction management
          </p>

          {/* Mode Toggle */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="flex items-center gap-3 bg-white/10 rounded-full p-2" data-tour="mode-toggle">
              <div className="flex items-center gap-2">
                <Home className="w-5 h-5" />
                <span className={selectedView === 'homeowner' ? 'font-semibold' : 'opacity-75'}>
                  Homeowner
                </span>
              </div>
              <Switch
                checked={selectedView === 'professional'}
                onCheckedChange={(checked) => setSelectedView(checked ? 'professional' : 'homeowner')}
                className="data-[state=checked]:bg-orange-500"
              />
              <div className="flex items-center gap-2">
                <HardHat className="w-5 h-5" />
                <span className={selectedView === 'professional' ? 'font-semibold' : 'opacity-75'}>
                  Professional
                </span>
              </div>
            </div>

            <Button
              onClick={() => setShowTour(true)}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <Target className="w-4 h-4 mr-2" />
              Start Tour
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-semibold">✓ Pre-filled Sample Data</div>
              <div className="text-blue-200">Real project scenarios</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-semibold">✓ Interactive Tooltips</div>
              <div className="text-blue-200">Guided experience</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <div className="font-semibold">✓ No API Calls</div>
              <div className="text-blue-200">Instant responses</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Header;