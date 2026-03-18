# MarathiVerse - Demo Mode Setup

## 🎯 Quick Start (NO credentials needed!)

The app now works in **demo mode** without any external services. Just run:

```bash
npm run dev
```

Then open: **http://localhost:3000**

---

## ⚠️ Important: Clerk Credentials Required

For the app to work properly, you need valid Clerk credentials. Here's how to get them (it's free and takes 2 minutes):

### Step 1: Sign Up for Clerk (Free)

1. Go to **[https://clerk.com](https://clerk.com)**
2. Click **"Sign Up"** or **"Get Started"**
3. Sign up with GitHub, Google, or email

### Step 2: Create an Application

1. Click **"Create Application"**
2. Choose **"Use email/password + social"**
3. Name it: `MarathiVerse` (or anything you like)
4. Click **"Create"**

### Step 3: Get Your API Keys

1. In the Clerk dashboard, go to **"API Keys"** in the left sidebar
2. You'll see two keys:
   - **Publishable key** (starts with `pk_test_`)
   - **Secret key** (starts with `sk_test_`)

### Step 4: Update `.env` File

Open `.env` and replace these lines:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_YOUR_ACTUAL_KEY_HERE
CLERK_SECRET_KEY=sk_test_YOUR_ACTUAL_SECRET_KEY_HERE
```

**Important:** Remove the quotes around the keys!

### Step 5: Restart the Server

```bash
# Stop the server (Ctrl+C)
# Then restart
npm run dev
```

---

## 🎨 What You Get (Free Tier)

Clerk's free tier includes:
- ✅ 10,000 monthly active users
- ✅ Email/password authentication
- ✅ Social login (Google, GitHub, etc.)
- ✅ User management dashboard
- ✅ Pre-built UI components

**No credit card required!**

---

## 🚀 Without Clerk (Limited Demo)

If you don't want to set up Clerk, the app will show:
- ✅ Sample posts from the database
- ✅ Category filtering
- ✅ Search functionality
- ✅ Dark/light theme

But these features won't work:
- ❌ Creating posts
- ❌ Liking/commenting
- ❌ User profiles

---

## 📞 Need Help?

### "Publishable key not valid" error
- Make sure you copied the **exact** key from Clerk
- No quotes around the key in `.env`
- Make sure it starts with `pk_test_`

### "Secret key not found" error
- Check that `CLERK_SECRET_KEY` is in `.env`
- Should start with `sk_test_`
- Restart the server after changing `.env`

### Still having issues?
1. Delete `.next` folder: `rm -rf .next`
2. Restart: `npm run dev`

---

## 🎉 That's It!

Once you have valid Clerk keys, the app will work fully. Visit **http://localhost:3000** and enjoy!
