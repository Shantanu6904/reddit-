# 🚀 Quick Start Guide - MarathiVerse 2.0

## Prerequisites
- Node.js 18+ installed
- A PostgreSQL database (local or cloud)
- Clerk account (free tier available)
- Cloudinary account (free tier available)

---

## Step 1: Install Dependencies

```bash
npm install
```

---

## Step 2: Set Up Environment Variables

1. Copy the example env file:
```bash
cp .env.example .env
```

2. Fill in your credentials in `.env`:

### Database (PostgreSQL)
Get a free database from:
- **Supabase**: https://supabase.com
- **Neon**: https://neon.tech
- **Railway**: https://railway.app

```env
DATABASE_URL="postgresql://user:password@host:5432/dbname"
```

### Clerk Authentication
1. Go to https://clerk.com
2. Create a new application
3. Copy your API keys:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
```

### Cloudinary (Image Uploads)
1. Go to https://cloudinary.com
2. Sign up for free account
3. Get your credentials from Dashboard:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"
```

---

## Step 3: Set Up Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database (creates tables)
npm run db:push
```

---

## Step 4: Configure Clerk Webhook

1. Go to Clerk Dashboard → Webhooks
2. Add Endpoint: `http://localhost:3000/api/webhooks/clerk`
3. Select Events:
   - `user.created`
   - `user.updated`
4. Copy the Signing Secret
5. Add to `.env`:
```env
CLERK_WEBHOOK_SECRET="whsec_..."
```

---

## Step 5: Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

---

## Step 6: Test the Application

1. **Sign Up** - Create a new account
2. **Create Post** - Click "नवीन पोस्ट बनवा"
3. **Upload Image** - Add an image to your post
4. **Add Hashtags** - Use comma-separated tags
5. **Comment** - Click comment button on any post
6. **Like & Bookmark** - Try the interaction buttons
7. **Search** - Search for posts by title/content
8. **Profile** - Edit your profile information

---

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database commands
npm run db:generate  # Generate Prisma Client
npm run db:push      # Push schema to database
npm run db:migrate   # Run migrations
npm run db:studio    # Open Prisma Studio (database GUI)
```

---

## Troubleshooting

### Database Connection Error
- Check your `DATABASE_URL` is correct
- Ensure your database is running
- Check firewall settings

### Clerk Authentication Not Working
- Verify your API keys in `.env`
- Make sure your domain is whitelisted in Clerk
- Clear browser cookies and cache

### Image Upload Failing
- Check Cloudinary credentials
- Ensure file size is under Cloudinary limits
- Check CORS settings in Cloudinary

### Prisma Errors
```bash
# Reset and regenerate
rm -rf node_modules/.prisma
npm run db:generate
```

---

## Deployment to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Vercel Environment Variables Needed:
- `DATABASE_URL`
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`
- `NEXT_PUBLIC_CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

### Update Clerk Settings:
- Add your Vercel domain to allowed domains
- Update webhook URL to production URL

---

## Database Schema

The application uses these tables:
- `User` - User accounts
- `Post` - Posts content
- `Comment` - Comments on posts
- `Like` - Post likes
- `Bookmark` - Saved posts
- `Follows` - User following
- `Hashtag` - Trending tags
- `Notification` - User notifications

View your database with:
```bash
npm run db:studio
```

---

## Need Help?

- **Clerk Docs**: https://clerk.com/docs
- **Prisma Docs**: https://prisma.io/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Cloudinary Docs**: https://cloudinary.com/documentation

---

**Enjoy building with MarathiVerse! 🎉**
