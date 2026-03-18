# 🎨 MarathiVerse - मराठी साहित्य आणि कलेचे विश्व

A beautiful social platform for Marathi literature and art enthusiasts. Combines the visual appeal of Instagram with Reddit's community-focused features.

## 🚀 Quick Start (NO API KEYS REQUIRED!)

Get up and running in **under 2 minutes** without any external services!

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Set Up Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database (creates SQLite database)
npm run db:push

# (Optional) Seed with demo data
npm run db:seed
```

### Step 3: Run Development Server

```bash
npm run dev
```

### Step 4: Open in Browser

Visit **http://localhost:3000**

That's it! 🎉 No API keys, no configuration, no hassle!

---

## ✨ Features

### 📱 Responsive Design
- Mobile-first approach
- Full responsiveness across all devices
- Beautiful dark/light mode toggle

### 📚 Category System
- **कविता** (Poetry)
- **कथा** (Stories)
- **कला** (Art)

### 🎯 Interactive Features
- Create and share posts
- Like and comment on posts
- Bookmark favorite content
- Search and filter posts
- User profiles with stats

### 🎨 Cultural Design
- Marathi language throughout UI
- Saffron and green color scheme
- Support for Devanagari script
- Traditional cultural imagery

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with App Router
- **Database**: SQLite (via Prisma ORM)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode
- **Authentication**: Clerk (optional - disabled in demo mode)

---

## 📖 Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Database
npm run db:generate      # Generate Prisma Client
npm run db:push          # Push schema to database
npm run db:migrate       # Run migrations
npm run db:studio        # Open Prisma Studio (database GUI)
npm run db:seed          # Seed database with demo data
```

---

## 🎭 Demo Mode vs Production Mode

### Demo Mode (Default) ✅
- **No API keys required**
- SQLite database (local file)
- No authentication required
- Perfect for testing and development
- All features work immediately

### Production Mode
To enable production mode with real authentication:

1. Get Clerk credentials from [clerk.com](https://clerk.com)
2. Update `.env` with your Clerk keys
3. Set `NEXT_PUBLIC_DEMO_MODE=false`
4. Deploy to your favorite hosting platform

---

## 🗄️ Database Schema

The app uses these tables:
- `User` - User accounts
- `Post` - Posts content
- `Comment` - Comments on posts
- `Like` - Post likes
- `Bookmark` - Saved posts
- `Follows` - User following relationships
- `Hashtag` - Trending tags
- `Notification` - User notifications

View your database with:
```bash
npm run db:studio
```

---

## 📁 Project Structure

```
marathiverse/
├── app/
│   ├── api/            # API routes
│   ├── profile/        # User profile page
│   ├── sign-in/        # Sign in page
│   ├── sign-up/        # Sign up page
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main feed page
├── components/
│   ├── ui/             # shadcn/ui components
│   ├── navbar.tsx      # Top navigation
│   ├── category-sidebar.tsx
│   ├── post-card.tsx
│   ├── post-feed.tsx
│   └── create-post-modal.tsx
├── lib/
│   ├── prisma.ts       # Prisma client
│   ├── demo-config.ts  # Demo mode configuration
│   └── utils.ts        # Utility functions
├── prisma/
│   ├── schema.prisma   # Database schema
│   └── seed-demo.ts    # Demo data seeder
└── .env                # Environment variables
```

---

## 🎨 Color System

### Light Mode
- Background: Off-white
- Primary: Saffron (cultural brand color)
- Secondary: Indian Green
- Card: Pure white

### Dark Mode
- Background: Very dark
- Primary: Bright saffron
- Secondary: Bright green
- Card: Dark

---

## 🔧 Troubleshooting

### Database not found error
```bash
npm run db:push
```

### Prisma errors
```bash
# Regenerate Prisma client
npm run db:generate
```

### Port 3000 already in use
The app will automatically use port 3001, or specify:
```bash
npm run dev -- -p 3001
```

### Build errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules/.prisma
npm install
npm run db:generate
npm run dev
```

---

## 🌐 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

**Note**: For production, use PostgreSQL instead of SQLite:
- [Supabase](https://supabase.com) - Free PostgreSQL hosting
- [Neon](https://neon.tech) - Serverless PostgreSQL
- [Railway](https://railway.app) - Easy database hosting

---

## 📝 Environment Variables

### Demo Mode (Default)
```env
NEXT_PUBLIC_DEMO_MODE=true
DATABASE_URL=file:./prisma/dev.db
```

### Production Mode
```env
NEXT_PUBLIC_DEMO_MODE=false
DATABASE_URL="postgresql://..."
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
NEXT_PUBLIC_CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

Built with ❤️ for Marathi cultural preservation and promotion.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)
- Authentication by [Clerk](https://clerk.com)

---

**Enjoy MarathiVerse! 🎉 मराठीचे विश्व!**
