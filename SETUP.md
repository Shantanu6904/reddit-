# MarathiVerse - Setup Guide ✅

## ✅ What's Already Fixed

The following setup has been completed for you:

1. **Database**: Switched to SQLite (no external database needed)
2. **Prisma Schema**: Generated and pushed successfully
3. **Sample Data**: Seeded with 3 users and 6 sample posts
4. **Middleware**: Updated to allow public access for demo

---

## 🚀 Quick Start (Demo Mode - No Setup Required)

The app is now configured to work in **demo mode** with sample data. You can browse posts, view content, and test the UI without any credentials.

### To Run the App:

```bash
npm run dev
```

Then open: **http://localhost:3000**

---

## 🔐 Full Setup (With Authentication)

To enable user authentication and full functionality:

### 1. Get Clerk Credentials (Free)

1. Go to [https://clerk.com](https://clerk.com)
2. Click "Sign Up" or "Sign In"
3. Create a new application
4. Go to **API Keys** in the dashboard
5. Copy your keys

### 2. Update `.env` File

Open `.env` and replace these values:

```env
# Get from https://dashboard.clerk.com → API Keys
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_YOUR_ACTUAL_KEY_HERE"
CLERK_SECRET_KEY="sk_test_YOUR_ACTUAL_KEY_HERE"
```

### 3. Set Up Clerk Webhook (Optional - for auto user sync)

1. In Clerk dashboard, go to **Webhooks**
2. Add endpoint: `http://localhost:3000/api/webhooks/clerk`
3. Select events: `user.created`, `user.updated`
4. Copy the webhook secret to `.env`:

```env
CLERK_WEBHOOK_SECRET="whsec_YOUR_WEBHOOK_SECRET"
```

### 4. Set Up Cloudinary (Optional - for image uploads)

1. Go to [https://cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. Get credentials from Dashboard
4. Update `.env`:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

---

## 📦 Available Scripts

```bash
# Development
npm run dev              # Start development server

# Database
npm run db:generate      # Generate Prisma client
npm run db:push          # Push schema changes to database
npm run db:seed          # Seed database with sample data
npm run db:studio        # Open Prisma Studio (visual database editor)

# Production
npm run build            # Build for production
npm run start            # Start production server

# Code Quality
npm run lint             # Run ESLint
```

---

## 🗄️ Database Management

### View Database (Prisma Studio)
```bash
npm run db:studio
```
Opens at: http://localhost:5555

### Reset Database
```bash
# Delete database and recreate
rm prisma/dev.db
npm run db:push
npm run db:seed
```

### Add More Sample Data
Edit `prisma/seed.ts` and run:
```bash
npm run db:seed
```

---

## 🌟 Features Available

### Without Authentication (Demo Mode)
- ✅ Browse all posts
- ✅ Filter by category (कविता, कथा, कला)
- ✅ Search posts
- ✅ View user profiles
- ✅ Toggle dark/light theme

### With Authentication
- ✅ Create posts
- ✅ Like posts
- ✅ Comment on posts
- ✅ Bookmark posts
- ✅ Follow users
- ✅ Receive notifications
- ✅ Upload images

---

## 🐛 Troubleshooting

### "Failed to fetch posts"
- Make sure dev server is running: `npm run dev`
- Check if database exists: `prisma/dev.db`
- Re-seed database: `npm run db:seed`

### Clerk authentication errors
- Verify keys in `.env` are correct (no quotes around values)
- Make sure Clerk application is active
- Check Clerk dashboard for any errors

### Database errors
```bash
# Reset everything
rm -rf prisma/dev.db node_modules/.prisma
npm run db:generate
npm run db:push
npm run db:seed
```

### Port 3000 already in use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

---

## 📱 Testing the App

1. **Browse Posts**: Home page shows all posts
2. **Filter**: Use left sidebar to filter by category
3. **Search**: Use search bar in navbar
4. **Create Post**: Click "पोस्ट करा" (requires sign-in)
5. **Like/Comment**: Interact with posts (requires sign-in)
6. **Profile**: Click avatar to view profile
7. **Theme**: Toggle dark/light mode

---

## 🎨 Sample Data

The database includes:

**Users:**
- अर्जुन पाटील (@arjun) - Poetry writer
- प्रिया देशमुख (@priya) - Story teller
- राहुल जाधव (@rahul) - Digital artist

**Posts:**
- 6 sample posts across all categories
- Marathi poetry, stories, and art descriptions

---

## 📞 Need Help?

- **Clerk Docs**: https://clerk.com/docs
- **Prisma Docs**: https://www.prisma.io/docs
- **Next.js Docs**: https://nextjs.org/docs
- **MarathiVerse**: Check `MARATHIVERSE_README.md` for feature overview

---

**Enjoy MarathiVerse! 🎉**

Built with ❤️ for Marathi literature and art enthusiasts.
