# Design Document: GentsLabel (PG) Ecommerce Platform

## Overview

GentsLabel (PG) is a premium men's fashion ecommerce platform designed to embody sophistication, elegance, and timeless style. The platform serves discerning gentlemen who appreciate quality craftsmanship, refined aesthetics, and exceptional service. Built with file-based storage for simplicity and rapid deployment, the system includes comprehensive admin functionality for product management and a carefully curated category structure that reflects the brand's commitment to excellence.

The platform emphasizes the GentsLabel brand identity through every touchpoint, from the sophisticated white and purple color palette to the carefully crafted user experience. Targeting modern gentlemen who value both classic style and contemporary convenience, PG delivers an elevated online shopping experience that mirrors the quality and attention to detail found in our curated collection of men's fashion, accessories, and grooming essentials. The architecture supports scalable product catalogs while maintaining the fast, seamless performance that our discerning clientele expects.

## GentsLabel Brand Identity & Color Scheme

### Brand Philosophy

GentsLabel (PG) represents the pinnacle of men's fashion sophistication, where timeless elegance meets contemporary style. Our brand embodies:

- **Sophistication**: Refined taste and discerning quality
- **Elegance**: Timeless style that transcends trends  
- **Excellence**: Uncompromising commitment to quality
- **Heritage**: Respect for classic menswear traditions
- **Innovation**: Modern approach to traditional craftsmanship

### Primary Color Palette

The GentsLabel color scheme reflects our brand's commitment to elegance and sophistication, using a carefully curated white and purple palette that conveys premium quality and refined taste:

