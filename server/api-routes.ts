import type { Express } from "express";
import { WebSocketServer, WebSocket } from "ws";

// Simulasi data energi real-time
let energyData = {
  currentUsage: 109,
  liveUsage: 245,
  billingCycle: {
    current: 109,
    target: 383,
    period: "01 Jul - 31 Aug 2025",
    daysRemaining: 45
  },
  homePerformance: {
    percentage: 64,
    comparison: { average: 71, yours: 57, efficient: 47 }
  },
  co2Data: { emitted: 42.7, avoided: 12.1 },
  categoryUsage: {
    kitchen: 46.8,
    heating: 31.2,
    lighting: 20.5,
    other: 10.8,
    total: 109
  },
  monthlyData: [
    { month: "Feb", amount: 45 },
    { month: "Mar", amount: 52 },
    { month: "Apr", amount: 38 },
    { month: "May", amount: 61 },
    { month: "Jun", amount: 48 },
    { month: "Jul", amount: 57 }
  ],
  weeklyTrends: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [14.2, 22.1, 18.7, 25.3, 20.8, 12.4, 16.9]
  },
  realTimePower: {
    active: 245,
    reactive: 246,
    voltage: 220,
    powerFactor: 0.5
  },
  powerBubbles: [
    { label: "145W", position: { top: "6", left: "8" } },
    { label: "44W", position: { top: "6", right: "16" } },
    { label: "1.71 kW", position: { top: "20", left: "4" } },
    { label: "123W", position: { top: "20", right: "8" } },
    { label: "87W", position: { bottom: "12", right: "4" } }
  ],
  economicsData: {
    currentBill: 57.00,
    usage: 109,
    costBreakdown: {
      energyUsage: 42.30,
      networkCosts: 8.70,
      taxesFees: 6.00,
      total: 57.00
    },
    savingsTips: [
      { tip: "Reduce peak hour usage", savings: "€8-12/month" },
      { tip: "Smart thermostat settings", savings: "€5-8/month" },
      { tip: "LED lighting upgrade", savings: "€3-5/month" }
    ],
    paymentHistory: [
      { month: "June 2025", amount: 48.00, date: "Jul 5, 2025" },
      { month: "May 2025", amount: 61.00, date: "Jun 3, 2025" },
      { month: "April 2025", amount: 38.00, date: "May 2, 2025" }
    ]
  },
  devicePerformance: {
    livingRoom: 2.1,
    kitchen: 1.8,
    bedroom: 1.2,
    bathroom: 0.8
  },
  user: {
    name: "Inayat Ali",
    email: "inayatalikatif@Gmail.com",
    greeting: "Hello, Inayat",
    date: "Today is Tuesday, 22 July"
  }
};

