# MarathiVerse - Modern Marathi Literature & Art Social Platform

## Overview
MarathiVerse is a beautiful, responsive social media web app frontend designed specifically for Marathi literature and art enthusiasts. It combines the visual appeal of Instagram with Reddit's community-focused features.

## Features

### 1. **Responsive Design**
- Mobile-first approach with full responsiveness
- Beautiful dark/light mode toggle for comfortable reading
- Optimized for all device sizes (mobile, tablet, desktop)

### 2. **Navigation & Header**
- **Navbar**: Sticky top navigation with:
  - MarathiVerse logo (म) with gradient
  - Create post button
  - Notifications bell with indicator
  - Theme toggle (dark/light mode)
  - Profile link
  - Mobile hamburger menu

### 3. **Category System**
- **Left Sidebar** (desktop): Display categories:
  - कविता (Poetry)
  - कथा (Stories)
  - कला (Art)
- Quick filter by category
- Trending section with popular hashtags
- About section describing the platform

### 4. **Post Feed**
- **Scrollable feed** with multiple post types
- **Post Cards** featuring:
  - Author avatar, name, and handle
  - Category badge (color-coded)
  - Post title and content preview
  - Featured image (when available)
  - Like/Comment/Share buttons
  - Engagement statistics (likes, comments, shares)
  - Timestamps
- **Interactive buttons**:
  - Heart button for liking (toggles with color change)
  - Comment button
  - Share button
- **Toast notifications** for user actions

### 5. **Create Post Modal**
- Full-screen modal for composing new posts
- User info display (current user's avatar & name)
- Category selection (कविता, कथा, कला)
- Title input field
- Content textarea with character counter
- Image upload placeholder
- Submit and cancel buttons
- Success toast notification

### 6. **User Profile Page**
- **Profile Header**:
  - Cover image (gradient background)
  - Large circular avatar
  - User name and handle
  - Bio section
  - Edit profile button
- **Stats Section**:
  - Total posts count
  - Followers count
  - Following count
- **Contact Information**:
  - Email
  - Location
  - Website
- **Tab Navigation**:
  - All Posts (active)
  - Favorites
  - Commented
- **User Posts Grid**: Display of user's posts

### 7. **Theme System**
- **Color Palette**:
  - **Primary**: Saffron (cultural brand color) - `oklch(0.6 0.22 41)`
  - **Secondary**: Indian Green - `oklch(0.45 0.15 142)`
  - **Neutrals**: Warm whites, grays, and dark backgrounds
- **Dark Mode**: Optimized colors for low-light reading
- **Light Mode**: Clean, bright interface for daytime use

### 8. **Typography**
- **Marathi Text**: Noto Sans Devanagari font
- **Headers**: Bold, clear hierarchy
- **Body Text**: Readable line-height (1.4-1.6)
- **All Marathi UI text** properly styled with `font-devanagari` class

### 9. **Cultural Design**
- Marathi language throughout UI (all buttons, labels, placeholders)
- Saffron and green color scheme representing Indian culture
- Traditional cultural imagery support for posts
- Support for Marathi literature, poetry, stories, and digital art

## File Structure

```
/app
  /profile
    page.tsx           # User profile page with stats and posts
  page.tsx             # Main feed page
  layout.tsx           # Root layout with theme provider
  globals.css          # Global styles and design tokens

/components
  navbar.tsx           # Top navigation bar
  category-sidebar.tsx # Left sidebar with categories
  post-card.tsx        # Individual post component
  post-feed.tsx        # Feed container
  create-post-modal.tsx # New post creation modal
  theme-toggle.tsx     # Dark/light mode toggle

/lib
  mockData.ts          # Sample data for posts, users, and categories

/public
  [Images and assets]
```

## Color System (Design Tokens)

### Light Mode
- Background: `oklch(0.98 0 0)` - Off-white
- Foreground: `oklch(0.15 0 0)` - Dark text
- Primary: `oklch(0.6 0.22 41)` - Saffron
- Secondary: `oklch(0.45 0.15 142)` - Indian Green
- Muted: `oklch(0.92 0 0)` - Light gray
- Card: `oklch(1 0 0)` - Pure white

### Dark Mode
- Background: `oklch(0.12 0 0)` - Very dark
- Foreground: `oklch(0.95 0 0)` - Light text
- Primary: `oklch(0.68 0.2 41)` - Bright saffron
- Secondary: `oklch(0.55 0.12 142)` - Bright green
- Card: `oklch(0.18 0 0)` - Dark card

## How to Use

### Browsing Posts
1. View the scrollable post feed in the center
2. Filter by category using the left sidebar
3. Click heart icon to like posts
4. View post details including author, category, and engagement

### Creating Posts
1. Click "पोस्ट करा" (Create Post) button in navbar or main feed
2. Select a category (कविता/कथा/कला)
3. Add title and content
4. Optionally upload an image
5. Click "पोस्ट करा" to publish

### Viewing Profile
1. Click "माझा प्रोफाइल" in navbar
2. View profile stats (posts, followers, following)
3. See all user posts
4. Contact information available

### Theme Toggle
- Click sun/moon icon in navbar to switch between dark/light mode
- Preference persists across sessions (via next-themes)

## Technology Stack

- **Framework**: Next.js 16 with App Router
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: Lucide React
- **Images**: Next.js Image component with optimization
- **Theme Management**: next-themes for dark/light mode
- **Data**: Mock data for frontend-only demonstration

## Marathi Content Examples

### Categories (श्रेणी)
- **कविता** (Kavita) - Poetry
- **कथा** (Katha) - Stories
- **कला** (Kala) - Art

### Sample Posts Include
- Traditional Marathi poetry
- Contemporary stories
- Digital and traditional artwork
- Cultural narratives

## Responsive Breakpoints

- **Mobile**: < 640px (full-width layout)
- **Tablet**: 640px - 1024px (sidebar hidden)
- **Desktop**: > 1024px (full layout with sidebars)
- **Large Desktop**: > 1280px (balanced three-column layout)

## Future Enhancements (For Backend Integration)

When moving from frontend to full-stack:
- User authentication and authorization
- Real post storage in database
- Comment functionality
- Direct messaging between users
- User following system
- Search and advanced filtering
- Real-time notifications
- Post analytics and insights
- User recommendations

## Cultural Notes

MarathiVerse celebrates:
- Marathi literature tradition
- Contemporary digital art
- Regional storytelling
- Cultural expression through poetry and visual arts
- Community of Marathi speakers and enthusiasts

## License

Frontend-only demonstration platform. Built with ❤️ for Marathi cultural preservation and promotion.
