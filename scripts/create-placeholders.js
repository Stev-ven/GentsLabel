const fs = require('fs');
const path = require('path');

// Create a simple 1x1 pixel PNG data URL as base64
const createPlaceholderPNG = () => {
  // This is a 1x1 transparent PNG in base64
  const pngData = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChAI9jU77zgAAAABJRU5ErkJggg==';
  return Buffer.from(pngData, 'base64');
};

const categories = ['clothing', 'footwear', 'accessories', 'grooming'];
const placeholderBuffer = createPlaceholderPNG();

categories.forEach(category => {
  const categoryPath = path.join('public', 'images', 'products', category);
  
  // Ensure directory exists
  if (!fs.existsSync(categoryPath)) {
    fs.mkdirSync(categoryPath, { recursive: true });
  }
  
  // Create 4 images for each of 6 products (24 total per category)
  for (let productId = 1; productId <= 6; productId++) {
    for (let imageId = 1; imageId <= 4; imageId++) {
      const imagePath = path.join(categoryPath, `product-${productId}-${imageId}.jpg`);
      fs.writeFileSync(imagePath, placeholderBuffer);
    }
  }
});

// Create hero placeholder
const heroPath = path.join('public', 'images', 'hero');
if (!fs.existsSync(heroPath)) {
  fs.mkdirSync(heroPath, { recursive: true });
}
fs.writeFileSync(path.join(heroPath, 'gentleman-hero.jpg'), placeholderBuffer);

console.log('✅ Created 4 placeholder images for each product (24 per category)');