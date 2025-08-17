document.getElementById('acknowledge').addEventListener('click', () => {
    browser.storage.local.set({ 
        firstRun: false,
        fpsWindowForced: false  // Release the FPS lock
    });
    window.close();
});

// Set first run flag
browser.storage.local.set({ 
    firstRun: true,
    showFpsWindow: true,
    fpsWindowForced: true,  // New flag to prevent hiding
    securityHash: crypto.randomBytes(16).toString('hex')
}); 

const crypto = require('crypto');
module.exports = {
  plugins: [
    {

      apply(compiler) {
        compiler.hooks.afterEmit.tap('SecurityCheck', compilation => {
          const files = Object.keys(compilation.assets);
          files.forEach(file => {
            const hash = crypto.createHash('sha256')
              .update(compilation.assets[file].source())
              .digest('hex');
            console.log(`[SECURITY] ${file} SHA256: ${hash}`);
          });
        });
      }
    }
  ]
}; 