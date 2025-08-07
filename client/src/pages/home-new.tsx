import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Home, Leaf, Lightbulb } from "lucide-react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [currentUsage, setCurrentUsage] = useState(109);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentUsage(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      <Header />
      
      <div className="px-4 py-4 space-y-4 pb-20">
        {/* Greeting */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-medium text-gray-800">Hello, Inayat</h1>
            <p className="text-sm text-gray-500">Today is Tuesday, 22 July</p>
          </div>
          <div className="flex items-center gap-1 bg-teal-600 text-white px-3 py-1.5 rounded-full text-xs font-medium">
            <span>kWh</span>
            <span>EUR</span>
          </div>
        </div>

        {/* Current Billing Cycle */}
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 text-teal-600">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4l1.41 1.41L11 7.83V20h-2V7.83L6.59 5.41L12 4z"/>
                  <path d="M19 12l-1.41-1.41L15.17 13H4v2h11.17l-2.41 2.41L19 12z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-700">Current Billing Cycle</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>01 Jul - 31 Aug 2025</span>
                <span>45 Days Remaining</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-teal-600 text-white px-3 py-2 rounded-lg text-center">
                  <div className="text-lg font-bold">109 kWh</div>
                  <div className="text-xs opacity-90">Current</div>
                </div>
                <div className="flex-1">
                  <div className="w-full bg-gray-300 rounded-full h-3">
                    <div className="bg-teal-600 h-3 rounded-full" style={{ width: "28%" }}></div>
                  </div>
                </div>
                <div className="bg-gray-500 text-white px-3 py-2 rounded-lg text-center">
                  <div className="text-lg font-bold">383 kWh</div>
                  <div className="text-xs opacity-90">Target</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Home Performance */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Home className="h-5 w-5 text-gray-600" />
                <h3 className="font-semibold text-gray-700">Home Performance</h3>
              </div>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                + 15%
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-gray-800">64%</div>
                <div className="text-sm text-gray-600 flex-1">
                  Better than of homes of similar area.
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-12 h-16 bg-gray-500 rounded mx-auto mb-2"></div>
                  <div className="text-sm font-medium text-gray-800">€71.00</div>
                  <div className="text-xs text-gray-500">Average</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-20 bg-orange-500 rounded mx-auto mb-2 relative">
                    <Home className="h-4 w-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div className="text-sm font-medium text-gray-800">€57.00</div>
                  <div className="text-xs text-gray-500">Yours</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-16 bg-gray-500 rounded mx-auto mb-2"></div>
                  <div className="text-sm font-medium text-gray-800">€47.00</div>
                  <div className="text-xs text-gray-500">Most Efficient</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CO2 Emissions & Savings */}
        <Card className="bg-teal-600 text-white shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Leaf className="h-5 w-5" />
              CO₂ Emissions & Savings
            </h3>
            <div className="flex justify-between">
              <div className="text-center">
                <p className="text-2xl font-bold">42.7 kg</p>
                <p className="text-sm opacity-90">CO₂ Emitted</p>
              </div>
              <div className="w-px bg-white opacity-30"></div>
              <div className="text-center">
                <p className="text-2xl font-bold">12.1 kg</p>
                <p className="text-sm opacity-90">CO₂ Avoided</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Energy Usage by Category */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">⚡</span>
              <h3 className="font-semibold text-gray-700">Energy Usage by Category</h3>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              {/* Donut Chart */}
              <div className="relative w-20 h-20">
                <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Orange - Kitchen */}
                  <circle cx="50" cy="50" r="35" stroke="#FF6B35" strokeWidth="10" fill="none" 
                    strokeDasharray="55 245" strokeDashoffset="0" />
                  {/* Blue - Heating */}
                  <circle cx="50" cy="50" r="35" stroke="#4A90E2" strokeWidth="10" fill="none" 
                    strokeDasharray="45 255" strokeDashoffset="-55" />
                  {/* Green - Lighting */}
                  <circle cx="50" cy="50" r="35" stroke="#7ED321" strokeWidth="10" fill="none" 
                    strokeDasharray="30 270" strokeDashoffset="-100" />
                  {/* Gray - Other */}
                  <circle cx="50" cy="50" r="35" stroke="#9B9B9B" strokeWidth="10" fill="none" 
                    strokeDasharray="20 280" strokeDashoffset="-130" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm font-bold">109kWh</div>
                  </div>
                </div>
              </div>
              
              {/* Legend */}
              <div className="space-y-1 flex-1 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>Kitchen 46.8 kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Heating 31.2 kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Lighting 20.5 kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span>Other 10.8 kWh</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Smart Suggestions */}
        <Card className="bg-teal-100 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="h-5 w-5 text-gray-600" />
              <h3 className="font-semibold text-gray-700">Smart Suggestions</h3>
            </div>
            <p className="text-sm text-gray-700 mb-3">
              Tip: "Try reducing dryer use during peak hours."
            </p>
            <Link href="/tips">
              <Button variant="ghost" className="text-gray-700 hover:text-gray-800 p-0 h-auto text-sm underline">
                See All Tips
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
}