**Brand Colors**:
- **Pure White** (#FFFFFF): Primary background, representing purity, sophistication, and premium quality
- **PG Deep Purple** (#6B46C1): Primary brand color for CTAs, navigation highlights, and brand elements
- **PG Royal Purple** (#7C3AED): Secondary actions, hover states, and accent elements
- **PG Light Purple** (#A78BFA): Subtle backgrounds, disabled states, and secondary text

**Supporting Palette**:
- **Gentleman Charcoal** (#374151): Primary text, headings, conveying authority and sophistication
- **Refined Gray** (#6B7280): Secondary text, labels, and subtle elements
- **Elegant Light Gray** (#F3F4F6): Borders, dividers, and subtle backgrounds
- **Success Emerald** (#10B981): Success states, availability indicators
- **Alert Crimson** (#EF4444): Error states, out of stock indicators

### Typography & Brand Voice

**Typography Hierarchy**:
- **Headlines**: Elegant serif fonts for brand presence and luxury appeal
- **Body Text**: Clean sans-serif fonts for readability and modern feel
- **Accent Text**: Refined script fonts for special occasions and premium product highlights

### Typography & Brand Voice

**Typography Hierarchy**:
- **Headlines**: Elegant serif fonts for brand presence and luxury appeal
- **Body Text**: Clean sans-serif fonts for readability and modern feel
- **Accent Text**: Refined script fonts for special occasions and premium product highlights

**Brand Voice**:
- Sophisticated yet approachable
- Knowledgeable without being pretentious  
- Confident and authoritative
- Respectful of tradition while embracing innovation

## GentsLabel UI/UX Design Principles

### Visual Design Language

**Elegance Through Simplicity**:
- Clean, uncluttered layouts that let products shine
- Generous white space to create breathing room and premium feel
- Subtle animations and transitions that enhance rather than distract
- Consistent use of PG brand colors throughout the experience

**Premium Product Presentation**:
- High-quality product photography with consistent lighting and backgrounds
- Detailed product views with zoom functionality for fabric and construction details
- Lifestyle imagery showcasing products in sophisticated settings
- Product descriptions that emphasize craftsmanship, materials, and heritage

**Sophisticated Navigation**:
- Intuitive category structure reflecting traditional menswear classifications
- Refined filtering options (by occasion, season, fit, material, price range)
- Breadcrumb navigation with PG purple accents
- Search functionality with intelligent suggestions and style recommendations

### Brand Integration Elements

**GentsLabel Logo Usage**:
- Primary logo placement in header with appropriate sizing and spacing
- Favicon and mobile app icons featuring PG monogram
- Watermark integration on product images for brand protection
- Email templates and communications featuring consistent brand elements

**Messaging and Copy**:
- Product descriptions emphasizing quality, craftsmanship, and heritage
- Category descriptions that educate customers about style and fit
- Error messages and notifications maintaining sophisticated brand voice
- Call-to-action buttons using refined language ("Add to Collection", "Complete Purchase")

**Trust and Credibility Indicators**:
- Customer testimonials highlighting quality and service
- Craftsmanship details and material sourcing information
- Size guides and fit recommendations with professional styling advice
- Return policy and satisfaction guarantee prominently displayed

## Architecture

```mermaid
graph TD
    A[Client Browser] --> B[Next.js Frontend]
    B --> C[API Routes Layer]
    C --> D[Business Logic Layer]
    D --> E[File Storage Manager]
    E --> F[JSON Data Files]
    E --> G[Image Assets]
    
    H[Admin Panel] --> B
    I[Product Management] --> C
    J[Category Management] --> C
    K[Order Management] --> C
    
    subgraph "File System Storage"
        F
        G
        L[products.json]
        M[categories.json]
        N[orders.json]
        O[users.json]
    end
    
    subgraph "Admin Features"
        H
        I
        J
        K
    end
```

## Sequence Diagrams

### GentsLabel Product Browsing Flow

```mermaid
sequenceDiagram
    participant U as PG Customer
    participant F as PG Frontend
    participant A as PG API Routes
    participant S as Storage Manager
    participant D as PG Data Files
    
    U->>F: Browse PG collection (e.g., formal wear)
    F->>A: GET /api/pg/products?category=formal-wear
    A->>S: getProductsByCategory(formal-wear)
    S->>D: Read pg-products.json
    D-->>S: PG Product data
    S-->>A: Filtered PG products
    A-->>F: JSON response with PG branding
    F-->>U: Rendered PG product collection
    
    U->>F: View PG product details
    F->>A: GET /api/pg/products/[id]
    A->>S: getProductById(id)
    S->>D: Read pg-products.json
    D-->>S: PG Product details
    S-->>A: PG Product data
    A-->>F: JSON response with brand info
    F-->>U: PG product detail page
```

### GentsLabel Admin Management Flow

```mermaid
sequenceDiagram
    participant A as PG Admin
    participant P as PG Admin Panel
    participant API as PG API Routes
    participant S as Storage Manager
    participant D as PG Data Files
    
    A->>P: Add new PG product
    P->>API: POST /api/pg/admin/products
    API->>S: validatePGProduct(data)
    S->>S: Generate PG product ID
    S->>D: Update pg-products.json
    D-->>S: Write confirmation
    S-->>API: Success response
    API-->>P: PG Product created
    P-->>A: Success notification with PG branding
    
    A->>P: Update PG product
    P->>API: PUT /api/pg/admin/products/[id]
    API->>S: updatePGProduct(id, data)
    S->>D: Read & update pg-products.json
    D-->>S: Update confirmation
    S-->>API: Success response
    API-->>P: PG Product updated
    P-->>A: Success notification with PG branding
```

## Components and Interfaces

### Frontend Components

#### ProductGrid Component

**Purpose**: Display products in a responsive grid layout with filtering and sorting capabilities

**Interface**:
```typescript
interface ProductGridProps {
  products: Product[]
  category?: string
  subcategory?: string
  sortBy?: 'price' | 'name' | 'newest'
  onProductClick: (productId: string) => void
}

interface ProductGridState {
  filteredProducts: Product[]
  currentSort: string
  loading: boolean
}
```

**Responsibilities**:
- Render product cards in responsive grid
- Handle sorting and filtering logic
- Manage loading states
- Optimize image loading with lazy loading

#### ProductCard Component

**Purpose**: Individual product display with essential information and quick actions

**Interface**:
```typescript
interface ProductCardProps {
  product: Product
  onClick: (productId: string) => void
  showQuickAdd?: boolean
}
```

**Styling & Brand Integration**:
- White card background with subtle elegant light gray border
- PG Deep Purple price text (#6B46C1) for premium emphasis
- PG Royal Purple hover overlay on product images with subtle elegance
- PG Deep Purple "Add to Cart" button with white text and refined typography
- Sale badges in PG Royal Purple (#7C3AED) with white text and sophisticated styling
- GentsLabel logo placement with appropriate brand spacing

**Responsibilities**:
- Display product image, name, price, and rating
- Handle hover effects and interactions with purple theming
- Show availability status with color-coded indicators
- Provide quick add to cart functionality with branded styling

#### CategoryNavigation Component

**Purpose**: Hierarchical navigation for product categories and subcategories

**Interface**:
```typescript
interface CategoryNavigationProps {
  categories: Category[]
  currentCategory?: string
  currentSubcategory?: string
  onCategoryChange: (category: string, subcategory?: string) => void
}
```

**Styling & Brand Integration**:
- White background with PG purple accent borders and refined detailing
- PG Deep Purple text for active category items with sophisticated typography
- PG Light Purple background for hover states with smooth transitions
- PG purple breadcrumb separators and active indicators maintaining brand consistency
- Mobile hamburger menu with PG purple icon and elegant animations
- GentsLabel branding integrated into navigation hierarchy

**Responsibilities**:
- Render category hierarchy with branded styling
- Handle navigation state with purple visual feedback
- Provide breadcrumb functionality with color-coded navigation
- Support mobile-responsive navigation with consistent theming

#### AdminProductForm Component

**Purpose**: Form interface for creating and editing products in admin panel

**Interface**:
```typescript
interface AdminProductFormProps {
  product?: Product
  categories: Category[]
  onSubmit: (productData: ProductFormData) => Promise<void>
  onCancel: () => void
}

interface ProductFormData {
  name: string
  description: string
  price: number
  category: string
  subcategory: string
  images: string[]
  sizes: string[]
  colors: string[]
  stock: number
  featured: boolean
}
```

**Styling & Brand Integration**:
- White form background with PG purple-themed input focus states and elegant borders
- PG Deep Purple submit buttons with white text and sophisticated button styling
- PG purple validation error highlights and messages with refined typography
- PG Light Purple backgrounds for form sections with subtle brand presence
- PG purple checkboxes and radio buttons for boolean fields with custom styling
- PG purple progress indicators for multi-step forms with elegant transitions
- GentsLabel branding elements integrated throughout admin interface

**Responsibilities**:
- Validate form inputs with purple error styling
- Handle image uploads with purple upload zones
- Manage form state with branded visual feedback
- Provide rich text editing for descriptions with purple toolbar

### API Layer Components

#### ProductService

**Purpose**: Handle all product-related business logic and data operations

**Interface**:
```typescript
interface ProductService {
  getAllProducts(): Promise<Product[]>
  getProductById(id: string): Promise<Product | null>
  getProductsByCategory(category: string, subcategory?: string): Promise<Product[]>
  searchProducts(query: string): Promise<Product[]>
  getFeaturedProducts(): Promise<Product[]>
  createProduct(productData: ProductFormData): Promise<Product>
  updateProduct(id: string, productData: Partial<ProductFormData>): Promise<Product>
  deleteProduct(id: string): Promise<boolean>
}
```

**Responsibilities**:
- Product CRUD operations
- Search and filtering logic
- Data validation
- Business rule enforcement

#### FileStorageManager

**Purpose**: Manage all file-based data operations with atomic writes and data integrity

**Interface**:
```typescript
interface FileStorageManager {
  readData<T>(filename: string): Promise<T>
  writeData<T>(filename: string, data: T): Promise<void>
  appendData<T>(filename: string, item: T): Promise<void>
  updateItem<T>(filename: string, id: string, updates: Partial<T>): Promise<void>
  deleteItem(filename: string, id: string): Promise<void>
  backupData(filename: string): Promise<void>
}
```

**Responsibilities**:
- Atomic file operations
- Data backup and recovery
- Error handling and validation
- Performance optimization for large datasets

## Data Models

### GentsLabel Product Model

```typescript
interface PGProduct {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: string
  subcategory: string
  images: string[]
  sizes: string[]
  colors: string[]
  materials: string[] // PG-specific: fabric composition and quality details
  craftsmanship: string // PG-specific: construction details and techniques
  heritage: string // PG-specific: brand story or collection heritage
  occasion: string[] // PG-specific: formal, business, casual, special events
  season: string[] // PG-specific: spring/summer, fall/winter, year-round
  fit: string // PG-specific: slim, regular, relaxed, tailored
  stock: number
  featured: boolean
  pgExclusive: boolean // PG-specific: exclusive to GentsLabel
  rating: number
  reviewCount: number
  tags: string[]
  styleCode: string // PG-specific: internal style reference
  createdAt: string
  updatedAt: string
}
```

**GentsLabel Validation Rules**:
- name: Required, 3-100 characters, must reflect sophisticated naming conventions
- price: Required, positive number, premium pricing validation
- category: Must exist in PG categories list (formal wear, business attire, casual elegance, accessories, grooming)
- subcategory: Must exist under selected PG category
- images: At least one high-quality product image required, lifestyle images recommended
- materials: Required for clothing items, must include fabric composition and quality indicators
- craftsmanship: Required for premium items, describes construction techniques and quality details
- fit: Required for clothing, must match PG fit standards
- stock: Non-negative integer with low-stock alerts for exclusive items

### Category Model

```typescript
interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  subcategories: Subcategory[]
  displayOrder: number
  active: boolean
}

interface Subcategory {
  id: string
  name: string
  slug: string
  description: string
  image?: string
  displayOrder: number
  active: boolean
}
```

**Validation Rules**:
- name: Required, unique within parent category
- slug: Required, URL-safe, unique
- displayOrder: Non-negative integer
- Subcategories must have unique names within category

### Order Model

```typescript
interface Order {
  id: string
  customerInfo: CustomerInfo
  items: OrderItem[]
  subtotal: number
  tax: number
  shipping: number
  total: number
  status: OrderStatus
  paymentMethod: string
  shippingAddress: Address
  billingAddress: Address
  createdAt: string
  updatedAt: string
}

interface OrderItem {
  productId: string
  productName: string
  price: number
  quantity: number
  size?: string
  color?: string
}

interface CustomerInfo {
  email: string
  firstName: string
  lastName: string
  phone?: string
}

interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
```

**Validation Rules**:
- email: Valid email format
- phone: Valid phone number format if provided
- addresses: All fields required except apartment/unit
- items: At least one item required
- quantities: Positive integers

### User Model (Admin)

```typescript
interface User {
  id: string
  username: string
  email: string
  passwordHash: string
  role: 'admin' | 'super_admin'
  permissions: Permission[]
  lastLogin?: string
  createdAt: string
  active: boolean
}

interface Permission {
  resource: string
  actions: string[]
}
```

**Validation Rules**:
- username: Required, unique, 3-30 characters
- email: Valid email format, unique
- password: Minimum 8 characters, must include uppercase, lowercase, number
- role: Must be valid role type

## Error Handling

### Error Scenario 1: Product Not Found

**Condition**: User requests product that doesn't exist or has been deleted
**Response**: Return 404 status with user-friendly message
**Recovery**: Redirect to category page or show similar products

### Error Scenario 2: File System Access Error

**Condition**: Unable to read/write data files due to permissions or disk space
**Response**: Log error, return 500 status, show maintenance message
**Recovery**: Retry operation, fallback to cached data if available

### Error Scenario 3: Invalid Product Data

**Condition**: Admin submits product with invalid or missing required fields
**Response**: Return 400 status with detailed validation errors
**Recovery**: Highlight invalid fields, preserve valid data, allow correction

### Error Scenario 4: Concurrent Data Modification

**Condition**: Multiple admin users modify same product simultaneously
**Response**: Detect conflict, show merge interface or last-writer-wins warning
**Recovery**: Allow manual conflict resolution or automatic merge based on timestamps

## Testing Strategy

### Unit Testing Approach

Focus on testing individual components and services in isolation. Key areas include:
- Product service CRUD operations
- File storage manager atomic operations
- Form validation logic
- Category navigation logic
- Price calculation functions

Target 90% code coverage for business logic components. Use Jest for testing framework with React Testing Library for component tests.

### Property-Based Testing Approach

Use property-based testing to verify system invariants and edge cases:

**Property Test Library**: fast-check (JavaScript/TypeScript)

**Key Properties to Test**:
- Product search results always match search criteria
- Category filtering never returns products from other categories
- Price calculations are always accurate and consistent
- File operations maintain data integrity
- Admin permissions are properly enforced

**Example Properties**:
- ∀ products, search(query) ⊆ products where product.name.includes(query)
- ∀ category filters, getProductsByCategory(cat) → all results have category === cat
- ∀ cart operations, calculateTotal(items) === sum(item.price × item.quantity) + tax + shipping

### Integration Testing Approach

Test complete user workflows and API endpoints:
- End-to-end product browsing and purchasing flow
- Admin product management workflows
- File system persistence and recovery
- Category navigation and filtering
- Search functionality across all product data

Use Playwright for end-to-end testing with automated browser testing across different devices and screen sizes.

## Performance Considerations

**File System Optimization**:
- Implement file caching with TTL for frequently accessed data
- Use streaming for large product catalogs
- Implement pagination for product listings
- Optimize image loading with WebP format and lazy loading

**Frontend Performance**:
- Code splitting by route and component
- Image optimization with Next.js Image component
- Implement virtual scrolling for large product lists
- Use React.memo and useMemo for expensive computations

**Search Performance**:
- Implement client-side search indexing for fast filtering
- Use debounced search inputs to reduce API calls
- Cache search results with appropriate invalidation

## Security Considerations

**Admin Authentication**:
- Implement secure session management with JWT tokens
- Use bcrypt for password hashing with appropriate salt rounds
- Implement rate limiting for login attempts
- Require strong passwords with complexity requirements

**Data Protection**:
- Validate and sanitize all user inputs
- Implement CSRF protection for admin forms
- Use HTTPS for all communications
- Sanitize file uploads and restrict file types

**Access Control**:
- Implement role-based access control for admin features
- Validate permissions on every admin API call
- Log all admin actions for audit trail
- Implement session timeout for inactive admin users

## Dependencies

**Core Framework**:
- Next.js 14+ (with App Router)
- React 18+
- TypeScript 5+

**UI Components**:
- Tailwind CSS for styling
- Headless UI for accessible components
- React Hook Form for form management
- Framer Motion for animations

**File Management**:
- fs-extra for enhanced file operations
- sharp for image processing
- multer for file uploads

**Development Tools**:
- ESLint and Prettier for code quality
- Jest and React Testing Library for testing
- Playwright for e2e testing
- Storybook for component development

**Production**:
- PM2 for process management
- Winston for logging
- Helmet for security headers