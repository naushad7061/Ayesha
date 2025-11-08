# Ayesha Mehndi Art - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from luxury portfolio sites (Behance, luxury service providers like high-end spas/wedding vendors) combined with traditional Indian aesthetic sensibilities. The design emphasizes visual storytelling through imagery while maintaining elegant simplicity.

**Core Principle**: Showcase the artistry through stunning photography while providing seamless booking experience.

---

## Typography System

**Font Families** (via Google Fonts):
- **Headings**: 'Playfair Display' (serif) - elegant, traditional feel for h1-h3
- **Body/UI**: 'Poppins' (sans-serif) - clean, modern readability for paragraphs, buttons, forms
- **Accent**: 'Great Vicar' or 'Dancing Script' (script) - sparingly for artistic touches

**Hierarchy**:
- H1: text-5xl/text-6xl lg:text-7xl, font-bold (Hero titles)
- H2: text-4xl lg:text-5xl, font-semibold (Page headers)
- H3: text-2xl lg:text-3xl, font-medium (Section titles)
- Body: text-base lg:text-lg (Paragraphs, descriptions)
- Small: text-sm (Labels, captions)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: p-6, p-8, p-12
- Section spacing: py-16, py-20, py-24 (desktop), py-12 (mobile)
- Gap between elements: gap-4, gap-6, gap-8

**Container Strategy**:
- Full-width sections with inner `max-w-7xl mx-auto px-4`
- Gallery grids: `max-w-screen-2xl`
- Text content: `max-w-4xl` for readability

---

## Page-Specific Layouts

### Homepage
**Hero Section** (80vh min-height):
- Large hero image showcasing intricate Mehndi work (hands/feet close-up)
- Overlaid heading with artist name in Playfair Display
- Subtitle: "Traditional Henna Artistry" 
- Two CTAs: "View Gallery" (primary) + "Book Appointment" (secondary with blurred background)
- Subtle decorative border elements (thin golden lines)

**Featured Work Section**:
- 3-column masonry grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Large featured images with hover overlay showing design category
- "Explore Portfolio" CTA button

**Services Teaser**:
- 2-column layout: Left = decorative image, Right = service highlights list
- Brief service descriptions with "Learn More" link to Services page

**Testimonials**:
- 3-column cards with client photos (optional), names, quotes
- Gold quotation marks as decorative element

### Gallery Page
**Filterable Portfolio Grid**:
- Filter buttons: All | Bridal | Traditional | Arabic | Modern (pill-style buttons)
- 4-column grid (lg:grid-cols-4, md:grid-cols-3, sm:grid-cols-2)
- Square aspect ratio images with smooth hover scale effect
- Lightbox functionality for full-size viewing
- Minimal spacing (gap-2) for cohesive gallery feel

### Services Page
**Service Cards**:
- Stacked layout with alternating image-text positions
- Each card: 2-column (image left/text right, then reverse)
- Include: Service name, description, duration, pricing, features list
- "Book This Package" button per service

### About Page
**Artist Story Section**:
- Hero image of artist at work
- Single-column narrative (max-w-3xl) with generous line-height
- Timeline of experience/achievements (vertical line design)

**Certifications/Awards** (if applicable):
- Horizontal scroll gallery of certificates

### Contact/Booking Page
**Split Layout**:
- Left: Booking form (name, phone, email, event date, event type dropdown, design preference, message)
- Right: Contact information, business hours, location (if applicable)
- Form validation states with clear error messaging

---

## Component Library

### Navigation
- Sticky header with logo left, menu center/right
- Desktop: Horizontal menu with underline hover effect
- Mobile: Hamburger menu with slide-in panel
- Golden accent line below header (1px)

### Buttons
- Primary: Filled with rounded corners (rounded-lg), Poppins medium
- Secondary: Outlined with border-2
- Icon buttons: Circular for social media (rounded-full)

### Cards
- Portfolio: No border, shadow on hover (hover:shadow-xl transition)
- Service cards: Subtle border with rounded-xl, p-8
- Testimonial cards: Centered text, rounded-2xl, p-6

### Forms
- Input fields: border-2, rounded-lg, p-4, focus states with golden outline
- Labels: text-sm font-medium, mb-2
- Textareas: min-h-[120px]

### Footer
- 3-column layout: About snippet | Quick Links | Contact/Social
- Newsletter signup field (optional)
- Copyright and designer credit
- Social media icons (Instagram crucial for portfolio)

---

## Images Strategy

**Hero Images**: 
- Homepage: Close-up of intricate Mehndi design on hands (1920x1080 minimum)
- About: Professional photo of artist working

**Gallery Images**:
- Minimum 12-20 high-quality portfolio photos
- Square crops (800x800) for grid consistency
- Categories: Bridal (elaborate designs), Traditional (classic patterns), Arabic (bold lines), Modern (contemporary fusion)

**Service Images**:
- Detail shots of different design styles
- Before/after if applicable

**Decorative Elements**:
- Subtle paisley/mandala patterns as background watermarks (low opacity)
- Golden ornamental dividers between sections

---

## Animations (Minimal)

- Page transitions: Smooth fade-in on scroll (intersection observer)
- Gallery hover: Scale(1.05) with transition-transform duration-300
- Navigation: Smooth scroll to sections
- Form: Gentle shake on validation error
- NO distracting parallax or excessive animations

---

## Accessibility

- All images with descriptive alt text
- Form labels properly associated
- Keyboard navigation throughout
- Color contrast maintained (test dark green/gold against white text)
- Focus states visible on all interactive elements

---

**Icons**: Use Heroicons via CDN for UI elements (menu, close, calendar, phone, email, Instagram)