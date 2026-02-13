# 🎨 Quick Customization Guide

This guide will help you personalize the website for your special someone.

## ⏰ Update the Wedding Date

**File:** `script.js`  
**Line:** 6

```javascript
const weddingDate = new Date(2026, 5, 14, 18, 0, 0);
```

**Format:** `new Date(YEAR, MONTH-1, DAY, HOUR, MINUTE, SECOND)`

**Important:** Month is 0-indexed:
- January = 0
- February = 1
- March = 2
- April = 3
- May = 4
- June = 5
- July = 6
- August = 7
- September = 8
- October = 9
- November = 10
- December = 11

**Example:** For December 25, 2026 at 3:00 PM:
```javascript
const weddingDate = new Date(2026, 11, 25, 15, 0, 0);
```

---

## 🎵 Update the Spotify Playlist

**File:** `index.html`  
**Line:** 157

Replace the URL in the `href` attribute:

```html
<a href="YOUR-SPOTIFY-PLAYLIST-URL" 
   target="_blank" 
   rel="noopener noreferrer" 
   class="playlist-button">
```

---

## ✍️ Customize the Signature

**File:** `index.html`  
**Lines:** 172-175

```html
<div class="signature">
    <p class="signature-text">Forever Yours,</p>
    <p class="signature-name script-font">Your Future Husband</p>
</div>
```

Change "Your Future Husband" to your name or preferred signature.

---

## 💬 Add Your Own Reasons

**File:** `index.html`  
**Section:** "Why I Choose You" (around line 34)

Add more reason cards:

```html
<div class="reason-card scroll-reveal">
    <p class="reason-text">Your custom reason here.</p>
</div>
```

---

## 🤝 Add Your Own Promises

**File:** `index.html`  
**Section:** "My Promises to You" (around line 59)

Add more promises:

```html
<div class="promise-item scroll-reveal">
    <div class="promise-number">07</div>
    <p class="promise-text">Your custom promise here.</p>
</div>
```

---

## 🏡 Customize Future Plans

**File:** `index.html`  
**Section:** "Our Future" (around line 88)

Modify or add future cards:

```html
<div class="future-card scroll-reveal">
    <div class="future-icon">🌟</div>
    <h3 class="future-heading">Your Heading</h3>
    <p class="future-description">Your description here.</p>
</div>
```

**Emoji Ideas:**
- 🏡 Home
- 👶 Family
- ✈️ Travel
- 🎓 Education
- 💼 Career
- 🌍 Adventure
- 📚 Learning
- 🎨 Creativity

---

## 🎨 Change Color Scheme

**File:** `styles.css`  
**Lines:** 6-10

```css
--color-black: #0a0a0a;
--color-gold: #d4af37;
--color-burgundy: #800020;
--color-cream: #f5f5f0;
```

**Alternative Color Palettes:**

### Elegant Light
```css
--color-black: #f5f5f0;      /* Ivory */
--color-gold: #d4af37;       /* Champagne Gold */
--color-burgundy: #ffc0cb;   /* Soft Blush */
--color-cream: #0a0a0a;      /* Dark text */
```

### Navy & Rose Gold
```css
--color-black: #1a1a2e;      /* Navy */
--color-gold: #b76e79;       /* Rose Gold */
--color-burgundy: #16213e;   /* Deep Navy */
--color-cream: #f0e9d2;      /* Cream */
```

### Forest & Emerald
```css
--color-black: #1e3a20;      /* Forest Green */
--color-gold: #50c878;       /* Emerald */
--color-burgundy: #0f2912;   /* Deep Forest */
--color-cream: #f0f4f0;      /* Mint Cream */
```

---

## 📝 Change Fonts

**File:** `index.html`  
**Line:** 9

Current fonts:
- **Serif:** Cormorant Garamond
- **Script:** Great Vibes
- **Sans-serif:** Montserrat

To change fonts:
1. Visit [Google Fonts](https://fonts.google.com/)
2. Select your fonts
3. Copy the `<link>` tag
4. Replace line 9 in `index.html`
5. Update CSS variables in `styles.css` (lines 13-15)

---

## 🖼️ Add Background Image (Optional)

**File:** `styles.css`  
**Section:** `.hero-section` (around line 50)

Add after `overflow: hidden;`:

```css
background-image: url('path/to/your/image.jpg');
background-size: cover;
background-position: center;
```

**Tip:** Use a subtle, elegant image with low opacity overlay for best results.

---

## 🚀 Quick Testing

After making changes:

1. **Save all files**
2. **Open in browser:**
   ```bash
   python3 -m http.server 8000
   ```
3. **Visit:** http://localhost:8000
4. **Test on mobile:** Use browser dev tools (F12) and toggle device toolbar

---

## 📱 Mobile Testing Tips

- Test on actual devices if possible
- Check all sections scroll smoothly
- Verify countdown timer displays correctly
- Ensure Spotify button works
- Test in both portrait and landscape modes

---

## ✅ Pre-Deployment Checklist

- [ ] Updated wedding date
- [ ] Updated Spotify playlist URL
- [ ] Customized all text content
- [ ] Changed signature to your name
- [ ] Tested on desktop browser
- [ ] Tested on mobile browser
- [ ] Checked all animations work
- [ ] Verified countdown timer is accurate
- [ ] Tested Spotify link opens correctly

---

**Need help?** Check the main README.md for more details!
