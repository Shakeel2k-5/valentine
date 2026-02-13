# 💍 To My Future Wife

A beautiful, elegant Valentine's Day website dedicated to celebrating love and commitment.

## 🌟 Features

- **Elegant Design**: Modern luxury aesthetic with black, gold, and burgundy color palette
- **Smooth Animations**: Scroll-triggered reveals, parallax effects, and micro-animations
- **Live Countdown**: Real-time countdown to your wedding day
- **Spotify Integration**: Direct link to your shared playlist
- **Confetti Effect**: Celebratory animation on the final section
- **Mobile-First**: Fully responsive design optimized for all devices
- **Performance Optimized**: Fast loading times and smooth interactions

## 🚀 Deployment to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it whatever you like (e.g., `to-my-future-wife`)
3. Make it **private** if you want to keep it personal
4. Don't initialize with README (we already have one)

### Step 2: Push Your Code

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial commit: To My Future Wife website"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings**
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select **main** branch
5. Click **Save**
6. Your site will be published at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

## ⚙️ Customization

### Update Wedding Date

Edit `script.js` line 6:

```javascript
const weddingDate = new Date(2026, 5, 14, 18, 0, 0); // June 14, 2026, 6:00 PM
// Format: new Date(YEAR, MONTH-1, DAY, HOUR, MINUTE, SECOND)
// Note: Month is 0-indexed (0 = January, 11 = December)
```

### Update Spotify Playlist

Edit `index.html` line 157 to change the playlist URL:

```html
<a href="YOUR-SPOTIFY-PLAYLIST-URL" ...>
```

### Customize Content

All text content is in `index.html`. Feel free to:
- Modify the reasons in "Why I Choose You" section
- Add/edit promises in "My Promises to You" section
- Update future plans in "Our Future" section
- Change the final message and signature

### Adjust Colors

Edit CSS variables in `styles.css` (lines 6-10):

```css
--color-black: #0a0a0a;
--color-gold: #d4af37;
--color-burgundy: #800020;
--color-cream: #f5f5f0;
```

## 📱 Testing Locally

Simply open `index.html` in your web browser:

```bash
# On Linux/Mac
open index.html

# Or use a local server (recommended)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

## 🎨 Design Features

- **Typography**: Cormorant Garamond (serif), Great Vibes (script), Montserrat (sans-serif)
- **Color Palette**: Modern Luxury theme with black, gold, and burgundy
- **Animations**: Fade-in, slide-up, parallax, hover effects, and confetti
- **Responsive**: Optimized for mobile, tablet, and desktop

## 📋 Browser Compatibility

- ✅ Chrome (Desktop & Mobile)
- ✅ Safari (Desktop & Mobile)
- ✅ Firefox
- ✅ Edge

## 💝 Special Features

1. **Scroll Reveal**: Elements fade in as you scroll
2. **Parallax Hero**: Background moves at different speed
3. **Sparkle Effect**: Subtle sparkles follow your mouse on hero and final sections
4. **Confetti Animation**: Celebratory confetti on the final section
5. **Smooth Transitions**: All interactions are buttery smooth
6. **Accessibility**: Respects `prefers-reduced-motion` for users who need it

## 📄 License

This is a personal project. Feel free to use it as inspiration for your own romantic gesture! ❤️

---

**Made with love** 💕