export function setupApiRoutes(app: Express, wss?: WebSocketServer) {
  
  // Home data
  app.get("/api/home", (req, res) => {
    // Simulate realtime data variation
    energyData.currentUsage = 109 + Math.floor(Math.random() * 20) - 10;
    energyData.billingCycle.current = energyData.currentUsage;
    
    res.json({
      user: energyData.user,
      billingCycle: energyData.billingCycle,
      homePerformance: energyData.homePerformance,
      co2Data: energyData.co2Data,
      categoryUsage: energyData.categoryUsage,
      devicePerformance: energyData.devicePerformance
    });
  });

  // Device control endpoints
  app.post("/api/device/:deviceId/toggle", (req, res) => {
    const { deviceId } = req.params;
    console.log(`Toggling device: ${deviceId}`);
    
    const devices = energyData.devicePerformance as any;
    if (devices[deviceId] !== undefined) {
      devices[deviceId] = devices[deviceId] > 0 
        ? 0 
        : Math.random() * 3;
    }
    
    res.json({ 
      success: true, 
      device: deviceId, 
      newValue: devices[deviceId] || 0 
    });
  });

  // Smart suggestions
  app.post("/api/suggestions/apply", (req, res) => {
    const { suggestionId } = req.body;
    console.log(`Applying suggestion: ${suggestionId}`);
    
    energyData.currentUsage = Math.max(80, energyData.currentUsage - Math.random() * 20);
    energyData.billingCycle.current = energyData.currentUsage;
    
    res.json({ 
      success: true, 
      message: "Suggestion applied successfully!",
      newUsage: energyData.currentUsage
    });
  });

  // Real-time data
  app.get("/api/realtime", (req, res) => {
    res.json({
      liveUsage: energyData.liveUsage,
      realTimePower: energyData.realTimePower,
      powerBubbles: energyData.powerBubbles
    });
  });

  // Trends data
  app.get("/api/trends", (req, res) => {
    const period = req.query.period || 'week';
    res.json({
      weeklyTrends: energyData.weeklyTrends,
      co2Data: energyData.co2Data,
      comparison: {
        energyUsed: { value: "42.7 kWh", change: "+6%" },
        cost: { value: "42.7", change: "-3.4%" },
        co2: { value: "42.7 kg", change: "+4%" }
      }
    });
  });

  // Economics data
  app.get("/api/economics", (req, res) => {
    res.json(energyData.economicsData);
  });

  // User profile
  app.get("/api/user", (req, res) => {
    res.json(energyData.user);
  });

  // Update billing cycle
  app.post("/api/billing/update", (req, res) => {
    const { current } = req.body;
    if (current) {
      energyData.billingCycle.current = current;
      energyData.currentUsage = current;
      
      // Broadcast update via WebSocket
      if (wss) {
        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({ 
              type: 'billing-update', 
              data: energyData.billingCycle 
            }));
          }
        });
      }
    }
    res.json(energyData.billingCycle);
  });

  // Smart suggestions
  app.get("/api/suggestions", (req, res) => {
    res.json([
      "Try reducing dryer use during peak hours.",
      "Set your thermostat 2°C lower during night hours.",
      "Use LED bulbs in frequently used rooms.",
      "Unplug devices when not in use."
    ]);
  });

  // Menu actions
  app.post("/api/menu/profile", (req, res) => {
    console.log("Profile clicked");
    res.json({ success: true, message: "Profile opened" });
  });

  app.post("/api/menu/homes", (req, res) => {
    console.log("Manage homes clicked");
    res.json({ 
      success: true, 
      homes: [
        { id: 1, name: "Main House", devices: 8, status: "active" },
        { id: 2, name: "Cottage", devices: 3, status: "inactive" }
      ]
    });
  });

  app.post("/api/menu/add-location", (req, res) => {
    const { name, address } = req.body;
    console.log(`Adding location: ${name} at ${address}`);
    res.json({ success: true, message: "Location added successfully" });
  });

  app.post("/api/menu/manage-devices", (req, res) => {
    console.log("Manage devices clicked");
    res.json({ 
      success: true, 
      devices: Object.keys(energyData.devicePerformance).map(key => ({
        id: key,
        name: key.charAt(0).toUpperCase() + key.slice(1),
        power: energyData.devicePerformance[key as keyof typeof energyData.devicePerformance],
        status: energyData.devicePerformance[key as keyof typeof energyData.devicePerformance] > 0 ? 'active' : 'inactive'
      }))
    });
  });

  app.post("/api/menu/settings", (req, res) => {
    console.log("Settings clicked");
    res.json({ success: true, message: "Settings opened" });
  });

  app.post("/api/menu/notifications", (req, res) => {
    console.log("Notifications clicked");
    res.json({ success: true, message: "Notifications opened" });
  });

  app.post("/api/menu/help", (req, res) => {
    console.log("Help clicked");
    res.json({ success: true, message: "Help center opened" });
  });

  app.post("/api/menu/support", (req, res) => {
    console.log("Contact support clicked");
    res.json({ success: true, message: "Support ticket created" });
  });

  // Trends period change
  app.post("/api/trends/period", (req, res) => {
    const { period } = req.body;
    console.log(`Trends period changed to: ${period}`);
    
    const trendData = {
      day: { data: [2.1, 3.2, 1.8, 4.1, 2.9, 3.5, 2.7], labels: ["6AM", "9AM", "12PM", "3PM", "6PM", "9PM", "12AM"] },
      week: { data: [14.2, 22.1, 18.7, 25.3, 20.8, 12.4, 16.9], labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
      month: { data: [320, 280, 310, 290, 340, 300, 330, 280, 310, 290, 320, 280], labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] },
      year: { data: [3200, 2800, 3100, 2900], labels: ["2021", "2022", "2023", "2024"] },
      billing: { data: [109, 98, 87, 76, 65, 54, 43, 32, 21, 10], labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8", "Week 9", "Week 10"] }
    };

    res.json({ 
      success: true, 
      period, 
      chartData: trendData[period as keyof typeof trendData] || trendData.week 
    });
  });

  // Realtime actions
  app.post("/api/realtime/refresh", (req, res) => {
    console.log("Realtime data refresh clicked");
    energyData.liveUsage = 245 + Math.floor(Math.random() * 30) - 15;
    energyData.realTimePower.active = energyData.liveUsage;
    energyData.realTimePower.voltage = 220 + Math.floor(Math.random() * 10) - 5;
    
    res.json({ 
      success: true, 
      data: {
        liveUsage: energyData.liveUsage,
        realTimePower: energyData.realTimePower
      }
    });
  });

  // Simulasi data yang berubah setiap 5 detik
  setInterval(() => {
    // Update live usage
    energyData.liveUsage = 245 + Math.floor(Math.random() * 20) - 10;
    energyData.realTimePower.active = energyData.liveUsage;
    energyData.realTimePower.voltage = 220 + Math.floor(Math.random() * 6) - 3;
    
    // Update billing current jika dalam range normal
    if (energyData.billingCycle.current < energyData.billingCycle.target) {
      energyData.billingCycle.current += Math.random() * 0.5;
      energyData.currentUsage = Math.floor(energyData.billingCycle.current);
    }

    // Broadcast real-time updates via WebSocket
    if (wss) {
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({ 
            type: 'realtime-update', 
            data: {
              liveUsage: energyData.liveUsage,
              realTimePower: energyData.realTimePower,
              billingCycle: energyData.billingCycle
            }
          }));
        }
      });
    }
  }, 5000);
}