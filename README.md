# Memify - Chrome Extension 🎭

<div align="center">

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![Manifest](https://img.shields.io/badge/manifest-v3-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

**Transform your day with hilarious memes - stress relief at your fingertips!**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Contributing](#-contributing) • [Changelog](CHANGELOG.md)

</div>

---

## 📖 About

Memify is a modern Chrome extension that brings joy to your browsing experience by delivering fresh, hilarious memes from Reddit right to your browser. Whether you need a quick laugh during work or want to save your favorite memes, Memify has got you covered!

### 🎯 What's New in 2.0.0

This is a **complete rewrite** from the ground up! The extension was completely broken and outdated - now it's a modern, feature-rich meme viewer.

**Major Improvements:**
- ✅ Upgraded to Manifest V3 (Chrome's latest standard)
- ✅ Fixed broken API (switched to working endpoint)
- ✅ Added dark mode, favorites, sharing, and more
- ✅ Premium UI with modern design and animations
- ✅ Optimized layout with no scrolling needed
- ✅ Click-to-enlarge lightbox for better viewing

[📋 Read Full Changelog](CHANGELOG.md)

---

## ✨ Features

### 🖼️ **Click-to-Enlarge Lightbox**
Click any meme to view it in beautiful full-screen mode with dark backdrop

### 🌙 **Dark Mode**
Toggle between light and dark themes with persistent settings

### ❤️ **Favorites System**
- Save unlimited favorite memes
- Icon with badge counter
- Grid view of saved memes
- One-click to view or delete

### 📤 **Easy Sharing**
Share memes via Web Share API or copy link to clipboard

### 🎯 **Category Filtering**
Choose from 5 subreddit categories:
- Random Memes
- Dank Memes
- Wholesome Memes
- Me IRL
- Funny

### ⚡ **Modern UI/UX**
- Premium gradient backgrounds
- Glassmorphism effects
- Smooth animations
- No-scroll layout (everything fits perfectly)
- Fast loading with beautiful spinner
- Proper error handling

### 📱 **Responsive Design**
Optimized 450x600px popup that looks great and fits everything without scrolling

---

## 🚀 Installation

### From Source (Developer Mode)

1. **Download the Extension**
   ```bash
   git clone https://github.com/mayhsundar/memify-chrome-extension.git
   # or download and extract the ZIP file
   ```

2. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Or Menu → Extensions → Manage Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

4. **Load the Extension**
   - Click "Load unpacked"
   - Select the extension folder containing `manifest.json`

5. **Start Using! 🎉**
   - Click the Memify icon in your Chrome toolbar
   - Enjoy unlimited memes!

### From Chrome Web Store *(Coming Soon)*

The extension will be available on the Chrome Web Store soon!

---

## 💡 Usage

### Getting Memes
- Click the extension icon to see a random meme
- Click **"New Meme"** button to fetch another
- Select different **categories** from the dropdown

### Managing Favorites
- Click the **heart icon** to save a meme to favorites
- Click the **heart icon in header** to view all favorites
- Click any favorite to view it again
- Hover and click **×** to remove from favorites

### Viewing Enlarged Images
- **Click any meme image** to open it in full-screen lightbox
- Click **close button** or **outside the image** to exit
- Perfect for viewing meme details!

### Dark Mode
- Click the **moon/sun icon** in the header to toggle
- Your preference is automatically saved

### Sharing
- Click the **share icon** to share the current meme
- Uses native share menu on supported devices
- Auto-copies link to clipboard otherwise

---

## 🛠️ Technical Details

### Built With
- **Manifest V3** - Latest Chrome extension standard
- **Vanilla JavaScript** - No dependencies, pure performance
- **CSS Variables** - Dynamic theming system
- **Chrome Storage API** - Persistent local storage
- **Meme API** - Powered by [meme-api.com](https://meme-api.com)
- **Font Awesome 6.5.1** - Modern icon system
- **Google Fonts (Poppins)** - Premium typography

### Permissions
- `storage` - Save favorites and user preferences locally
- `host_permissions` - Fetch memes from meme-api.com

### File Structure
```
memify/
├── manifest.json           # Extension configuration (Manifest V3)
├── layout/
│   └── meme.html          # Popup interface
├── scripts/
│   └── scripts.js         # Core functionality
├── style/
│   └── style.css          # Modern styling  
├── resources/
│   ├── logo.png           # Extension icon
│   └── laughterLoading.gif # Loading animation
├── README.md              # This file
├── CHANGELOG.md           # Version history
├── LICENSE                # MIT License
└── CONTRIBUTING.md        # Contribution guidelines
```

---

## 🎨 Screenshots

*(Add screenshots here after taking some)*

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) first.

### Ways to Contribute
- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🔧 Submit pull requests

### Development Setup
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Meme API](https://meme-api.com) - For providing the meme data
- Reddit communities - For the amazing memes
- [Font Awesome](https://fontawesome.com) - For the beautiful icons
- [Google Fonts](https://fonts.google.com) - For the Poppins typeface

---

## 📧 Support

If you encounter any issues or have suggestions:

1. Check existing [GitHub Issues](https://github.com/mayhsundar/memify-chrome-extension/issues)
2. Create a new issue with details
3. Try disabling and re-enabling the extension
4. Reload the extension from `chrome://extensions/`

---

## 🗺️ Roadmap

Future features we're considering:

- 🔍 Search memes by keyword
- ⭐ Rating system for memes
- 📥 Download memes locally
- 🎨 Custom color themes
- ⌨️ Keyboard shortcuts
- 📊 Statistics dashboard
- 🔗 Direct social media sharing
- 🌐 Multi-language support

---

<div align="center">

**Made with ❤️ and lots of laughter 😂**

**Enjoy your stress-free browsing! 🎉**

[⬆ Back to Top](#memify---chrome-extension-)

</div>
