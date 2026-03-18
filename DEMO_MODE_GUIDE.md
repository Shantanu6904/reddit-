# 🎉 Demo Mode - No API Keys Required!

## Overview

MarathiVerse now includes a **Demo Mode** that allows you to run the entire application without any external API keys or services. Perfect for:

- ✅ Quick testing and development
- ✅ Learning the codebase
- ✅ Demonstrations and presentations
- ✅ Offline development

## What Works in Demo Mode?

### ✅ Fully Functional Features
- **Browse Posts**: View all posts from the database
- **Create Posts**: Create new posts with title, content, and category
- **Like Posts**: Like/unlike any post
- **Comment**: Add comments to posts
- **Bookmark**: Save your favorite posts
- **Search**: Search posts by title or content
- **Filter by Category**: Filter posts by कविता, कथा, or कला
- **Dark/Light Mode**: Toggle between themes
- **User Profile**: View demo user profile

### 🔄 How It Works

1. **Authentication**: Bypasses Clerk authentication
2. **Database**: Uses SQLite (local file at `prisma/dev.db`)
3. **User**: Automatically creates a demo user account
4. **Images**: Uses placeholder images from Unsplash

## Quick Start

### Option 1: Use the .env file (Already configured)

The `.env` file is already configured for demo mode. Just run:

```bash
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Open http://localhost:3000

### Option 2: Use the setup script

```bash
./setup.bat  # Windows
```

### Option 3: Manual configuration

1. Copy `.env.demo` to `.env`
2. Run the setup commands above

## Demo User Account

In demo mode, you're automatically logged in as:

- **Name**: राज शर्मा (Raj Sharma)
- **Handle**: @rajsharma
- **Email**: demo@marathiverse.local
- **Location**: मुंबई, महाराष्ट्र

## Sample Content

The database comes pre-seeded with 6 sample posts:

1. **कविता (Poetry)**: साकरे राज्य, मायेचे शब्द
2. **कथा (Stories)**: विल्सन नदीचे रहस्य, काळोखीतील आशा
3. **कला (Art)**: आधुनिक पेंटिंग, पारंपरिक कला

## Switching to Production Mode

When you're ready to deploy with real authentication:

### Step 1: Get API Keys

1. **Clerk** (Authentication):
   - Visit [clerk.com](https://clerk.com)
   - Create free account
   - Create new application
   - Copy API keys

2. **Cloudinary** (Image uploads - optional):
   - Visit [cloudinary.com](https://cloudinary.com)
   - Create free account
   - Copy credentials from dashboard

3. **PostgreSQL Database** (for production):
   - [Supabase](https://supabase.com) - Free tier
   - [Neon](https://neon.tech) - Serverless Postgres
   - [Railway](https://railway.app) - Easy hosting

### Step 2: Update .env File

```env
# Disable demo mode
NEXT_PUBLIC_DEMO_MODE=false

# Add Clerk keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_secret_here

# Add Cloudinary keys (optional)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Update database URL for production
DATABASE_URL=postgresql://user:password@host:port/database
```

### Step 3: Update Database Schema

The schema already supports both SQLite and PostgreSQL. Just update the `DATABASE_URL` in `.env`.

### Step 4: Deploy

Deploy to your favorite hosting platform (Vercel, Railway, etc.)

## Troubleshooting

### "Database not found" error
```bash
npm run db:push
```

### "Prisma client not generated" error
```bash
npm run db:generate
```

### Posts not showing
```bash
# Re-seed the database
npm run db:seed
```

### Can't create posts
- Make sure `NEXT_PUBLIC_DEMO_MODE=true` in `.env`
- Restart the dev server after changing `.env`

### Database reset
```bash
# Delete the database file
rm prisma/dev.db  # or delete manually on Windows

# Recreate and seed
npm run db:push
npm run db:seed
```

## Technical Details

### Files Modified for Demo Mode

1. **lib/demo-config.ts** - Demo mode configuration
2. **lib/demo-auth-provider.tsx** - Demo authentication context
3. **app/layout.tsx** - Conditional Clerk/Demo provider
4. **middleware.ts** - Skip auth in demo mode
5. **API routes** - Support demo user

### Environment Variables

```env
NEXT_PUBLIC_DEMO_MODE=true        # Enable demo mode
DATABASE_URL=file:./prisma/dev.db # SQLite database
```

### Database Location

The SQLite database is stored at:
```
prisma/dev.db
```

This file is automatically created when you run `npm run db:push`.

## Benefits of Demo Mode

- 🚀 **Instant Setup**: No API keys, no configuration
- 💾 **Local Development**: Everything runs locally
- 🎯 **Focus on Code**: Test features without external dependencies
- 📦 **Portable**: Share the project easily
- 🧪 **Safe Testing**: Experiment without affecting production data

## Limitations

- ❌ No real user authentication
- ❌ No social login (Google, GitHub)
- ❌ No email verification
- ❌ No password reset
- ❌ No multi-user support (single demo user)
- ❌ No real image uploads (uses placeholder URLs)

## When to Use Demo Mode

✅ **Use Demo Mode for:**
- Initial setup and testing
- Learning the codebase
- UI/UX development
- Offline development
- Quick prototypes

❌ **Switch to Production Mode for:**
- Live deployment
- Real users
- Multi-user features
- Secure authentication
- Production data

---

**Enjoy building with MarathiVerse! 🎨**

Need help? Check the main [README.md](./README.md) for more details.
