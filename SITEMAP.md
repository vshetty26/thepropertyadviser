# The Property Adviser - Sitemap

## 🗺️ Complete Site Structure

```
https://thepropertyadviser.com
│
├── 🏠 HOME (/)
│   ├── Hero with Search
│   │   ├── Location dropdown
│   │   ├── Property type (New/Resale/Rental)
│   │   ├── BHK selector
│   │   └── Budget range
│   ├── Featured New Projects (3-4 cards)
│   ├── Featured Resale (3-4 cards)
│   └── Why Choose Us (6 features)
│
├── 🏘️ LISTINGS (/listings)
│   ├── Property Grid (1/2/3/4 columns)
│   ├── Filters (sidebar/bottom sheet)
│   │   ├── Area (checkboxes)
│   │   ├── Property Type (radio)
│   │   ├── BHK (chips)
│   │   ├── Budget Range (radio)
│   │   └── Status (radio)
│   ├── Sorting (price, newest, possession)
│   └── Pagination (12 per page)
│
├── 🏡 PROPERTY DETAIL (/property/[slug])
│   ├── Image Gallery (lightbox)
│   ├── Property Information
│   │   ├── Title, Location, Price
│   │   ├── Configurations (BHK cards)
│   │   ├── Amenities List
│   │   ├── Possession Year
│   │   └── MahaRERA Number
│   ├── Sticky Enquiry Panel (desktop)
│   │   ├── Book Site Visit
│   │   ├── WhatsApp Us
│   │   └── Call Button
│   └── Sticky Bottom Bar (mobile)
│       ├── Call
│       ├── WhatsApp
│       └── Visit
│
├── ℹ️ ABOUT (/about)
│   ├── Company Story
│   ├── Services (New, Resale, Rental, Commercial)
│   ├── Values (Transparency, Customer First, Innovation, Expertise)
│   └── Call to Action
│
├── 📧 CONTACT (/contact)
│   ├── Contact Information
│   │   ├── Phone
│   │   ├── Email
│   │   └── WhatsApp
│   ├── Contact Form
│   │   ├── Name, Phone, Email, Message
│   │   └── Consent Checkbox
│   └── Office Locations (Kamothe, Kharghar)
│
├── 🔒 PRIVACY (/privacy)
│   ├── Information Collection
│   ├── Data Usage
│   ├── Data Retention (2 years)
│   ├── User Rights (DPDP Act)
│   └── Contact for Privacy
│
├── 📜 TERMS (/terms)
│   ├── Acceptance of Terms
│   ├── Use of Services
│   ├── Property Information Disclaimer
│   ├── AI Assistant Terms
│   └── Governing Law (India)
│
└── 🔐 ADMIN PANEL (/admin)
    │
    ├── 📊 DASHBOARD (/admin)
    │   ├── Metrics Cards
    │   │   ├── Total Leads
    │   │   ├── Hot Leads
    │   │   ├── Warm Leads
    │   │   └── Cold Leads
    │   ├── Today's New Leads
    │   └── Recent Leads Table (10)
    │
    ├── 👥 LEADS (/admin/leads)
    │   ├── All Leads Table
    │   │   ├── Name, Phone
    │   │   ├── Budget, Area, BHK
    │   │   ├── Score Badge (Hot/Warm/Cold)
    │   │   ├── Pipeline Stage
    │   │   └── Source
    │   │
    │   └── LEAD DETAIL (/admin/leads/[id])
    │       ├── Contact Information
    │       ├── Property Preferences
    │       ├── Lead Score (with explanation)
    │       ├── Pipeline Stage
    │       ├── Site Visits List
    │       ├── Notes
    │       ├── Activity Timeline
    │       └── Consent Information
    │
    └── 🏢 PROPERTIES (/admin/properties)
        └── All Properties Table
            ├── Title, Area, Price
            ├── Type, Status
            ├── Verified/Featured Badges
            └── View Link
```

---

## 🌐 Public Pages (8)

| Page | URL | Purpose | Status |
|------|-----|---------|--------|
| **Home** | `/` | Landing page with search & featured properties | ✅ Complete |
| **Listings** | `/listings` | Browse all properties with filters | ✅ Complete |
| **Property Detail** | `/property/[slug]` | Individual property information | ✅ Complete |
| **About** | `/about` | Company information | ✅ Complete |
| **Contact** | `/contact` | Contact form & office locations | ✅ Complete |
| **Privacy Policy** | `/privacy` | DPDP Act compliant privacy policy | ✅ Complete |
| **Terms of Service** | `/terms` | Terms and conditions | ✅ Complete |
| **Blog** | `/blog` | Blog listing (structure ready) | 🔧 Future |

---

## 🔐 Admin Pages (4)

| Page | URL | Purpose | Status |
|------|-----|---------|--------|
| **Dashboard** | `/admin` | Overview with metrics & recent leads | ✅ Complete |
| **Leads List** | `/admin/leads` | All leads with scores & filters | ✅ Complete |
| **Lead Detail** | `/admin/leads/[id]` | Individual lead information | ✅ Complete |
| **Properties List** | `/admin/properties` | All properties management | ✅ Complete |

