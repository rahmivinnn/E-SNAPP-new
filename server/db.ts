// Simple in-memory storage for development
import * as schema from "@shared/schema";

// Mock database for development
const mockData = {
  users: [],
  energyData: [],
  notifications: [],
  settings: []
};

// Simple mock database implementation
export const db = {
  select: () => ({ from: () => ({ where: () => mockData.energyData }) }),
  insert: () => ({ values: (data: any) => { mockData.energyData.push(data); return data; } })
};

export const pool = mockData;