# 🚀 MarathiVerse - Complete Setup Guide

Follow these steps **in order** to get MarathiVerse running properly.

---

## Step 1: Set Up PostgreSQL Database (5 minutes)

We'll use **Supabase** - it's free and easy to set up.

### Option A: Use Supabase (Recommended)

1. Go to https://supabase.com
2. Click **"Start your project"** or **"Sign In"**
3. Sign up with GitHub (easiest) or email
4. Click **"New Project"**
5. Fill in:
   - **Name**: `marathiverse`
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to you
6. Click **"Create new project"**
7. Wait 2-3 minutes for setup
8. Go to **Project Settings** (gear icon) → **Database**
9. Copy the **Connection string** (URI mode)
10. It looks like: `postgresql://postgres.xxx:password@aws-0-region.pooler.supabase.com:6543/postgres`

### Option B: Use Neon (Alternative)

1. Go to https://neon.tech
2. Click **"Sign Up with GitHub"**
3. Click **"Create a project"**
4. Name it `marathiverse`
5. Copy the connection string

### Option C: Use Local PostgreSQL

If you have PostgreSQL installed locally:
```bash
createdb marathiverse
```
Connection string: `postgresql://localhost:5432/marathiverse`

---

## Step 2: Set Up Clerk Authentication (5 minutes)

1. Go to https://clerk.com
2. Click **"Get Started"** or **"Sign In"**
3. Sign up with GitHub (recommended) or email
4. Click **"Create Application"**
5. Fill in:
   - **Name**: `MarathiVerse`
   - **Select**: "Sign in and sign up users"
6. Click **"Create"**
7. You'll see your API keys on the next screen
8. Copy these values:
   - **Publishable key** (starts with `pk_test_`)
   - **Secret key** (starts with `sk_test_`)

### Configure Clerk:

1. In Clerk Dashboard, go to **Usernames & Emails**
2. Enable **"Usernames"** (optional but recommended)
3. Go to **Deployment** → **Test Keys**
4. Keep these keys handy

---

## Step 3: Set Up Cloudinary for Images (3 minutes)

1. Go to https://cloudinary.com
2. Click **"Sign Up Free"**
3. Sign up with GitHub (recommended) or email
4. Fill in basic info (can skip some)
5. On dashboard, find your credentials:
   - **Cloud Name**
   - **API Key**
   - **API Secret** (click "Reveal" to see)
6. Copy all three values

---

## Step 4: Create .env File (2 minutes)

Now create the `.env` file in your project root:

1. Open Notepad or any text editor
2. Copy the template below
3. Replace the placeholder values with your actual credentials
4. Save as `.env` in `C:\Users\HP\Downloads\viral\`

### .env Template:

```env
# ===== DATABASE =====
# Replace with your Supabase/Neon connection string
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@aws-0-region.pooler.supabase.com:6543/postgres"

# ===== CLERK AUTHENTICATION =====
# Get from https://dashboard.clerk.com
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_YOUR_KEY_HERE"
CLERK_SECRET_KEY="sk_test_YOUR_KEY_HERE"

# Clerk URLs (keep these as is)
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/"

# ===== CLOUDINARY IMAGE UPLOAD =====
# Get from https://cloudinary.com/console
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# ===== APP URL =====
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### Important Notes:

- **DATABASE_URL**: Replace `[YOUR-PASSWORD]` with your actual database password
- **Clerk Keys**: Make sure to use the **Test Keys** (not Production)
- **Cloudinary**: All three values are required

---

## Step 5: Set Up Database Schema (2 minutes)

Open a **NEW** terminal/command prompt and run:

```bash
cd C:\Users\HP\Downloads\viral

# Generate Prisma Client
npx prisma generate

# Push schema to database (creates all tables)
npx prisma db push
```

You should see:
```
✔ Your database is now in sync with your schema
```

---

## Step 6: Configure Clerk Webhook (Optional - for auto user creation)

1. In Clerk Dashboard, go to **Webhooks**
2. Click **"Add Endpoint"**
3. **Endpoint URL**: `http://localhost:3000/api/webhooks/clerk`
4. **Select Events**:
   - ✅ `user.created`
   - ✅ `user.updated`
5. Click **"Continue"**
6. Copy the **Signing Secret**
7. Add to `.env`:
   ```env
   CLERK_WEBHOOK_SECRET="whsec_YOUR_SECRET"
   ```

---

## Step 7: Run the Application (1 minute)

In your terminal:

```bash
cd C:\Users\HP\Downloads\viral
npm run dev
```

Wait for:
```
✓ Ready in Xms
○ Compiling / ...
✓ Compiled / in Xms
```

Open your browser to: **http://localhost:3000**

---

## ✅ Verification Checklist

- [ ] `.env` file created with all values
- [ ] `npx prisma generate` succeeded
- [ ] `npx prisma db push` succeeded
- [ ] `npm run dev` shows "Ready"
- [ ] http://localhost:3000 loads without errors

---

## 🐛 Troubleshooting

### Error: DATABASE_URL is invalid

- Check your connection string format
- Make sure password doesn't have special characters (URL encode them)
- For Supabase, use **Connection Pooling** port (6543)

### Error: Clerk authentication failed

- Make sure you're using **Test Keys** not Production Keys
- Keys should start with `pk_test_` and `sk_test_`
- Clear browser cookies and cache

### Error: Cloudinary upload failed

- Verify all three Cloudinary values
- Check image size (free tier has limits)
- Make sure API Secret is correct

### Prisma Errors

```bash
# Reset Prisma
rm -rf node_modules/.prisma
npx prisma generate
npx prisma db push
```

### Port 3000 already in use

```bash
# Kill the process
taskkill /F /IM node.exe

# Or use a different port
npx next dev -p 3001
```

---

## 🎉 You're Ready!

Once everything is working:

1. **Create an account** on your app (click Sign Up)
2. **Create a post** (click नवीन पोस्ट बनवा)
3. **Upload an image** (try the image upload)
4. **Add hashtags** (comma separated)
5. **Test comments** (click comment button)
6. **Test likes & bookmarks**

---

## 📚 Quick Reference

| Service | URL | Purpose |
|---------|-----|---------|
| Supabase | https://supabase.com | Database |
| Neon | https://neon.tech | Database (alternative) |
| Clerk | https://clerk.com | Authentication |
| Cloudinary | https://cloudinary.com | Image Hosting |
| Vercel | https://vercel.com | Deployment |

---

## 🚀 Next Steps

Once running locally, you can:

1. **Deploy to Vercel** (free hosting)
2. **Add more features** (follow requests, messaging)
3. **Customize the design** (colors, fonts)
4. **Add more content** (sample posts, users)

---

**Need help?** Check the error message and refer to the troubleshooting section above.

**All the best!** 🎊
