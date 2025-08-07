import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, Calendar } from "lucide-react";
import Header from "@/components/layout/header";
import BottomNavigation from "@/components/layout/bottom-navigation";
import { useQuery } from "@tanstack/react-query";

interface EconomicsData {
  currentBill: number;
  usage: number;
  costBreakdown: {
    energyUsage: number;
    networkCosts: number;
    taxesFees: number;
    total: number;
  };
  savingsTips: Array<{
    tip: string;
    savings: string;
  }>;
  paymentHistory: Array<{
    month: string;
    amount: number;
    date: string;
  }>;
}

export default function EconomicsPage() {
  const { data: economicsData, isLoading } = useQuery<EconomicsData>({
    queryKey: ['/api/economics'],
    refetchInterval: 30000 // Update setiap 30 detik
  });

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }
  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen">
      <Header />
      
      <div className="px-4 py-4 space-y-4 pb-20">
        {/* Page Title */}
        <h1 className="text-lg font-medium text-gray-800">Economics</h1>

        {/* Current Month Overview */}
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <DollarSign className="h-5 w-5 text-green-600" />
              <h3 className="font-semibold text-gray-700">This Month</h3>
              <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium ml-auto">
                July 2025
              </span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">
                  €{economicsData?.currentBill?.toFixed(2) || "57.00"}
                </div>
                <div className="text-sm text-gray-600">Current Bill</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <TrendingDown className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-green-600">-12%</span>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-800">
                  {economicsData?.usage || 109} kWh
                </div>
                <div className="text-sm text-gray-600">Usage</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-orange-600" />
                  <span className="text-xs text-orange-600">+6%</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cost Breakdown */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-700 mb-4">Cost Breakdown</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Energy Usage</span>
                <span className="font-medium">€42.30</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Network Costs</span>
                <span className="font-medium">€8.70</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Taxes & Fees</span>
                <span className="font-medium">€6.00</span>
              </div>
              
              <hr className="my-2" />
              
              <div className="flex justify-between items-center font-semibold">
                <span>Total</span>
                <span className="text-lg">€57.00</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Comparison */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-700 mb-4">6-Month Overview</h3>
            
            {/* Bar Chart */}
            <div className="relative mb-4">
              <div className="flex items-end justify-between gap-2 h-32">
                {[
                  { month: "Feb", amount: 45, isHighlighted: false },
                  { month: "Mar", amount: 52, isHighlighted: false },
                  { month: "Apr", amount: 38, isHighlighted: false },
                  { month: "May", amount: 61, isHighlighted: false },
                  { month: "Jun", amount: 48, isHighlighted: false },
                  { month: "Jul", amount: 57, isHighlighted: true },
                ].map((item, index) => {
                  const height = (item.amount / 70) * 100;
                  
                  return (
                    <div key={index} className="flex flex-col items-center flex-1">
                      <div className="text-xs text-gray-600 mb-1">€{item.amount}</div>
                      <div 
                        className={`w-full rounded-t transition-all duration-300 ${
                          item.isHighlighted 
                            ? 'bg-teal-600' 
                            : 'bg-cyan-300'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                      <div className={`text-xs mt-2 ${item.isHighlighted ? 'font-medium text-gray-800' : 'text-gray-500'}`}>
                        {item.month}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Savings Tips */}
        <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-700 mb-3">Money Saving Tips</h3>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs">1</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Reduce peak hour usage</p>
                  <p className="text-xs text-gray-600">Potential savings: €8-12/month</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs">2</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Smart thermostat settings</p>
                  <p className="text-xs text-gray-600">Potential savings: €5-8/month</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs">3</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">LED lighting upgrade</p>
                  <p className="text-xs text-gray-600">Potential savings: €3-5/month</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Recent Payments</h3>
              <Calendar className="h-5 w-5 text-gray-500" />
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">June 2025</p>
                  <p className="text-xs text-gray-600">Paid on Jul 5, 2025</p>
                </div>
                <span className="font-medium text-green-600">€48.00</span>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">May 2025</p>
                  <p className="text-xs text-gray-600">Paid on Jun 3, 2025</p>
                </div>
                <span className="font-medium text-green-600">€61.00</span>
              </div>
              
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium">April 2025</p>
                  <p className="text-xs text-gray-600">Paid on May 2, 2025</p>
                </div>
                <span className="font-medium text-green-600">€38.00</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation />
    </div>
  );
}