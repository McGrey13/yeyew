// Simple script to generate PWA icons
// Run with: node generate-icons.js

const fs = require('fs');
const path = require('path');

// Create a simple colored square PNG
// This is a minimal valid PNG with a solid color
function createSolidColorPNG(width, height, color, filename) {
  // PNG file structure for a solid color image
  // This creates a valid PNG file
  
  const filePath = path.join(__dirname, filename);
  
  // For a simple solution, we'll create a data URL and convert it
  // But since we're in Node.js, let's create a proper PNG using a different method
  
  // Create a simple SVG first, then we can convert or use a library
  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
        <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
      </linearGradient>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#grad)"/>
    <circle cx="${width/2}" cy="${height/2}" r="${width/3}" fill="#ffffff" stroke="#667eea" stroke-width="${width/25}"/>
    <line x1="${width/2}" y1="${height/6}" x2="${width/2}" y2="${height*5/6}" stroke="#667eea" stroke-width="${width/25}"/>
    <path d="M ${width/2} ${height/6} A ${width/3} ${width/3} 0 0 1 ${width/2} ${height*5/6}" stroke="#667eea" stroke-width="${width/25}" fill="none"/>
  </svg>`;
  
  // Save SVG temporarily
  const svgPath = path.join(__dirname, filename.replace('.png', '.svg'));
  fs.writeFileSync(svgPath, svg);
  
  console.log(`Created ${filename.replace('.png', '.svg')}`);
  console.log(`Note: You need to convert SVG to PNG. Use an online converter or image editor.`);
  console.log(`Or use the online tools mentioned in FIX_ICONS.md`);
}

// Try to use sharp if available, otherwise create SVG
try {
  const sharp = require('sharp');
  
  // Create 192x192 icon
  sharp({
    create: {
      width: 192,
      height: 192,
      channels: 4,
      background: { r: 102, g: 126, b: 234, alpha: 1 }
    }
  })
  .png()
  .toFile('pwa-192x192.png')
  .then(() => {
    console.log('Created pwa-192x192.png');
    return sharp({
      create: {
        width: 512,
        height: 512,
        channels: 4,
        background: { r: 102, g: 126, b: 234, alpha: 1 }
      }
    })
    .png()
    .toFile('pwa-512x512.png');
  })
  .then(() => {
    console.log('Created pwa-512x512.png');
  })
  .catch(() => {
    console.log('Sharp not available, creating SVG files instead...');
    createSolidColorPNG(192, 192, '#667eea', 'pwa-192x192.png');
    createSolidColorPNG(512, 512, '#667eea', 'pwa-512x512.png');
  });
} catch (e) {
  console.log('Creating SVG files (convert to PNG using online tool)...');
  createSolidColorPNG(192, 192, '#667eea', 'pwa-192x192.png');
  createSolidColorPNG(512, 512, '#667eea', 'pwa-512x512.png');
}

