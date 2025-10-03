"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Calculator,
  DollarSign,
  TrendingUp,
  Calendar,
  PieChart,
  Target,
  Home,
  Wrench,
  CheckCircle,
  AlertTriangle,
  Plus,
  Download,
  Filter,
  Search,
  BarChart3,
  Clock,
  Users,
  Building,
  ArrowUp,
  Paperclip,
  Mic
} from "lucide-react";
import { bulb, chatround, pin } from '../../../../assets/svg';
import optionalupgrades from '../../../../assets/svg/optionalupgrades.svg';
import mic from '../../../../assets/svg/mic.svg';
import { useToast } from "@/hooks/use-toast";
import { ResultsExport } from "@/components/ui/results-export";
import {
  useFieldValidation,
  validationRules,
} from "@/components/ui/form-validation";
import DemoFeedback from "@/components/demo-feedback";
import { useDemoMode } from "@/hooks/useDemoMode";
import { apiRequest } from "@/lib/queryClient";

const BudgetPlanner = () => {
  const [projectType, setProjectType] = useState('');
  const [squareFootage, setSquareFootage] = useState('');
  const [materialQuality, setMaterialQuality] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: "Hi! I'm your Budget Planning Assistant. I can help you with budget estimates, cost analysis, financial planning, and project budgeting. How can I assist you today?",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([]);
  const { toast } = useToast();
  const { isDemoMode } = useDemoMode();

  const upgrades = [
    {
      id: 'smart-home-1',
      title: 'Smart Home Integration',
      description: 'Smart lighting, thermostats, and security.',
      price: '$3,500'
    },
    {
      id: 'smart-home-2',
      title: 'Smart Home Integration',
      description: 'Smart lighting, thermostats, and security.',
      price: '$3,500'
    },
    {
      id: 'smart-home-3',
      title: 'Smart Home Integration',
      description: 'Smart lighting, thermostats, and security.',
      price: '$3,500'
    },
    {
      id: 'smart-home-4',
      title: 'Smart Home Integration',
      description: 'Smart lighting, thermostats, and security.',
      price: '$3,500'
    },
    {
      id: 'smart-home-5',
      title: 'Smart Home Integration',
      description: 'Smart lighting, thermostats, and security.',
      price: '$3,500'
    }
  ];

  const handleUpgradeToggle = (upgradeId: string) => {
    setSelectedUpgrades(prev => 
      prev.includes(upgradeId) 
        ? prev.filter(id => id !== upgradeId)
        : [...prev, upgradeId]
    );
  };

  const handleChatSubmit = async () => {
    if (!chatInput.trim() || isLoading) return;
    
    const userMessage = {
      id: chatMessages.length + 1,
      type: 'user',
      content: chatInput.trim(),
      timestamp: new Date().toLocaleTimeString()
    };
    
    // Add user message immediately
    setChatMessages(prev => [...prev, userMessage]);
    const currentMessage = chatInput;
    setChatInput('');
    setIsLoading(true);
    
    try {
      const response = await apiRequest('POST', '/api/ai-assistant', { 
        message: currentMessage.trim(),
        context: "budget_planner_assistant"
      });

      if (response.ok) {
        const data = await response.json();
        console.log('API Response:', data); // Debug log
        
        // Handle different response formats
        const message = data.response || data.message || data.answer || 'No response received';
    
        const aiResponse = {
          id: chatMessages.length + 2,
          type: 'assistant',
          content: message,
          timestamp: new Date().toLocaleTimeString()
        };
        setChatMessages(prev => [...prev, aiResponse]);
      } else {
        console.error('API Error:', response.status, response.statusText);
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      const errorMessage = {
        id: chatMessages.length + 2,
        type: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later or contact support if the issue persists.",
        timestamp: new Date().toLocaleTimeString()
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCalculateBudget = () => {
    // Validate inputs
    if (!projectType.trim()) {
      toast({
        title: "Validation Error",
        description: "Please enter a project type.",
        variant: "destructive",
      });
      return;
    }
    
    if (!squareFootage.trim() || squareFootage === '') {
      toast({
        title: "Validation Error",
        description: "Please select a square footage option.",
        variant: "destructive",
      });
      return;
    }
    
    if (!materialQuality.trim()) {
      toast({
        title: "Validation Error",
        description: "Please select a material quality.",
        variant: "destructive",
      });
      return;
    }

    // If all validations pass, proceed with calculation
    toast({
      title: "Success",
      description: "Budget plan calculation initiated. This feature is coming soon!",
      variant: "default",
    });
  };

  return (
    <div className="w-full px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-[24px] mt-1 font-semibold text-[#2A2A2A] mb-2">
          Unified Budget Planner
        </h2>
        <p className="text-[16px] text-[#696969] max-w-full font-[400]">
          Get detailed cost estimates and monthly budget forecasts for your renovation project in one comprehensive tool.
        </p>
      </div>

      <div className="space-y-6">
        {/* Project Details Card */}
        <Card className="bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-[18px] leading-[26px] text-[#2A2A2A]">
              <img src={bulb} alt="Project Details" className="w-5 h-5" />
              Project Details
            </CardTitle>
            <CardDescription className="text-[#696969] text-[16px] font-[400]">
              Tell us about your project to get accurate budget planning.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[14px] text-[#2A2A2A] mb-2 block">Project Type</Label>
                <Input 
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-gray-100 border-[#E5E5E5] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] rounded-[10px] text-[#2A2A2A] placeholder:text-[#6B728059]"
                  placeholder=""
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>
              
              <div>
                <Label className="text-[14px] text-[#2A2A2A] mb-2 block">Square Footage</Label>
                <select 
                  value={squareFootage}
                  onChange={(e) => setSquareFootage(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-100 border border-[#E5E5E5] rounded-[10px] focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                  style={{ color: '#2A2A2A' }}
                >
                  <option value="">Select square footage</option>
                  <option>Basic</option>
                  <option>Standard</option>
                  <option>Premium</option>
                </select>
              </div>
            </div>
            
            <div>
              <Label className="text-[14px] text-[#2A2A2A] mb-2 block">Material Quality</Label>
              <select 
                value={materialQuality}
                onChange={(e) => setMaterialQuality(e.target.value)}
                className="w-full px-3 py-2 bg-gray-100 border border-[#E5E5E5] rounded-[10px] focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
                style={{ color: '#2A2A2A' }}
              >
                <option value="">Select material quality</option>
                <option>Basic</option>
                <option>Standard</option>
                <option>Premium</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Conversational Budget Assistant Card */}
        <Card className="bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-[18px] leading-[26px] text-[#2A2A2A]">
              <img src={chatround} alt="Conversational Budget Assistant" className="w-5 h-5" />
              Conversational Budget Assistant
            </CardTitle>
            <CardDescription className="text-[#696969] text-[16px] font-[400]">
              Describe your project in detail to get personalized budget insights and recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Chat Messages */}
            <div className="space-y-4 mx-6 mb-4 max-h-64 overflow-y-auto">
              {chatMessages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-lg ${
                    message.type === 'user' 
                      ? 'bg-[#1D3679] text-white w-[404px]' 
                      : 'bg-gray-100 text-gray-900 max-w-[80%]'
                  }`}>
                    <p className="text-[14px] font-[400]">{message.content}</p>
                    <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                  </div>
                </div>
              ))}
              
              {/* Loading indicator */}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-900 max-w-[80%] p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                      </div>
                      <span className="text-[14px]">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Chat Input */}
              <div className="bg-white border border-[#E2E8F0] rounded-[10px] p-6 mt-9">
                <div className="flex items-center gap-3">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                      placeholder="Ask about a project, client email, permit, cost, timeline or any construction question..."
                      className="w-full p-3 pl-12 pr-32 border border-[#D1D5DB] rounded-[10px] font-poppins text-[14px] leading-[20px] focus:outline-none focus:ring-0 focus:border-[#1D3679] bg-white text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <img src={pin} alt="Pin" className="w-[20px] h-[20px]" />
                    </button>
                  </div>
                  <div className="absolute right-[90px] top-1/2 transform -translate-y-1/2">
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <img src={mic} alt="Microphone" className="w-[20px] h-[20px]" />
                    </button>
                  </div>
                    <div className="absolute right-1 top-1/2 transform -translate-y-1/2">
                      <button
                        onClick={handleChatSubmit}
                        disabled={isLoading || !chatInput.trim()}
                        className="bg-[#1D3679] text-white px-4 py-2 rounded-[8px] font-poppins font-medium hover:bg-[#1D3679]/90 transition-colors h-[39.5px] w-[70.5px] flex items-center justify-center text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                      {isLoading ? '...' : 'Ask'}
                    </button>
                    </div>
                  </div>
                </div>
              </div>
          </CardContent>
        </Card>

        {/* Optional Upgrades Card */}
        <Card className="bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-[18px] leading-[26px] text-[#2A2A2A]">
                <img src={optionalupgrades} alt="Optional Upgrades" className="w-5 h-5" />
              Optional Upgrades
            </CardTitle>
            <CardDescription className="text-[#696969] text-[16px] font-[400]">
              Select additional features to include in your budget.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upgrades.map((upgrade) => (
                <div key={upgrade.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedUpgrades.includes(upgrade.id)}
                      onCheckedChange={() => handleUpgradeToggle(upgrade.id)}
                      className="data-[state=checked]:bg-[#1D3679] data-[state=checked]:border-[#1D3679] data-[state=checked]:text-white border-[#1D3679] rounded-[2px]"
                    />
                    <div>
                      <h4 className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">{upgrade.title}</h4>
                      <p className="text-[14px] text-[#696969] font-[400]">{upgrade.description}</p>
                    </div>
                  </div>
                  <span className="font-poppins font-semibold text-lg text-[#2A2A2A]">{upgrade.price}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Calculate Budget Plan Button */}
        <div className="flex justify-end">
          <Button 
            onClick={handleCalculateBudget}
            className="bg-[#1D3679] hover:bg-[#1D3679]/90 text-white px-8 py-3 font-poppins font-medium text-[16px] h-[54px]"
          >
            Calculate Budget Plan
          </Button>
        </div>
      </div>

      {/* Demo Feedback */}
      {isDemoMode && (
        <DemoFeedback
          toolName="Budget Planner"
          className="mt-6"
        />
      )}

      
    </div>
  );
};

export default BudgetPlanner;
