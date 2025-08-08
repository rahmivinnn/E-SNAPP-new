import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";

type Period = "day" | "week" | "month" | "year" | "billing";

export default function TrendsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>("week");

  const getChartData = () => {
    return { 
      data: [14.2, 22.1, 18.7, 25.3, 20.8, 12.4, 16.9], 
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] 
    };
  };

  const chartData = getChartData();

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      <Header />
      
      <div className="px-4 py-4 space-y-4 pb-20">
        {/* Page Title with EUR indicator */}
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-medium text-gray-800">Energy Consumption</h1>
          <div className="flex items-center gap-1 bg-teal-600 text-white px-3 py-1.5 rounded-full text-xs font-medium">
            <span>kWh</span>
            <span>EUR</span>
          </div>
        </div>

        {/* Time Period Selector */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-3">
            <div className="flex space-x-1 overflow-x-auto bg-gray-100 rounded-full p-1">
              {[
                { id: "day", label: "Day" },
                { id: "week", label: "Week" },
                { id: "month", label: "Month" },
                { id: "year", label: "Year" },
                { id: "billing", label: "Billing Cycle" },
              ].map(({ id, label }) => (
                <Button
                  key={id}
                  variant="ghost"
                  size="sm"
                  className={`whitespace-nowrap rounded-full transition-all duration-200 px-3 py-1 text-xs transform hover:scale-105 active:scale-95 ${
                    selectedPeriod === id 
                      ? "bg-white text-gray-800 shadow-sm font-medium" 
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                  onClick={async () => {
                    setSelectedPeriod(id as Period);
                    try {
                      const response = await fetch('/api/trends/period', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ period: id })
                      });
                      const data = await response.json();
                      console.log('Period changed:', data);
                    } catch (error) {
                      console.error('Period change error:', error);
                    }
                  }}
                >
                  {label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Chart Card */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4">
            {/* Chart Header */}
            <div className="text-center mb-4">
              <div className="text-sm text-gray-600">Thu, 23 Jul</div>
              <div className="text-2xl font-bold text-gray-800">14.7 kWh</div>
            </div>

            {/* Bar Chart */}
            <div className="relative">
              {/* Y-axis labels */}
              <div className="absolute left-0 top-0 h-32 flex flex-col justify-between text-xs text-gray-500">
                <span>25 kWh</span>
                <span>20 kWh</span>
                <span>15 kWh</span>
                <span>10 kWh</span>
                <span>5 kWh</span>
              </div>
              
              {/* Chart area */}
              <div className="ml-12 mr-4">
                <div className="h-32 flex items-end justify-between gap-2">
                  {chartData.data.map((value, index) => {
                    const isHighlighted = index === 3; // Thursday
                    const height = (value / Math.max(...chartData.data)) * 100;
                    
                    return (
                      <div key={index} className="flex flex-col items-center flex-1">
                        <div 
                          className={`w-full rounded-full transition-all duration-300 ${
                            isHighlighted 
                              ? 'bg-teal-600' 
                              : 'bg-cyan-300'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                    );
                  })}
                </div>
                
                {/* X-axis labels */}
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  {chartData.labels.map((label, index) => (
                    <span key={index} className={index === 3 ? 'font-medium text-gray-800' : ''}>
                      {label}
                    </span>
                  ))}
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

        {/* Compared to Previous */}
        <div>
          <h3 className="font-semibold text-gray-700 mb-3">Compared to Previous</h3>
          <div className="grid grid-cols-3 gap-3">
            <Card className="bg-gradient-to-br from-cyan-50 to-blue-50">
              <CardContent className="p-3 text-center">
                <p className="text-sm text-gray-600 mb-1">Energy Used</p>
                <p className="text-lg font-bold text-gray-800">42.7 kWh</p>
                <p className="text-xs text-green-600 font-medium">↑ +6%</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-cyan-50 to-blue-50">
              <CardContent className="p-3 text-center">
                <p className="text-sm text-gray-600 mb-1">Cost</p>
                <p className="text-lg font-bold text-gray-800">42.7</p>
                <p className="text-xs text-red-600 font-medium">↑ -3.4%</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-cyan-50 to-blue-50">
              <CardContent className="p-3 text-center">
                <p className="text-sm text-gray-600 mb-1">CO₂</p>
                <p className="text-lg font-bold text-gray-800">42.7 kg</p>
                <p className="text-xs text-green-600 font-medium">↑ +4%</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}