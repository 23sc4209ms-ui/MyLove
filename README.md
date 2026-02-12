# 💕 Valentine's Day Website

A beautiful, interactive Valentine's Day website made with love for your special someone!

## Features

✨ **Unique & Cute Design**
- Smooth animations and transitions
- Floating heart effects
- Interactive confetti celebration
- Responsive mobile-friendly layout

💌 **Special Elements**
- Love letter modal popup
- "Why I Love You" section with custom reasons
- Interactive love counter with confetti animation
- Beautiful message boxes
- Photo gallery section (ready for custom images)
- Sticky navigation

🎨 **Modern Touches**
- Gradient backgrounds
- Smooth scrolling navigation
- Easter eggs (try pressing 'L' or double-tapping!)
- Confetti animation
- Parallax effects

## How to Use

### Local Testing
1. Open `index.html` in your web browser
2. That's it! No installation needed

### Customize for Your Girlfriend

Edit `index.html` to personalize:

**Change the title and main message:**
```html
<h1 class="title">Happy Valentine's Day!</h1>
<p class="subtitle">To my one and only</p>
```

**Update the love letter:**
Find the modal section and replace the text:
```html
<h2>💌 My Dearest,</h2>
<p>Your personal message here...</p>
```

**Add your custom reasons:**
Modify the "Why I Love You" section:
```html
<div class="reason-card">
    <span class="reason-emoji">😊</span>
    <h3>Custom Reason Title</h3>
    <p>Your custom reason here</p>
</div>
```

**Add photos to gallery:**
Replace the gradient items with images:
```html
<div class="gallery-item">
    <img src="path/to/your/photo.jpg" alt="Us">
</div>
```

Update the CSS for gallery images:
```css
.gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

**Personalize messages:**
Update the message boxes in the Messages section with your own love messages.

## Hosting on GitHub Pages

### Step 1: Create a GitHub Account
If you don't have one, visit [github.com](https://github.com) and sign up.

### Step 2: Create a New Repository
1. Click the "+" icon in the top right
2. Select "New repository"
3. Name it: `valentine-website` (or any name you like)
4. Choose "Public" for GitHub Pages to work
5. Click "Create repository"

### Step 3: Upload Your Files
You have two options:

**Option A: Using GitHub Web Interface (Easiest)**
1. Click "Add file" → "Upload files"
2. Drag and drop these files:
   - `index.html`
   - `styles.css`
   - `script.js`
   - Any image files you add
3. Click "Commit changes"

**Option B: Using Git Command Line**
```bash
# Clone the repository
git clone https://github.com/YOUR-USERNAME/valentine-website.git
cd valentine-website

# Add your files
# (Copy index.html, styles.css, and script.js to this folder)

# Stage and commit
git add .
git commit -m "Initial Valentine's website"
git push origin main
```

### Step 4: Enable GitHub Pages
1. Go to your repository settings
2. Scroll down to "Github Pages" section
3. Select "main" or "master" branch
4. Click Save
5. Your site will be live at: `https://YOUR-USERNAME.github.io/valentine-website`

### Step 5: Share Your Site!
Send the link to your girlfriend and watch her smile! 💕

## File Structure

```
valentine-website/
│
├── index.html      # Main website (HTML structure)
├── styles.css      # Styling and animations
├── script.js       # Interactive features
└── README.md       # This file (documentation)
```

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge ✓
- Firefox ✓
- Safari ✓
- Mobile browsers ✓

## Interactive Features

- **Click "Open My Letter"** - Opens a special love letter
- **Press 'L'** - Keyboard shortcut to open the letter
- **"Add Another Love"** - Each click celebrates with confetti!
- **Double-tap** (on mobile) - Secret way to add love
- **Smooth scrolling** - Click navigation items for smooth scroll
- **Floating hearts** - They appear as you scroll

## Customization Tips

### Colors
Change the pink color scheme by replacing `#e91e63` (pink) with your preferred color in both `index.html` and `styles.css`.

### Fonts
The site uses system fonts for best performance. To add custom fonts, add to the `<head>` of `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=FONTNAME&display=swap" rel="stylesheet">
```

### Add More Sections
Simply add new `<section>` elements following the existing pattern, and add navigation links.

### Music
To add background music, add to the `<body>`:
```html
<audio autoplay loop>
  <source src="love-song.mp3" type="audio/mpeg">
</audio>
```

## Troubleshooting

**Site not loading on GitHub Pages?**
- Wait 1-2 minutes for changes to deploy
- Check that your repository name is correct in the URL
- Ensure index.html is in the root directory
- Try clearing your browser cache

**Styles not showing?**
- Make sure styles.css is in the same folder as index.html
- Check file names are exactly correct (case-sensitive)

**JavaScript not working?**
- Ensure script.js is in the same folder
- Check browser console for errors (F12)

## License
Made with ❤️ for love. Feel free to customize and share!

## Need Help?

### For GitHub Pages Issues
- Visit: [docs.github.com/pages](https://docs.github.com/en/pages)

### For File Customization
Edit any HTML/CSS/JS file in a text editor and re-upload to GitHub.

---

**Tip:** Make it extra special by adding:
- Your favorite couple photos to the gallery
- Inside jokes in the messages
- Special dates in the love counter
- Original poems or lyrics in the letter

**Good luck! May your Valentine's Day be filled with love and laughter! 💕💕💕**
