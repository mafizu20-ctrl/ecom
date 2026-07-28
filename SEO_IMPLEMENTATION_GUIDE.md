# DIOORA SEO Implementation Guide

## Complete SEO Checklist for DIORA E-Commerce Platform

### ✅ Meta Tag Optimization

#### Home Page
- **Title (50 chars):** "DIOORA | Premium Audio Buds & Smartwatch"
- **Description (158 chars):** "Wireless earbuds & titanium smartwatch—engineered without excess. Adaptive ANC, 6-day battery. Fair pricing, free shipping over ₹999."
- **Keywords:** earbuds, smartwatch, wireless audio, ANC, titanium, DIOORA, premium audio
- **Canonical:** https://dioora.com/
- **OG Type:** website
- **Twitter Card:** summary_large_image

#### Product Pages (Buds)
- **Title (57 chars):** "DIOORA Buds | Wireless Earbuds with Adaptive ANC"
- **Description (156 chars):** "Premium wireless earbuds featuring adaptive noise cancellation, 28-hour battery case, and IPX5 water resistance. Flat ₹999."
- **Canonical:** https://dioora.com/products/dioora-buds
- **OG Type:** product
- **Structured Data:** Product schema with AggregateRating

#### Product Pages (Watch)
- **Title (54 chars):** "DIOORA Watch | Titanium Smartwatch, 6-Day Battery"
- **Description (156 chars):** "Lightweight titanium smartwatch with 6-day battery life, always-on display, sleep tracking, and 50m water resistance."
- **Canonical:** https://dioora.com/products/dioora-watch
- **OG Type:** product

#### About Page
- **Title (40 chars):** "About DIOORA | Our Story & Mission"
- **Description:** "Learn about DIOORA's philosophy: engineered audio and wearables built to last..."
- **Canonical:** https://dioora.com/about
- **Schema:** AboutPage

#### Legal Pages (Privacy, Refunds)
- **Privacy Title (38 chars):** "Privacy Policy | DIOORA"
- **Refunds Title (34 chars):** "Refund & Returns | DIOORA"
- **Index:** true (for legitimacy)
- **Follow:** true

#### Contact Page
- **Title (30 chars):** "Contact DIOORA | Support"
- **Description:** "Get in touch with DIOORA customer support. Email, phone, or submit a message."
- **Schema:** ContactPage

---

## 🏗️ Technical SEO Implementation

### 1. **URL Structure**
```
✓ Clean & Descriptive
  - /products/dioora-buds (not /product?id=1)
  - /about (not /info/company)
  - /contact (not /get-in-touch)

✓ Hyphens (not underscores)
✓ Lowercase letters
✓ No session IDs or parameters
```

### 2. **Heading Hierarchy (H1 → H3)**
```
Page: Home
└── H1: "Sound and Time, Refined"
    ├── H2: "Our Products"
    │   └── H3: "DIOORA Buds", "DIOORA Watch"
    ├── H2: "Frequently Asked Questions"
    │   └── H3: "How fast is shipping?", etc.
    └── H2: "Why people choose DIOORA"

Page: Product (Buds)
└── H1: "DIOORA Buds"
    ├── H2: "Key Features"
    ├── H2: "Specifications & Materials"
    ├── H2: "Product Questions"
    └── H3: Individual FAQ items
```

### 3. **Image ALT Text Template**
```
Format: [Product Name] [Key Feature/Color]

✓ DIOORA Buds wireless earbuds in Onyx Black
✓ DIOORA Watch titanium smartwatch with premium band
✓ DIOORA Buds charging case with wireless pad
✓ DIOORA Watch sleep tracking dashboard
✗ Image001, Photo, Screenshot (avoid generic names)
```

### 4. **Mobile Optimization**
```
✓ Viewport Meta Tag: width=device-width, initial-scale=1
✓ Mobile-first CSS approach
✓ Touch-friendly buttons (min 48x48px)
✓ Responsive images with srcset
✓ No horizontal scrolling
✓ Readable font sizes (min 16px on mobile)
```

