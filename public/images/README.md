# Image Organization

## Directory Structure
```
public/images/
├── products/
│   ├── clothing/
│   │   ├── suit-navy.jpg
│   │   ├── shirt-white.jpg
│   │   ├── blazer-charcoal.jpg
│   │   ├── shirt-linen.jpg
│   │   ├── trousers-tailored.jpg
│   │   └── sweater-merino.jpg
│   ├── footwear/
│   │   ├── oxford-shoes.jpg
│   │   ├── sneakers-white.jpg
│   │   ├── boots-chelsea.jpg
│   │   ├── loafers-suede.jpg
│   │   ├── running-shoes.jpg
│   │   └── sandals-leather.jpg
│   ├── accessories/
│   │   ├── watch-swiss.jpg
│   │   ├── belt-italian.jpg
│   │   ├── wallet-leather.jpg
│   │   ├── tie-silk.jpg
│   │   ├── cufflinks-silver.jpg
│   │   └── briefcase-executive.jpg
│   └── grooming/
│       ├── moisturizer-face.jpg
│       ├── cologne-signature.jpg
│       ├── pomade-styling.jpg
│       ├── razor-safety.jpg
│       ├── beard-oil-kit.jpg
│       └── body-wash-luxury.jpg
├── hero/
│   └── gentleman-hero.jpg
└── placeholders/
    └── product-placeholder.jpg
```

## Image Requirements
- **Format**: JPG or WebP (recommended for performance)
- **Size**: 400x500px for products, 500x500px for hero
- **Quality**: High quality but optimized for web
- **Naming**: kebab-case, descriptive names

## Usage in Code
```tsx
// Direct path reference
<img src="/images/products/clothing/suit-navy.jpg" alt="Premium Navy Suit" />

// With Next.js Image component (recommended)
<Image 
  src="/images/products/clothing/suit-navy.jpg" 
  alt="Premium Navy Suit"
  width={400}
  height={500}
/>
```

## Benefits of Local Images
✅ No external dependencies
✅ Faster loading (no network requests)
✅ Always available offline
✅ Better SEO
✅ No rate limiting or API issues