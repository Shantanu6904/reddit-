// Demo Mode Configuration - No API keys required!

// Enable demo mode to run the app without Clerk, Cloudinary, or any external services
export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

// Demo user for demo mode
export const DEMO_USER = {
  id: 'demo-user-1',
  clerkId: 'demo-clerk-id',
  email: 'demo@abhivyakti.app',
  name: 'Srushti Kulkarni',
  handle: '@srushtik',
  avatar: 'https://i.pinimg.com/736x/0e/16/1a/0e161a19af88755412121540e80a562c.jpg',
  bio: 'अभिव्यक्तीची प्रेमी | लेखिका | कलाकार',
  location: 'पुणे, महाराष्ट्र',
  website: 'https://abhivyakti.app',
}

// Demo mode settings
export const DEMO_CONFIG = {
  // Skip Clerk authentication
  skipAuth: true,
  // Use mock data instead of database
  useMockData: false, // We'll use the database for demo
  // Allow all operations without authentication
  allowUnauthenticated: true,
}
