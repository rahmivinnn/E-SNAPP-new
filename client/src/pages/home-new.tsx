import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Home, Leaf, Lightbulb, Zap, MoreHorizontal } from "lucide-react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useDeviceControl } from "@/hooks/useDeviceControl";

interface HomeData {
  user: {
    name: string;
    email: string;
    greeting: string;
    date: string;
  };
  billingCycle: {
    current: number;
    target: number;
    period: string;
    daysRemaining: number;
  };
  homePerformance: {
    percentage: number;
    comparison: { average: number; yours: number; efficient: number };
  };
  co2Data: { emitted: number; avoided: number };
  categoryUsage: {
    kitchen: number;
    heating: number;
    lighting: number;
    other: number;
    total: number;
  };
  devicePerformance: {
    livingRoom: number;
    kitchen: number;
    bedroom: number;
    bathroom: number;
  };
}

export default function HomePage() {
  const [currentUsage, setCurrentUsage] = useState(109);
  const { toggleDevice } = useDeviceControl();
  
  // Fetch home data dari API
  const { data: homeData, isLoading } = useQuery<HomeData>({
    queryKey: ['/api/home'],
    refetchInterval: 5000 // Update setiap 5 detik
  });

  useEffect(() => {
    // WebSocket untuk real-time updates
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/energy-ws`;
    
    try {
      const socket = new WebSocket(wsUrl);
      
      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.type === 'realtime-update') {
          setCurrentUsage(Math.floor(message.data.billingCycle.current));
        }
      };
      
      socket.onerror = () => {
        console.log('WebSocket connection failed, using fallback');
      };
      
      return () => socket.close();
    } catch (error) {
      console.log('WebSocket connection not available');
    }
  }, []);

  if (isLoading) {
    return (
      <div className="w-full bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      <Header />
      
      <div className="px-4 py-4 space-y-4 pb-20">
        {/* Greeting */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-medium text-gray-800">
              {homeData?.user.greeting || "Hello, Inayat"}
            </h1>
            <p className="text-sm text-gray-500">
              {homeData?.user.date || "Today is Tuesday, 22 July"}
            </p>
          </div>
          <div className="flex items-center gap-1 bg-teal-600 text-white px-3 py-1.5 rounded-full text-xs font-medium">
            <span>kWh</span>
            <span>EUR</span>
          </div>
        </div>

        {/* Current Billing Cycle */}
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 shadow-sm animate-bounce-in animate-stagger-1 hover-lift micro-glow">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 text-teal-600 animate-spin-slow">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 4l1.41 1.41L11 7.83V20h-2V7.83L6.59 5.41L12 4z"/>
                  <path d="M19 12l-1.41-1.41L15.17 13H4v2h11.17l-2.41 2.41L19 12z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-gray-700 animate-slide-right animate-stagger-1">Current Billing Cycle</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>{homeData?.billingCycle.period || "01 Jul - 31 Aug 2025"}</span>
                <span>{homeData?.billingCycle.daysRemaining || 45} Days Remaining</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-teal-600 text-white px-3 py-2 rounded-lg text-center">
                  <div className="text-lg font-bold animate-number-count">
                    {Math.floor(homeData?.billingCycle.current || currentUsage)} kWh
                  </div>
                  <div className="text-xs opacity-90 animate-fade-in animate-stagger-1">Current</div>
                </div>
                <div className="flex-1">
                  <div className="w-full bg-gray-300 rounded-full h-3">
                    <div 
                      className="bg-teal-600 h-3 rounded-full transition-all duration-300" 
                      style={{ 
                        width: `${((homeData?.billingCycle.current || currentUsage) / (homeData?.billingCycle.target || 383)) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
                <div className="bg-gray-500 text-white px-3 py-2 rounded-lg text-center">
                  <div className="text-lg font-bold">{homeData?.billingCycle.target || 383} kWh</div>
                  <div className="text-xs opacity-90">Target</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Home Performance */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 shadow-sm animate-rotate-in animate-stagger-2 hover-lift micro-bounce">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Home className="h-5 w-5 text-gray-600 animate-heartbeat" />
                <h3 className="font-semibold text-gray-700 animate-jello">Home Performance</h3>
              </div>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium animate-flash">
                + 15%
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-gray-800">
                  {homeData?.homePerformance.percentage || 64}%
                </div>
                <div className="text-sm text-gray-600 flex-1">
                  Better than of homes of similar area.
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="w-12 h-16 bg-gray-500 rounded mx-auto mb-2"></div>
                  <div className="text-sm font-medium text-gray-800">
                    €{homeData?.homePerformance.comparison.average || 71}.00
                  </div>
                  <div className="text-xs text-gray-500">Average</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-20 bg-orange-500 rounded mx-auto mb-2 relative">
                    <Home className="h-4 w-4 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                  </div>
                  <div className="text-sm font-medium text-gray-800">
                    €{homeData?.homePerformance.comparison.yours || 57}.00
                  </div>
                  <div className="text-xs text-gray-500">Yours</div>
                </div>
                <div className="text-center">
                  <div className="w-12 h-16 bg-gray-500 rounded mx-auto mb-2"></div>
                  <div className="text-sm font-medium text-gray-800">
                    €{homeData?.homePerformance.comparison.efficient || 47}.00
                  </div>
                  <div className="text-xs text-gray-500">Most Efficient</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CO2 Emissions & Savings */}
        <Card className="bg-teal-600 text-white shadow-sm animate-zoom-in animate-stagger-3 hover-lift micro-scale">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Leaf className="h-5 w-5 animate-swing" />
              <span className="animate-slide-right">CO₂ Emissions & Savings</span>
            </h3>
            <div className="flex justify-between">
              <div className="text-center animate-wobble floating-element">
                <p className="text-2xl font-bold animate-tada">
                  {homeData?.co2Data.emitted || 42.7} kg
                </p>
                <p className="text-sm opacity-90 animate-slide-up animate-stagger-1">CO₂ Emitted</p>
              </div>
              <div className="w-px bg-white opacity-30 animate-rubber-band"></div>
              <div className="text-center animate-wobble floating-element">
                <p className="text-2xl font-bold animate-tada animate-stagger-1">
                  {homeData?.co2Data.avoided || 12.1} kg
                </p>
                <p className="text-sm opacity-90 animate-slide-up animate-stagger-2">CO₂ Avoided</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Energy Usage by Category */}
        <Card className="bg-white shadow-sm animate-card-slide animate-stagger-4 hover-lift">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">⚡</span>
              <h3 className="font-semibold text-gray-700">Energy Usage by Category</h3>
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              {/* Donut Chart */}
              <div className="relative w-20 h-20 animate-chart-grow">
                <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                  {/* Orange - Kitchen */}
                  <circle cx="50" cy="50" r="35" stroke="#FF6B35" strokeWidth="10" fill="none" 
                    strokeDasharray="55 245" strokeDashoffset="0" className="animate-progress-fill" />
                  {/* Blue - Heating */}
                  <circle cx="50" cy="50" r="35" stroke="#4A90E2" strokeWidth="10" fill="none" 
                    strokeDasharray="45 255" strokeDashoffset="-55" className="animate-progress-fill animate-stagger-1" />
                  {/* Green - Lighting */}
                  <circle cx="50" cy="50" r="35" stroke="#7ED321" strokeWidth="10" fill="none" 
                    strokeDasharray="30 270" strokeDashoffset="-100" className="animate-progress-fill animate-stagger-2" />
                  {/* Gray - Other */}
                  <circle cx="50" cy="50" r="35" stroke="#9B9B9B" strokeWidth="10" fill="none" 
                    strokeDasharray="20 280" strokeDashoffset="-130" className="animate-progress-fill animate-stagger-3" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-sm font-bold animate-number-count">
                      {homeData?.categoryUsage.total || 109}kWh
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Legend */}
              <div className="space-y-1 flex-1 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <span>Kitchen {homeData?.categoryUsage.kitchen || 46.8} kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Heating {homeData?.categoryUsage.heating || 31.2} kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Lighting {homeData?.categoryUsage.lighting || 20.5} kWh</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span>Other {homeData?.categoryUsage.other || 10.8} kWh</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Device Performance Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6 animate-slide-down animate-stagger-5">
          <Card 
            className="bg-gradient-to-br from-green-500 to-green-600 text-white cursor-pointer hover:from-green-600 hover:to-green-700 transition-all duration-200 transform hover:scale-105 active:scale-95 animate-flip animate-stagger-1 hover-lift micro-glow"
            onClick={() => toggleDevice.mutate("livingRoom")}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold animate-jello">Living Room</h3>
                <MoreHorizontal className="h-4 w-4 hover:scale-110 transition-transform animate-wiggle" />
              </div>
              <div className="flex items-center gap-2">
                <Zap className={`h-4 w-4 ${(homeData?.devicePerformance?.livingRoom || 0) > 0 ? 'animate-pulse text-yellow-300' : ''} animate-heartbeat`} />
                <span className="text-lg font-bold animate-tada">{homeData?.devicePerformance?.livingRoom?.toFixed(1) || '2.1'}kW</span>
              </div>
              <p className="text-xs opacity-90 mt-1 animate-slide-up animate-stagger-2">
                {(homeData?.devicePerformance?.livingRoom || 0) > 1.5 ? 'High' : (homeData?.devicePerformance?.livingRoom || 0) > 0 ? 'Normal' : 'Off'}
              </p>
            </CardContent>
          </Card>

          <Card 
            className="bg-gradient-to-br from-blue-500 to-blue-600 text-white cursor-pointer hover:from-blue-600 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 active:scale-95 animate-flip animate-stagger-2 hover-lift micro-glow"
            onClick={() => toggleDevice.mutate("kitchen")}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold animate-jello animate-stagger-1">Kitchen</h3>
                <MoreHorizontal className="h-4 w-4 hover:scale-110 transition-transform animate-wiggle animate-stagger-1" />
              </div>
              <div className="flex items-center gap-2">
                <Zap className={`h-4 w-4 ${(homeData?.devicePerformance?.kitchen || 0) > 0 ? 'animate-pulse text-yellow-300' : ''} animate-heartbeat animate-stagger-1`} />
                <span className="text-lg font-bold animate-tada animate-stagger-1">{homeData?.devicePerformance?.kitchen?.toFixed(1) || '1.8'}kW</span>
              </div>
              <p className="text-xs opacity-90 mt-1 animate-slide-up animate-stagger-3">
                {(homeData?.devicePerformance?.kitchen || 0) > 1.5 ? 'High' : (homeData?.devicePerformance?.kitchen || 0) > 0 ? 'Normal' : 'Off'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Smart Suggestions */}
        <Card 
          className="bg-teal-100 shadow-sm cursor-pointer hover:bg-teal-200 transition-all duration-200 transform hover:scale-105 active:scale-95 animate-rotate-in animate-stagger-6 hover-lift micro-scale"
          onClick={() => {
            // Apply smart suggestion with backend call
            fetch('/api/suggestions/apply', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ suggestionId: 'reduce-dryer-usage' })
            })
            .then(res => res.json())
            .then(data => {
              console.log('Suggestion applied:', data);
              // Force refetch home data to show updated values
              window.location.reload();
            })
            .catch(err => console.log('Suggestion error:', err));
          }}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="h-5 w-5 text-teal-600 animate-flash animate-icon-bounce" />
              <h3 className="font-semibold text-gray-700 animate-swing">Smart Suggestions</h3>
            </div>
            <p className="text-sm text-gray-700 mb-3 animate-slide-up animate-stagger-1">
              Tip: "Try reducing dryer use during peak hours."
            </p>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm"
                className="bg-teal-600 text-white hover:bg-teal-700 border-teal-600 hover:border-teal-700 transition-all duration-200 active:scale-95 animate-wiggle animate-stagger-2"
              >
                Apply Tip
              </Button>
              <span className="text-xs text-gray-600 animate-fade-in animate-stagger-3">Save €12/month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
}