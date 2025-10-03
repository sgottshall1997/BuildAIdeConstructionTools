"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  FileText,
  MapPin,
  CheckCircle,
  AlertTriangle,
  Search,
  Home,
  Wrench,
  Zap,
  Droplets,
  Hammer,
  Sun,
  Shield,
  Building,
  Phone,
  Globe,
  Clock,
  DollarSign,
} from "lucide-react";
import { kitch } from "../../../../assets/svg";
import { useFieldValidation } from "@/components/ui/form-validation";
import DemoFeedback from "@/components/demo-feedback";
import { useDemoMode } from "@/hooks/useDemoMode";
import { apiRequest } from "@/lib/queryClient";

const PermitResearchTool = () => {
  const [selectedProjectType, setSelectedProjectType] = useState<string>("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [aiApplicationHelp, setAiApplicationHelp] = useState("");
  const [aiSkipHelp, setAiSkipHelp] = useState("");
  const [isLoadingApplicationHelp, setIsLoadingApplicationHelp] = useState(false);
  const [isLoadingSkipHelp, setIsLoadingSkipHelp] = useState(false);
  const { toast } = useToast();
  const { isDemoMode } = useDemoMode();

  // Demo values
  const demoValues = isDemoMode
    ? {
        zipCode: "12345",
        customProject: "",
      }
    : {
        zipCode: "",
        customProject: "",
      };

  const {
    values: formData,
    updateField,
    reset,
  } = useFieldValidation(demoValues);

  const projectTypes = [
    {
      id: "kitchen-remodel",
      title: "Kitchen Remodel",
      description: "Cabinets, countertops, appliances",
      permits: ["Electrical", "Plumbing", "Building (if structural)"],
    },
    {
      id: "bathroom-remodel",
      title: "Bathroom Remodel",
      description: "Fixtures, tiles, ventilation",
      permits: ["Plumbing", "Electrical", "Building"],
    },
    {
      id: "electrical-work",
      title: "Electrical Work",
      description: "Wiring, outlets, panels",
      permits: ["Electrical"],
    },
    {
      id: "plumbing-work",
      title: "Plumbing Work",
      description: "Pipes, fixtures, water heater",
      permits: ["Plumbing"],
    },
    {
      id: "structural-changes",
      title: "Structural Changes",
      description: "Load-bearing walls, foundations",
      permits: ["Building", "Structural Engineering"],
    },
    {
      id: "solar-installation",
      title: "Solar Installation",
      description: "Panels, inverters, electrical",
      permits: ["Electrical", "Building", "Solar"],
    },
  ];

  const handleProjectSelect = (projectId: string) => {
    setSelectedProjectType(projectId);
  };

  // Generate city-specific permit data
  const getCitySpecificData = (city: string, projectType: string) => {
    const cityData: Record<string, any> = {
      chicago: {
        name: "Chicago Department of Buildings",
        phone: "(312) 744-3653",
        website: "https://www.chicago.gov/city/en/depts/bldgs.html",
        address: "121 N LaSalle St, Chicago, IL 60602",
        specifics: "Chicago requires additional fire safety permits for certain renovations"
      },
      newyork: {
        name: "NYC Department of Buildings",
        phone: "(311) NYC-DOB",
        website: "https://www1.nyc.gov/site/buildings/index.page",
        address: "280 Broadway, New York, NY 10007",
        specifics: "NYC has strict co-op/condo board approval requirements"
      },
      losangeles: {
        name: "LA Department of Building and Safety",
        phone: "(213) 482-0000",
        website: "https://www.ladbs.org",
        address: "201 N Figueroa St, Los Angeles, CA 90012",
        specifics: "LA requires seismic safety compliance for structural work"
      },
      denver: {
        name: "Denver Community Planning & Development",
        phone: "(720) 865-2915",
        website: "https://www.denvergov.org/Government/Departments/Community-Planning-and-Development",
        address: "201 W Colfax Ave, Denver, CO 80202",
        specifics: "Denver focuses on energy efficiency compliance"
      },
      atlanta: {
        name: "Atlanta Department of City Planning",
        phone: "(404) 330-6145",
        website: "https://www.atlantaga.gov/government/departments/city-planning",
        address: "55 Trinity Ave SW, Atlanta, GA 30303",
        specifics: "Atlanta requires historic district approvals in certain areas"
      },
      seattle: {
        name: "Seattle Department of Construction & Inspections",
        phone: "(206) 684-8600",
        website: "https://www.seattle.gov/sdci",
        address: "700 5th Ave, Seattle, WA 98104",
        specifics: "Seattle has strict environmental and green building standards"
      }
    };
    return cityData[city] || cityData.denver;
  };

  // AI application help function
  const handleAiApplicationHelp = async () => {
    if (!results) return;

    setIsLoadingApplicationHelp(true);
    const cityName = results.location.city;
    const projectTypeName = projectTypes.find(p => p.id === selectedProjectType)?.title || selectedProjectType;

    console.log('🚀 Application Help Request:', {
      city: cityName,
      projectType: projectTypeName,
      permits: results.permits,
      department: results.department
    });

    try {
      const response = await apiRequest('POST', '/api/permit-application-guidance', {
        city: cityName,
        projectType: projectTypeName,
        permits: results.permits,
        department: results.department
      });

      console.log('🚀 Application Help Response Status:', response.status);
      console.log('🚀 Application Help Response OK:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('🚀 Application Help Error Response:', errorText);
        throw new Error(`Server responded with ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log('🚀 Application Help Data:', data);
      
      setAiApplicationHelp(data.guidance);

      toast({
        title: "🧠 Application Guidance Ready!",
        description: "Step-by-step instructions generated below"
      });
    } catch (error: any) {
      console.error('🚀 Application Help Error:', error);
      
      // Fallback mock response if API is not available
      const mockGuidance = `📋 HOW TO APPLY FOR PERMITS IN ${cityName.toUpperCase()}

🏢 STEP 1: CONTACT THE DEPARTMENT
• Call ${results.department.name} at ${results.department.phone}
• Visit their website: ${results.department.website}
• Office location: ${results.department.address}

📄 STEP 2: GATHER REQUIRED DOCUMENTS
• Detailed project plans and drawings
• Property survey or site plan
• Proof of property ownership
• Contractor license information (if applicable)
• Previous permit history (if any)

💰 STEP 3: UNDERSTAND COSTS
• Building Permit: $150-$500
• Electrical Permit: $75-$200  
• Plumbing Permit: $100-$250
• Total estimated cost: ${results.totalEstimatedCost}

⏰ STEP 4: TIMELINE EXPECTATIONS
• Application review: 1-2 weeks
• Plan review: 2-4 weeks
• Permit issuance: 1-2 weeks
• Total timeline: ${results.totalTimeline}

🔍 STEP 5: INSPECTION SCHEDULE
• Foundation inspection (if applicable)
• Rough-in inspections (electrical, plumbing)
• Final inspection before completion
• Schedule inspections 1-2 weeks in advance

💡 PRO TIPS:
• Submit complete applications to avoid delays
• Consider hiring a permit expediter for complex projects
• Keep all receipts and documentation
• ${results.department.specifics}

📞 NEED HELP?
Contact ${results.department.name} directly for project-specific guidance.`;

      setAiApplicationHelp(mockGuidance);
      
      toast({
        title: "📋 Mock Guidance Provided",
        description: "Using fallback data - API may be unavailable",
        variant: "destructive"
      });
    } finally {
      setIsLoadingApplicationHelp(false);
    }
  };

  const handleAiSkipHelp = async () => {
    if (!results) return;

    setIsLoadingSkipHelp(true);
    const cityName = results.location.city;
    const projectTypeName = projectTypes.find(p => p.id === selectedProjectType)?.title || selectedProjectType;

    console.log('🚀 Skip Help Request:', {
      city: cityName,
      projectType: projectTypeName,
      permits: results.permits
    });

    try {
      const response = await apiRequest('POST', '/api/permit-skip-consequences', {
        city: cityName,
        projectType: projectTypeName,
        permits: results.permits
      });

      console.log('🚀 Skip Help Response Status:', response.status);
      console.log('🚀 Skip Help Response OK:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('🚀 Skip Help Error Response:', errorText);
        throw new Error(`Server responded with ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log('🚀 Skip Help Data:', data);
      
      setAiSkipHelp(data.consequences);

      toast({
        title: "⚠️ Permit Skip Analysis Ready!",
        description: "Important consequences information below"
      });
    } catch (error: any) {
      console.error('🚀 Skip Help Error:', error);
      
      // Fallback mock response if API is not available
      const mockConsequences = `⚠️ CONSEQUENCES OF SKIPPING PERMITS FOR ${cityName.toUpperCase()}

🚨 LEGAL CONSEQUENCES:
• Fines ranging from $500-$5,000+ depending on project scope
• Stop work orders that halt all construction
• Required to obtain permits retroactively (often more expensive)
• Potential legal action from local authorities

🏠 SAFETY RISKS:
• Work may not meet building codes and safety standards
• Increased risk of fire, electrical, or structural hazards
• Potential injury to workers or future occupants
• No official inspection to catch dangerous mistakes

💰 INSURANCE IMPLICATIONS:
• Insurance may deny claims for unpermitted work
• Policy could be cancelled for code violations
• Reduced coverage for future incidents
• Higher premiums or difficulty obtaining insurance

🏡 PROPERTY VALUE IMPACTS:
• Unpermitted work reduces property value by 10-20%
• Difficult to sell without proper permits
• Buyers may require permits to be obtained before purchase
• Appraisers will note unpermitted improvements

📋 RECOMMENDATION:
Always obtain required permits before starting work. The small upfront cost and time investment protects you legally, financially, and ensures your project meets safety standards.

Contact ${results.department.name} at ${results.department.phone} for specific requirements.`;

      setAiSkipHelp(mockConsequences);
      
      toast({
        title: "⚠️ Mock Analysis Provided",
        description: "Using fallback data - API may be unavailable",
        variant: "destructive"
      });
    } finally {
      setIsLoadingSkipHelp(false);
    }
  };

  const handleSearch = () => {
    if (!formData.zipCode) {
      toast({
        title: "ZIP Code Required",
        description: "Please enter a ZIP code to search for permits.",
        variant: "destructive",
      });
      return;
    }

    if (!selectedProjectType && !formData.customProject) {
      toast({
        title: "Project Type Required",
        description: "Please select a project type or enter a custom project.",
        variant: "destructive",
      });
      return;
    }

    setIsSearching(true);

    // Generate ZIP code-based results
    setTimeout(() => {
      // Use actual ZIP code to determine city/state (simplified for demo)
      const zipToCity: { [key: string]: { city: string, state: string } } = {
        "85251": { city: "Scottsdale", state: "AZ" },
        "20895": { city: "Kensington", state: "MD" },
        "10001": { city: "New York", state: "NY" },
        "90210": { city: "Beverly Hills", state: "CA" },
        "60601": { city: "Chicago", state: "IL" },
        "33101": { city: "Miami", state: "FL" },
        "80202": { city: "Denver", state: "CO" },
        "30303": { city: "Atlanta", state: "GA" },
        "98104": { city: "Seattle", state: "WA" }
      };

      const location = zipToCity[formData.zipCode] || { city: "Your City", state: "Your State" };
      const cityInfo = getCitySpecificData("denver", selectedProjectType); // Using general permit info

      const mockResults = {
        location: {
          city: location.city,
          state: location.state,
          zipCode: formData.zipCode
        },
        department: cityInfo,
        permits: [
          {
            type: "🏗️ Building Permit",
            required: true,
            cost: "$150 - $500",
            timeline: "2-4 weeks",
            description: "Required for structural changes, additions, or major renovations"
          },
          {
            type: "🔌 Electrical Permit",
            required: true,
            cost: "$75 - $200",
            timeline: "1-2 weeks",
            description: "Required for new circuits, panel upgrades, or major electrical work"
          },
          {
            type: "🚿 Plumbing Permit",
            required: selectedProjectType === "bathroom-remodel" || selectedProjectType === "kitchen-remodel",
            cost: "$100 - $250",
            timeline: "1-2 weeks",
            description: "Required for new plumbing lines, fixture relocations"
          }
        ],
        tips: [
          `For ZIP code ${formData.zipCode}, schedule inspections 1-2 weeks in advance`,
          "Have detailed plans ready before applying",
          "Consider hiring a licensed contractor to handle permits",
          "Budget extra time for the approval process",
          cityInfo.specifics
        ],
        totalEstimatedCost: "$325 - $950",
        totalTimeline: "3-6 weeks"
      };

      setResults(mockResults);
      setIsSearching(false);
      
      toast({
        title: "Search Complete!",
        description: "Permit requirements have been found for your location.",
      });
    }, 1500);
  };

  return (
    <div className="w-full px-2 sm:px-4 py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-[24px] mt-1 font-semibold text-[#2A2A2A] mb-2">
          Permit Research Center
        </h2>
        <p className="text-sm sm:text-[16px] text-[#696969] max-w-full font-[400] leading-[18px] sm:leading-[20px]">
          Find exactly what permits you need for your renovation project with detailed requirements and local guidance.
        </p>
      </div>

      <div className="space-y-6">
        {/* Research Your Project Permits */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#1D3679' }} />
              Research Your Project Permits
            </CardTitle>
            <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
              Enter your location and project type to get specific permit requirements
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            {/* ZIP Code Input */}
            <div>
              <Label className="text-sm sm:text-[14px] text-[#2A2A2A] mb-2 block">ZIP Code</Label>
              <Input
                type="text"
                placeholder="e.g, 12345"
                value={formData.zipCode}
                onChange={(e) => updateField("zipCode", e.target.value)}
                className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>

            {/* Project Type Selection */}
            <div>
              <Label className="mb-3 sm:mb-4 block font-poppins font-semibold text-base sm:text-[18px] leading-[100%] tracking-[0%] text-[#2A2A2A]">
                Project Type
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {projectTypes.map((project) => {
                  return (
                    <Card
                      key={project.id}
                      className={`cursor-pointer rounded-[8px] sm:rounded-[10px] ${
                        selectedProjectType === project.id
                          ? "border-[#1D3679] bg-[#F8F9FF]"
                          : "border-[#E5E5E5]"
                      }`}
                      onClick={() => handleProjectSelect(project.id)}
                    >
                      <CardContent className="p-3 sm:p-4">
                        <div className="flex items-start gap-2 sm:gap-3">
                          <div className={`p-1.5 sm:p-2 rounded-lg ${
                            selectedProjectType === project.id ? "bg-[#1D3679]" : "bg-white"
                          }`}>
                            <img 
                              src={kitch} 
                              alt={project.title}
                              className={`w-4 h-4 sm:w-5 sm:h-5 ${
                                selectedProjectType === project.id ? "filter brightness-0 invert" : ""
                              }`} 
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-poppins font-semibold text-base sm:text-[20px] text-[#2A2A2A] mb-1">
                              {project.title}
                            </h3>
                            <p className="text-xs sm:text-[14px] text-[#696969] mb-2 sm:mb-3">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-1 sm:gap-2">
                              {project.permits.map((permit, index) => (
                                <span
                                  key={index}
                                  className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-[12px] font-medium ${
                                    permit === "Electrical"
                                      ? "bg-green-100 text-green-700"
                                      : permit === "Plumbing"
                                      ? "bg-blue-100 text-blue-700"
                                      : "bg-gray-100 text-gray-700"
                                  }`}
                                >
                                  {permit}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* Custom Project Type */}
            <div>
              <Label className="mb-2 sm:mb-3 block font-poppins font-semibold text-base sm:text-[18px] leading-[100%] tracking-[0%] text-[#2A2A2A]">
                Or Enter Custom Project Type
              </Label>
              <Input
                type="text"
                placeholder="e.g, Historic Home Restoration, Solar Panel install..."
                value={formData.customProject}
                onChange={(e) => updateField("customProject", e.target.value)}
                className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
              <p className="text-[10px] sm:text-[12px] text-[#696969] mt-2 sm:mt-3">
                Use this for specialized projects not listed above
              </p>
            </div>

            {/* Search Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleSearch}
                disabled={isSearching}
                className="w-full sm:w-[256px] h-[48px] sm:h-[54px] bg-[#1D3679] text-white rounded-[12px] sm:rounded-[14px] opacity-100 hover:bg-[#1D3679] active:bg-[#1D3679] focus:bg-[#1D3679] text-sm sm:text-base"
              >
                {isSearching ? "Searching..." : "Find Required Permits"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Why Permits Matter */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
              Why Permits Matter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
              {/* Benefits of Getting Permits */}
              <div>
                <h3 className="mb-3 sm:mb-4 font-poppins font-normal text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] tracking-[0%] align-middle bg-white text-[#2A2A2A] rounded-[4px] inline-block">
                  Benefits of Getting Permits
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    "Ensures work meets safety codes",
                    "Protects your home's value",
                    "Required for insurance claims",
                    "Needed when selling your home"
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-[14px] text-[#696969]">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Risks of Skipping Permits */}
              <div>
                <h3 className="mb-3 sm:mb-4 font-poppins font-normal text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] tracking-[0%] align-middle bg-white text-[#2A2A2A] rounded-[4px] inline-block">
                  Risks of Skipping Permits
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {[
                    "Safety hazards from improper work",
                    "Fines and forced renovations",
                    "Problems selling your home",
                    "Insurance may not cover damages"
                  ].map((risk, index) => (
                    <li key={index} className="flex items-start gap-2 sm:gap-3">
                      <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mt-0.5 flex-shrink-0" />
                      <span className="text-xs sm:text-[14px] text-[#696969]">{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        {results && (
          <div className="space-y-4 sm:space-y-6">
            {/* Location & Department Info */}
            <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                  <Building className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#1D3679' }} />
                  Permitting Authority for {results.location.city}, {results.location.state}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-[#2A2A2A] mb-2 sm:mb-3">Department Contact</h4>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <Building className="w-3 h-3 sm:w-4 sm:h-4 text-[#1D3679]" />
                        <span className="font-medium">{results.department.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-[#1D3679]" />
                        <span>{results.department.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="w-3 h-3 sm:w-4 sm:h-4 text-[#1D3679]" />
                        <a href={results.department.website} target="_blank" rel="noopener noreferrer"
                          className="text-[#1D3679] hover:underline">
                          Visit Department Website
                        </a>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-[#1D3679] mt-0.5" />
                        <span>{results.department.address}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-[#2A2A2A] mb-2 sm:mb-3">Quick Summary</h4>
                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-[#1D3679]" />
                        <span>Total Estimated Cost: <strong>{results.totalEstimatedCost}</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-[#1D3679]" />
                        <span>Total Timeline: <strong>{results.totalTimeline}</strong></span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Required Permits */}
            <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#1D3679' }} />
                  Required Permits for Your Project
                </CardTitle>
                <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
                  Here are the permits you'll likely need based on your project type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 sm:gap-4">
                  {results.permits.map((permit: any, index: number) => (
                    <div key={index} className={`p-3 sm:p-4 rounded-lg border-2 ${permit.required
                      ? 'border-red-200 bg-red-50'
                      : 'border-yellow-200 bg-yellow-50'
                      }`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {permit.required ? (
                            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
                          ) : (
                            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
                          )}
                          <h4 className="font-semibold text-sm sm:text-base text-[#2A2A2A]">{permit.type}</h4>
                        </div>
                        <Badge className={`text-[10px] sm:text-xs ${permit.required ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {permit.required ? 'Required' : 'Conditional'}
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm text-[#696969] mb-2 sm:mb-3">{permit.description}</p>
                      <div className="grid md:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-[#696969]" />
                          <span><strong>Cost:</strong> {permit.cost}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-[#696969]" />
                          <span><strong>Timeline:</strong> {permit.timeline}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Follow-up AI Prompts */}
                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#E5E5E5]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                    <Button
                      onClick={handleAiApplicationHelp}
                      disabled={isLoadingApplicationHelp}
                      className="bg-[#1D3679] hover:bg-[#1D3679] text-white flex items-center justify-center gap-2 rounded-[8px] sm:rounded-[10px] h-[40px] sm:h-[44px] text-sm sm:text-base"
                    >
                      🧠 {isLoadingApplicationHelp ? 'Analyzing...' : 'How do I apply?'}
                    </Button>
                    <Button
                      onClick={handleAiSkipHelp}
                      disabled={isLoadingSkipHelp}
                      variant="outline"
                      className="border-[#E5E5E5] text-[#2A2A2A] hover:bg-gray-50 flex items-center justify-center gap-2 rounded-[8px] sm:rounded-[10px] h-[40px] sm:h-[44px] text-sm sm:text-base"
                    >
                      ⚠️ {isLoadingSkipHelp ? 'Analyzing...' : 'What if I skip this permit?'}
                    </Button>
                  </div>
                  <p className="text-[10px] sm:text-xs text-[#696969] mt-2 italic text-center">
                    🛈 AI guidance - actual requirements vary by location. Consult local authorities for definitive information.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* AI Application Guidance */}
            {aiApplicationHelp && (
              <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                    🧠 AI Application Guidance for {results.location.city}
                  </CardTitle>
                  <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
                    Step-by-step instructions for applying for your permits
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-wrap text-xs sm:text-sm text-[#2A2A2A] bg-gray-50 p-3 sm:p-4 rounded-lg border border-[#E5E5E5]">
                      {aiApplicationHelp}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* AI Skip Consequences Analysis */}
            {aiSkipHelp && (
              <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                    ⚠️ Permit Skip Analysis for {results.location.city}
                  </CardTitle>
                  <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
                    Important consequences of skipping required permits
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <div className="whitespace-pre-wrap text-xs sm:text-sm text-[#2A2A2A] bg-gray-50 p-3 sm:p-4 rounded-lg border border-[#E5E5E5]">
                      {aiSkipHelp}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Pro Tips */}
            <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#1D3679' }} />
                  Pro Tips for Permit Success
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {results.tips.map((tip: string, index: number) => (
                    <div key={index} className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg border border-[#E5E5E5]">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#1D3679] rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                      <span className="text-xs sm:text-sm text-[#2A2A2A]">{tip}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Demo Feedback */}
      {isDemoMode && (
        <DemoFeedback toolName="Permit Research Tool" className="mt-6" />
      )}
    </div>
  );
};

export default PermitResearchTool;
