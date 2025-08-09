import { pool } from "./db";

export async function seedDatabase() {
  try {
    console.log("Seeding database with demo data...");
    
    // Create demo user
    const demoUserId = "demo-user-1";
    const demoUser = {
      id: demoUserId,
      username: "inayat",
      email: "inayatalikatif@gmail.com",
      name: "Inayat Ali",
      password: "demo123",
    };
    
    // Add to mock database
    if (!pool.users.find((u: any) => u.id === demoUserId)) {
      pool.users.push(demoUser);
      
      // Create energy data for the last 7 days
      for (let i = 0; i < 100; i++) {
        pool.energyData.push({
          userId: demoUserId,
          timestamp: new Date(Date.now() - i * 60000),
          activePower: (Math.random() * 100 + 200).toString(),
          reactivePower: (Math.random() * 50 + 200).toString(),
          voltage: (220 + Math.random() * 10).toString(),
          powerFactor: (0.4 + Math.random() * 0.2).toString(),
          consumption: (Math.random() * 5 + 10).toString(),
        });
      }
      
      // Add notifications
      pool.notifications.push(
        {
          userId: demoUserId,
          title: "Energy Usage Alert",
          message: "Your energy consumption is 15% higher than usual today.",
          type: "warning",
        },
        {
          userId: demoUserId,
          title: "Bill Generated",
          message: "Your monthly bill for July 2024 is ready.",
          type: "info",
        },
        {
          userId: demoUserId,
          title: "Savings Tip",
          message: "You could save €12/month by adjusting your thermostat by 2°C.",
          type: "success",
        }
      );
      
      // Add user settings
      pool.settings.push({
        userId: demoUserId,
        energyAlerts: true,
        billingReminders: true,
        savingsTips: false,
        systemUpdates: true,
      });
      
      console.log("Database seeded successfully!");
    } else {
      console.log("Demo user already exists, skipping seed.");
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}