### 5. **Page Speed**
```
Optimization Strategies:
✓ Next.js Image optimization (next/image)
✓ Code splitting & lazy loading
✓ Minified CSS & JavaScript
✓ Browser caching via HTTP headers
✓ CDN for static assets
✓ Lighthouse target: 90+ score
```

---

## 📊 JSON-LD Structured Data Implementation

### Organization Schema
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "DIOORA",
  "url": "https://dioora.com",
  "logo": "https://dioora.com/logo.png",
  "description": "Premium audio and wearables brand",
  "sameAs": [
    "https://twitter.com/dioora",
    "https://instagram.com/dioora"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "Customer Service",
    "email": "support@diora.in",
    "telephone": "+91-804712-0999",
    "areaServed": "IN"
  }
}
```

### Product Schema (Buds Example)
```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "DIOORA Buds",
  "description": "Wireless earbuds with adaptive ANC...",
  "image": ["https://dioora.com/buds-1.jpg", ...],
  "brand": {
    "@type": "Brand",
    "name": "DIOORA"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://dioora.com/products/dioora-buds",
    "priceCurrency": "INR",
    "price": "999",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "DIOORA"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "412"
  },
  "sku": "DIOORA-BUDS-001"
}
```

### LocalBusiness Schema (Homepage)
```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "DIOORA",
  "image": "https://dioora.com/logo.png",
  "description": "Premium audio and wearables",
  "telephone": "+91-804712-0999",
  "email": "support@diora.in",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "IN"
  },
  "priceRange": "₹999-₹2499"
}
```

---

## 🔍 Keyword Strategy

### Primary Keywords
- Wireless earbuds
- Adaptive ANC earbuds
- Noise-cancelling audio
- Titanium smartwatch
- Fitness tracker
- Premium wearables
- Affordable earbuds India

### Long-Tail Keywords
- Wireless earbuds with ANC under 1000
- Best titanium smartwatch for fitness
- Water-resistant earbuds for gym
- Fair price premium audio buds
- Smartwatch with 6-day battery

### Search Intent
```
Informational: "How do ANC earbuds work?"
Navigational: "DIOORA official website"
Commercial: "Best wireless earbuds to buy"
Transactional: "Buy DIOORA buds online"
```

### Keyword Placement
```
✓ Title: 1-2 occurrences
✓ Meta Description: 1 occurrence
✓ H1: Primary keyword
✓ First paragraph: Primary keyword
✓ Body copy: 1-2% density
✓ ALT text: Related keywords
✓ URL: Primary keyword (slug)
```

---

## 📑 XML Sitemap & Robots

### Sitemap Structure (`/sitemap.xml`)
```
Priority | Change Frequency | Page
---------|------------------|------
1.0      | weekly           | Home (/)
0.9      | weekly           | Product pages
0.8      | monthly          | About, Contact
0.7      | monthly          | Terms, Privacy
0.5      | yearly           | Refunds, Legal
```

### Robots.txt Configuration
```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /*.json$

User-agent: AhrefsBot
Crawl-delay: 10

Sitemap: https://dioora.com/sitemap.xml
```

---

## 🔗 Internal Linking Strategy

### Link Structure
```
Home
├── Products
│   ├── DIOORA Buds → About, FAQ, Related products
│   └── DIOORA Watch → About, FAQ, Related products
├── About
│   └── Products, Contact
└── Contact
    └── FAQ, Home
```

### Anchor Text Best Practices
```
✓ "DIOORA Buds wireless earbuds" (descriptive)
✓ "Learn more about our products" (contextual)
✗ "Click here" (generic)
✗ URL as anchor text (avoid when possible)
```

### Breadcrumb Navigation (Recommended)
```
Home > Products > DIOORA Buds

Schema:
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [...]
}
</script>
```

---

## 📱 Open Graph & Twitter Cards

### Open Graph Tags
```html
<meta property="og:type" content="website|product" />
<meta property="og:title" content="DIOORA | Premium Audio..." />
<meta property="og:description" content="..." />
<meta property="og:image" content="https://dioora.com/og-image.jpg" />
<meta property="og:url" content="https://dioora.com/" />
<meta property="og:locale" content="en_IN" />
```

### Twitter Card Tags
```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="..." />
<meta name="twitter:description" content="..." />
<meta name="twitter:image" content="..." />
<meta name="twitter:creator" content="@dioora" />
```

### Image Recommendations
- **Size:** 1200x630px (optimal for social sharing)
- **Format:** JPG or PNG
- **Compression:** Optimized for web
- **Alt Text:** Descriptive and keyword-relevant

---

## 🎯 Conversion Optimization

### CTA Optimization
```
Button Text:
✓ "Add to Cart" (action-oriented)
✓ "Learn More" (curiosity-driven)
✓ "Shop Now" (urgency)
✗ "Submit" (generic)

Placement:
✓ Above the fold (visible without scrolling)
✓ Multiple CTAs per page (top, middle, bottom)
✓ Standalone buttons (clear visibility)
```

### Trust Signals
```
✓ Customer reviews (4.8/5 rating)
✓ Security badges (SSL certificate)
✓ Contact information (visible & clickable)
✓ Privacy policy & Terms (linked in footer)
✓ Return policy (clear & favorable)
✓ Support contact (24/7 or business hours)
```

---

## 📈 Monitoring & Analytics

### Tools to Implement
1. **Google Search Console**
   - Verify ownership
   - Submit sitemap
   - Monitor search performance
   - Fix indexation issues

2. **Google Analytics 4**
   - Track user behavior
   - Measure conversions
   - Identify top pages
   - Monitor Core Web Vitals

3. **Lighthouse**
   - Performance: 90+
   - Accessibility: 90+
   - Best Practices: 90+
   - SEO: 100

### KPIs to Track
```
Monthly:
- Organic impressions
- Click-through rate (CTR)
- Average position
- Core Web Vitals

Quarterly:
- Organic traffic
- Conversion rate
- Bounce rate
- Pages per session
```

---

## 🚀 Launch Checklist

### Pre-Launch (48 hours before)
- [ ] All meta tags in place
- [ ] JSON-LD schemas validate
- [ ] Images have ALT text
- [ ] Internal links working
- [ ] No broken links (404 errors)
- [ ] robots.txt configured
- [ ] sitemap.xml generated
- [ ] Lighthouse score 90+

### Launch Day
- [ ] Deploy to production
- [ ] Test across browsers
- [ ] Verify all pages load
- [ ] Submit sitemap to GSC
- [ ] Submit robots.txt
- [ ] Set up Analytics
- [ ] Verify Search Console

### Post-Launch (Week 1)
- [ ] Monitor Google Search Console
- [ ] Check for indexation
- [ ] Review crawl errors
- [ ] Monitor Core Web Vitals
- [ ] Check Analytics data
- [ ] Verify mobile responsiveness

---

## 🔄 Ongoing Maintenance

### Weekly
- [ ] Check Search Console for errors
- [ ] Monitor Core Web Vitals
- [ ] Review analytics trends

### Monthly
- [ ] Keyword ranking check
- [ ] Backlink analysis
- [ ] Competitor research
- [ ] Content performance review

### Quarterly
- [ ] Full technical SEO audit
- [ ] Content gap analysis
- [ ] Update evergreen content
- [ ] Improve underperforming pages

---

## 📚 Resources

### Google Documentation
- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Core Web Vitals Guide](https://web.dev/vitals/)
- [Rich Results Testing Tool](https://search.google.com/test/rich-results)

### Schema.org
- [Product Schema](https://schema.org/Product)
- [Organization Schema](https://schema.org/Organization)
- [LocalBusiness Schema](https://schema.org/LocalBusiness)

### Tools
- Lighthouse: https://developers.google.com/web/tools/lighthouse
- SEO Meta Tags Checker: Multiple browser extensions available
- Keyword Research: SEMrush, Ahrefs, Moz

---

**Document Version:** 1.0  
**Last Updated:** January 2026  
**Next Review:** April 2026