---

## 🔌 API Endpoints (5)

| Method | Endpoint | Purpose | Status |
|--------|----------|---------|--------|
| **GET** | `/api/properties` | List properties with filters | ✅ Complete |
| **GET** | `/api/properties/[slug]` | Get single property | ✅ Complete |
| **POST** | `/api/leads` | Create or update lead | ✅ Complete |
| **GET** | `/api/leads` | List leads with filters | ✅ Complete |
| **POST** | `/api/site-visits` | Book site visit | ✅ Complete |

---

## 📄 Server Actions (2)

| Action | Purpose | Status |
|--------|---------|--------|
| `submitContactForm` | Handle contact form submission | ✅ Complete |
| `bookSiteVisit` | Handle site visit booking | ✅ Complete |

---

## 🎨 Components (20+)

### UI Components (6)
- Button (5 variants)
- Input
- Select
- Card (with Header, Title, Description, Content, Footer)
- Badge (6 variants)
- Label

### Layout Components (2)
- Header (desktop nav + mobile menu)
- Footer (4-column responsive)

### Property Components (2)
- PropertyCard (image, badge, info, button)
- PropertyFilters (sidebar with all filter types)

### Home Components (3)
- Hero (search form)
- FeaturedProperties (sections)
- WhyChooseUs (feature grid)

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Navigation | Property Grid | Filters |
|------------|-------|------------|---------------|---------|
| **Mobile** | 360-767px | Hamburger | 1 column | Bottom sheet |
| **Tablet** | 768-1023px | Horizontal tabs | 2 columns | Bottom sheet |
| **Laptop** | 1024-1365px | Full nav | 3 columns | Left sidebar |
| **Desktop** | 1366-1919px | Full nav | 3-4 columns | Left sidebar |
| **Wide** | 1920px+ | Full nav | 4 columns | Left sidebar |

---

## 🔄 User Flows

### Flow 1: Property Search (Public)
```
Home → Enter search criteria → Listings → Apply filters → 
Property Detail → Book Site Visit → Success Message → 
Lead created in admin
```

### Flow 2: Direct Enquiry (Public)
```
Any Page → Contact → Fill form → Submit → 
Lead created in admin → Confirmation shown
```

### Flow 3: Lead Management (Admin)
```
Admin Login → Dashboard (see metrics) → Leads List → 
Click lead → View full details (preferences, notes, activities, score)
```

### Flow 4: Property Browsing (Public)
```
Home → Featured Properties → Click card → Property Detail → 
View gallery → Check amenities → WhatsApp/Call/Visit
```

---

## 🗄️ Database Structure (12 Models)

```
Property ──┬── PropertyImage
           └── PropertyFloorPlan

Lead ──┬── Conversation ── Message
       ├── SiteVisit
       ├── Note
       └── Activity

User (Admin/Agent)

WhatsAppOptOut

BlogPost
```

---

## 🎯 Key Features Map

### Lead Capture Points
1. ✅ Site Visit Booking Form (Property Detail page)
2. ✅ Contact Form (Contact page)
3. 🔧 Web Chat (Phase 3)
4. 🔧 WhatsApp (Phase 4)

### Lead Scoring Triggers
1. ✅ Budget ≥ ₹1 Cr → HOT
2. ✅ Timeline < 3 months → HOT
3. ✅ After-hours enquiry (7 PM - 10 AM) → HOT
4. ✅ Site visit booked → HOT
5. ✅ Budget ₹50L-1Cr → WARM
6. ✅ Timeline 3-6 months → WARM

### Admin Actions
1. ✅ View all leads
2. ✅ Filter by score/stage/source
3. ✅ View lead details
4. ✅ See activity timeline
5. ✅ View site visit bookings
6. ✅ View properties
7. 🔧 Add notes (Phase 2 enhancement)
8. 🔧 Update pipeline stage (Phase 2 enhancement)
9. 🔧 Export to CSV (Phase 2 enhancement)

---

## 📊 Information Architecture

```
Information Flow:
User → Property Search → Enquiry → Lead Creation → 
Automatic Scoring → Admin Dashboard → Agent Action
```

---

## 🔐 Access Control

| Area | Public | Admin | Agent |
|------|--------|-------|-------|
| Home, Listings, Properties | ✅ | ✅ | ✅ |
| Contact Form | ✅ | ✅ | ✅ |
| Admin Dashboard | ❌ | ✅ | ✅ |
| Leads Management | ❌ | ✅ | ✅ |
| Properties Management | ❌ | ✅ | ✅ |

---

## 🎨 Design System Map

```
Colors:
├── Primary (Navy): #334e68, #627d98
├── Accent (Gold): #f59e0b, #d97706
└── Neutral (Warm): #fafaf9, #f5f5f4

Typography:
├── Headings: Lora (serif)
└── Body: Inter (sans-serif)

Components:
├── Buttons: 5 variants
├── Cards: Flexible structure
├── Badges: 6 color variants
└── Forms: Consistent styling
```

---

**Complete sitemap showing all 12 pages, 5 API endpoints, 20+ components, and user flows.** ✅
