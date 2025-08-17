# Anime4K FX - Real-time Anime Video Enhancement

A browser extension that provides real-time anime video enhancement using the Anime4K algorithm with extra enhancements.

## 🎯 Features

- **Real-time video upscaling** using Anime4K algorithm
- **7 power levels** for different enhancement intensities
- **FPS counter** to monitor performance
- **Site-specific activation** for supported anime streaming sites
- **Keyboard shortcuts** for quick control
- **Privacy-focused** with local processing

## 🚀 Installation

### From Source
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/anime4k-fx.git
   cd anime4k-fx
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Load the extension in your browser:
   - **Chrome/Edge**: Go to `chrome://extensions/`, enable "Developer mode", click "Load unpacked", and select the project folder
   - **Firefox**: Go to `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on", and select the `manifest.json` file

## 🎮 Usage

### Basic Controls
- **Alt+Shift+Q**: Enable Anime4K upscaling
- **Alt+Shift+W**: Disable Anime4K upscaling
- **Alt+Shift+1**: Reduce power level
- **Alt+Shift+2**: Increase power level

### Power Levels
1. **Level 1**: Anime4kRestoreS (Light restoration)
2. **Level 2**: Anime4kRestoreS + Anime4kUpscaleS (Light enhancement)
3. **Level 3**: Anime4kUpscaleS + Anime4kRestoreS (Balanced)
4. **Level 4**: Double pass light enhancement
5. **Level 5**: Medium enhancement (Anime4kRestoreM + Anime4kUpscaleM)
6. **Level 6**: Large enhancement (Anime4kRestoreL + Anime4kUpscaleL)
7. **Level 7**: Very Large enhancement (Anime4kRestoreVL + Anime4kUpscaleVL)

### Supported Sites
- gojo.wtf
- vimeo.com
- www.bilibili.com
- hianime.to
- And more (configurable in options)

## ⚙️ Configuration

1. Click the extension icon in your toolbar
2. Go to "Options" to configure:
   - Enable/disable FPS counter
   - Add/remove supported websites
   - Set default power level

## 🔧 Development

### Project Structure
```
├── manifest.json          # Extension manifest
├── popup.html            # Extension popup interface
├── options.html          # Options page
├── welcome.html          # Welcome page
├── support.html          # Support page
├── privacy.html          # Privacy policy
├── styles.css            # Global styles
├── js/                   # JavaScript files
│   ├── background.js     # Background script
│   ├── content_script.js # Content script
│   ├── popup.js         # Popup logic
│   ├── options.js       # Options logic
│   └── welcome.js       # Welcome page logic
└── icons/               # Extension icons
    ├── on/              # Active state icons
    └── off/             # Inactive state icons
```

### Building
This extension uses vanilla JavaScript and doesn't require a build process. Simply load the extension directory in your browser's developer mode.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🐛 Issues

If you encounter any issues or have suggestions, please [open an issue](https://github.com/yourusername/anime4k-fx/issues) on GitHub.

## 📄 Privacy

This extension processes video locally in your browser and does not send any data to external servers. See [privacy.html](privacy.html) for more details.

---

**Note**: Remember to re-enable the upscaler for each new video session and check the FPS counter to confirm activation! 