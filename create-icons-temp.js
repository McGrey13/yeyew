const fs = require('fs');
const path = require('path');

// Create a simple 192x192 PNG (minimal valid PNG)
function createPNG(width, height, filename) {
  // This is a minimal valid 1x1 PNG encoded in base64
  // We'll create a simple colored square PNG
  const canvas = require('canvas');
  const { createCanvas } = canvas;
  
  try {
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');
    
    // Background gradient
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // Draw white circle (sports ball)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(width/2, height/2, width/3, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw lines
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = width/50;
    ctx.beginPath();
    ctx.arc(width/2, height/2, width/3, 0, 2 * Math.PI);
    ctx.stroke();
    
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(path.join(__dirname, 'client', 'public', filename), buffer);
    console.log(`Created ${filename}`);
  } catch (e) {
    console.log('Canvas not available, creating placeholder...');
    // Fallback: create minimal valid PNG
    createMinimalPNG(width, height, filename);
  }
}

function createMinimalPNG(width, height, filename) {
  // Minimal valid PNG header and data
  // This creates a simple red square PNG
  const pngHeader = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
    0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52, // IHDR chunk
    0x00, 0x00, (width >> 8) & 0xFF, width & 0xFF, // Width
    0x00, 0x00, (height >> 8) & 0xFF, height & 0xFF, // Height
    0x08, 0x06, 0x00, 0x00, 0x00 // Bit depth, color type, etc.
  ]);
  
  // For now, let's use a different approach - create via HTML canvas in browser
  console.log('Please use the create-icons.html file in browser to generate icons');
}

// Try to create icons
createPNG(192, 192, 'pwa-192x192.png');
createPNG(512, 512, 'pwa-512x512.png');
