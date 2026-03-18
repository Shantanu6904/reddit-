# 🔐 Clerk Setup Guide for MarathiVerse

## Follow These Steps (5 minutes, 100% Free)

---

## Step 1: Go to Clerk Website

1. Open your browser
2. Go to: **https://clerk.com**
3. Click **"Sign Up"** button (top right corner)

---

## Step 2: Create Your Account

You can sign up with:
- **GitHub** (recommended - fastest)
- **Google**
- **Email**

Click one of these options and complete sign-up.

**No credit card required!** ✅

---

## Step 3: Create Your First Application

After signing in:

1. Click **"+ Create Application"** button
2. Choose **"Use email/password + social"** option
3. Name your application: `MarathiVerse` (or any name)
4. Click **"Create Application"**

---

## Step 4: Configure Authentication

On the setup page:

1. **Enable Email/Password**: ✅ Check this
2. **Enable Social Connections**: 
   - ✅ Google (recommended)
   - ✅ GitHub (optional)
3. Click **"Continue"**

---

## Step 5: Get Your API Keys

This is the important part!

1. In the left sidebar, click **"API Keys"**
2. You'll see two keys:

   ```
   Publishable key: pk_test_xxxxxxxxxxxxxxxxxxxxx
   Secret key: sk_test_xxxxxxxxxxxxxxxxxxxxx
   ```

3. **Copy both keys** (click the copy icon next to each)

---

## Step 6: Add Keys to Your Project

1. Open your project folder: `C:\Users\HP\Downloads\viral`
2. Open the file: `.env` (use Notepad or VS Code)
3. Replace these lines:

```env
# Replace these with your actual keys from Clerk:
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_YOUR_KEY_HERE
CLERK_SECRET_KEY=sk_test_YOUR_KEY_HERE
```

**Example** (your keys will be different):
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY3ODkw
CLERK_SECRET_KEY=sk_test_YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXoxMjM0NTY3ODkw
```

**⚠️ Important:**
- No quotes around the keys
- Don't add spaces before/after the `=`
- Save the file after editing

---

## Step 7: Configure Clerk URLs (Optional)

In the same `.env` file, these are already set correctly:

```env
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/"
```

No changes needed here! ✅

---

## Step 8: Restart Your Server

1. In your terminal, press **Ctrl + C** to stop the server
2. Run again:

```bash
npm run dev
```

---

## Step 9: Test It!

1. Open browser: **http://localhost:3000**
2. Click **"साइन इन"** button (top right)
3. You should see the Clerk sign-in page!
4. Sign up with your email or Google account
5. After signing in, you'll see your profile picture

---

## Step 10: Enable Webhooks (Optional - for auto user sync)

This makes user creation automatic:

1. In Clerk dashboard, go to **"Webhooks"** (left sidebar)
2. Click **"+ Add Endpoint"**
3. **Endpoint URL**: `http://localhost:3000/api/webhooks/clerk`
4. **Select events**:
   - ✅ `user.created`
   - ✅ `user.updated`
   - ✅ `user.deleted`
5. Click **"Create"**
6. Copy the **Signing Secret**
7. Add to `.env`:

```env
CLERK_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxx
```

8. Restart server

---

## ✅ Verify Setup

After completing all steps:

1. **Visit**: http://localhost:3000
2. **Click**: "साइन इन" button
3. **Sign up** with email/Google
4. **Create a post** by clicking "पोस्ट करा"
5. **Like** and **comment** on posts

If all this works, **congratulations!** 🎉

---

## 🐛 Troubleshooting

### "Publishable key not valid"
- Make sure you copied the **exact** key (no extra spaces)
- Check it starts with `pk_test_`
- Restart the server after changing `.env`
- Delete `.next` folder and restart: `rm -rf .next && npm run dev`

### "Secret key not found"
- Verify `CLERK_SECRET_KEY` is in `.env`
- Should start with `sk_test_`
- No quotes around the value

### Sign-in page shows errors
- Check both keys are correct
- Make sure `.env` file is saved
- Clear browser cache and try again

### Can't find API Keys in Clerk
- Make sure you're in the correct application
- Go to dashboard → select your app → API Keys
- Keys are at the top of the page

---

## 📚 Additional Resources

- **Clerk Dashboard**: https://dashboard.clerk.com
- **Clerk Docs**: https://clerk.com/docs
- **Next.js Integration**: https://clerk.com/docs/quickstart/nextjs
- **Discord Community**: https://clerk.com/discord

---

## 🎉 You're Done!

Once Clerk is set up, you can:
- ✅ Sign up / Sign in
- ✅ Create posts
- ✅ Like and comment
- ✅ Follow users
- ✅ Get notifications
- ✅ Upload images (with Cloudinary)

**Enjoy MarathiVerse!** 🌟
