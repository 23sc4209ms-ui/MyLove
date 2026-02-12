# 💕 Valentine's Website - Quick Customization Guide

## Files Overview

- **index.html** - Main website content and structure
- **styles.css** - All styling and animations
- **script.js** - Interactive features (confetti, modals, etc.)
- **README.md** - Full documentation
- **SETUP.html** - Step-by-step GitHub Pages setup

## Quick Edits (Most Important)

### 1. Main Title & Subtitle
Find these lines in `index.html`:
```html
<h1 class="title">Happy Valentine's Day!</h1>
<p class="subtitle">To my one and only</p>
```
Change to your personalized message.

### 2. Love Letter Content
Find the modal section:
```html
<h2>💌 My Dearest,</h2>
<p>
    On this special day, I want you to know...
</p>
```
Replace with your personal letter.

### 3. Why I Love You - 6 Reasons
Each reason card looks like this:
```html
<div class="reason-card">
    <span class="reason-emoji">😊</span>
    <h3>Your Smile</h3>
    <p>Makes even my worst days instantly better</p>
</div>
```
Update the emoji, title, and description for each reason.

### 4. Love Messages - Update These 4
Find the messages section:
```html
<div class="message-box">
    <p class="message-text">"Your message here"</p>
    <span class="message-time">💕</span>
</div>
```
Change the quoted text to your own love messages.

### 5. Change Colors
Search for `#e91e63` (the pink color) in `styles.css` and replace with:
- Red: `#ff0000`
- Purple: `#9c27b0`
- Blue: `#2196F3`
- Red Rose: `#dc143c`

Or use any hex color code!

## Adding Photos to Gallery

Replace this placeholder:
```html
<div class="gallery-item" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
    <span class="emoji">📸</span>
    <p>Add Your Photos Here</p>
</div>
```

With this:
```html
<div class="gallery-item">
    <img src="photo1.jpg" alt="Us" style="width: 100%; height: 100%; object-fit: cover; border-radius: 20px;">
</div>
```

Then add these photos to your GitHub repository!

## Features Explained

### Interactive Elements
- **"Open My Letter"** - Opens a beautiful modal with your personal message
- **"Add Another Love"** - Each click adds to the counter and creates confetti
- **Smooth Navigation** - Click menu items to smoothly scroll to sections
- **Keyboard Shortcut** - Press 'L' to open the letter
- **Double Tap** - On mobile, double tap adds love

### Animations
- Floating hearts in hero section
- Reason cards appear on scroll
- Smooth page transitions
- Confetti celebration effect
- Parallax scrolling effect

## Mobile Responsive

The website automatically adapts to:
- Desktop computers 🖥️
- Tablets 📱
- Mobile phones 📱

No additional changes needed!

## Hosting Steps Summary

1. Create GitHub account at github.com
2. Create new public repository
3. Upload 3 files: index.html, styles.css, script.js
4. Enable GitHub Pages in Settings
5. Share the link: https://YOUR-USERNAME.github.io/valentine-website

See SETUP.html for detailed instructions!

## File Size Note
- Total size: ~50KB (super lightweight!)
- No external dependencies needed
- Works completely offline if downloaded
- Compatible with all modern browsers

## Common Questions

**Q: Can I add music?**
A: Yes! Add this to the body:
```html
<audio autoplay loop>
  <source src="song.mp3" type="audio/mpeg">
</audio>
```

**Q: Can I change fonts?**
A: Yes! Add to the head section:
```html
<link href="https://fonts.googleapis.com/css2?family=Pacifico&display=swap" rel="stylesheet">
```

**Q: How do I add more sections?**
A: Copy existing sections and modify them. Add navigation links for smooth scrolling.

**Q: Can I use GIFs instead of static images?**
A: Yes! Use .gif files the same way as images.

**Q: Will it work on all devices?**
A: Yes! It's fully responsive and works on phones, tablets, and computers.

**Q: Can I upload videos?**
A: Yes! Use HTML video tags, but keep files small for GitHub hosting.

## Final Touches

- ✅ Personalize all text
- ✅ Add your couple photos
- ✅ Choose your favorite color scheme
- ✅ Add custom reasons & messages
- ✅ Write your personal love letter
- ✅ Test on mobile phone
- ✅ Share with your girlfriend
- ✅ Watch her face light up! 💕

---

**Remember:** The most important part is that it comes from your heart! 
Make it personal, make it unique, make it YOUR love story.

Happy Valentine's Day! 💕💕💕
