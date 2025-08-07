import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import houseImage from "@assets/Group 878_1754192928483.png";
import { useQuery } from "@tanstack/react-query";

interface RealtimeData {
  liveUsage: number;
  realTimePower: {
    active: number;
    reactive: number;
    voltage: number;
    powerFactor: number;
  };
  powerBubbles: Array<{
    label: string;
    position: { top?: string; bottom?: string; left?: string; right?: string };
  }>;
}

export default function RealtimePage() {
  const [liveUsage, setLiveUsage] = useState(245);
  
  // Fetch realtime data dari API
  const { data: realtimeData, isLoading } = useQuery<RealtimeData>({
    queryKey: ['/api/realtime'],
    refetchInterval: 3000 // Update setiap 3 detik
  });
  const [animatedUsage, setAnimatedUsage] = useState(0);

  useEffect(() => {
    // Animate the number counting up
    const duration = 2000;
    const increment = liveUsage / (duration / 50);
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= liveUsage) {
        setAnimatedUsage(liveUsage);
        clearInterval(timer);
      } else {
        setAnimatedUsage(Math.floor(current));
      }
    }, 50);

    return () => clearInterval(timer);
  }, [liveUsage]);

  useEffect(() => {
    // WebSocket untuk real-time updates
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/energy-ws`;
    
    try {
      const socket = new WebSocket(wsUrl);
      
      socket.onopen = () => {
        console.log('Realtime WebSocket connected');
      };
      
      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        if (message.type === 'realtime-update') {
          setLiveUsage(Math.floor(message.data.liveUsage));
        }
      };
      
      socket.onerror = () => {
        console.log('WebSocket connection failed, using API polling');
      };
      
      return () => socket.close();
    } catch (error) {
      console.log('WebSocket connection not available, using API polling');
    }
  }, []);

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      <Header />
      
      <div className="px-4 py-4 space-y-4 pb-20">
        {/* Page Title */}
        <h1 className="text-lg font-medium text-gray-800">Live Power Usage</h1>

        {/* House Visualization */}
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 overflow-hidden">
          <CardContent className="p-4">
            <div className="relative">
              {/* House Image */}
              <img 
                src={houseImage} 
                alt="House" 
                className="w-full h-48 object-cover rounded-lg"
              />
              
              {/* Power Usage Bubbles */}
              <div className="absolute top-6 left-8">
                <div className="bg-teal-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  145W
                </div>
                <div className="w-0.5 h-6 bg-gray-400 mx-auto opacity-70 mt-1"></div>
              </div>
              
              <div className="absolute top-6 right-16">
                <div className="bg-teal-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  44W
                </div>
                <div className="w-0.5 h-6 bg-gray-400 mx-auto opacity-70 mt-1"></div>
              </div>
              
              <div className="absolute top-20 left-4">
                <div className="bg-teal-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  1.71 kW
                </div>
                <div className="w-0.5 h-8 bg-gray-400 mx-auto opacity-70 mt-1"></div>
              </div>
              
              <div className="absolute top-20 right-8">
                <div className="bg-teal-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  123W
                </div>
                <div className="w-0.5 h-8 bg-gray-400 mx-auto opacity-70 mt-1"></div>
              </div>
              
              <div className="absolute bottom-12 right-4">
                <div className="bg-teal-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  87W
                </div>
                <div className="w-0.5 h-6 bg-gray-400 mx-auto opacity-70 mt-1"></div>
              </div>

              {/* EUR/W indicator in top right */}
              <div className="absolute top-2 right-2 bg-teal-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                <span>kWh</span>
                <span className="ml-1">EUR W</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Usage */}
        <Card className="bg-gradient-to-br from-cyan-50 to-blue-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">⚡</span>
              <h3 className="font-semibold text-gray-700">Live Usage</h3>
            </div>
            
            <div className="flex items-end gap-4">
              <div>
                <div className="text-2xl font-bold text-gray-800">
                  245 W
                </div>
                <div className="text-sm text-gray-600">Updated just now</div>
              </div>
              
              {/* Mini Bar Chart */}
              <div className="flex items-end gap-1 h-10 flex-1">
                {[20, 25, 15, 30, 35, 28, 20, 40].map((height, index) => (
                  <div
                    key={index}
                    className={`flex-1 rounded-t transition-all duration-300 ${
                      index === 7 
                        ? 'bg-teal-600' 
                        : 'bg-cyan-300'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compared to Previous */}
        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Compared to Previous</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card className="bg-white">
              <CardContent className="p-4 text-center">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Active Power</h4>
                <p className="text-2xl font-bold text-gray-800">245 W</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white">
              <CardContent className="p-4 text-center">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Reactive Power</h4>
                <p className="text-2xl font-bold text-gray-800">246 VAR</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white">
              <CardContent className="p-4 text-center">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Voltage</h4>
                <p className="text-2xl font-bold text-gray-800">220 V</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white">
              <CardContent className="p-4 text-center">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Power Factor</h4>
                <p className="text-2xl font-bold text-gray-800">0.5</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}