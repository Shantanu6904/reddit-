// Demo Mode Configuration - No API keys required!

// Enable demo mode to run the app without Clerk, Cloudinary, or any external services
export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === 'true'

// Demo user for demo mode
export const DEMO_USER = {
  id: 'demo-user-1',
  clerkId: 'demo-clerk-id',
  email: 'demo@marathiverse.local',
  name: 'राज शर्मा',
  handle: '@rajsharma',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  bio: 'मराठी साहित्य आणि कलेचे प्रेमी | लेखक | कलाकार',
  location: 'मुंबई, महाराष्ट्र',
  website: 'https://marathiverse.local',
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
