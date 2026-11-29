# Tasks: The Property Adviser

## Document status
**In Progress** — Phase 1 started

## Overview
This document breaks down the implementation into concrete tasks organized by delivery phases. Each task includes acceptance criteria and dependencies.

---

## Phase 1: Design System, Home, Listings, Property Detail

### 1.1 Foundation Setup ✅
- [x] Initialize Next.js project with TypeScript
- [x] Install dependencies (Tailwind, Prisma, ESLint, Prettier)
- [x] Configure Tailwind with design tokens
- [x] Set up TypeScript paths (@/* aliases)
- [x] Create directory structure
- [x] Configure Next.js (image optimization, etc.)
- [x] Create design tokens config
- [x] Create site config
- [x] Create constants config
- [x] Set up global CSS with custom styles
- [x] Create root layout with fonts (Inter, Lora)

### 1.2 Base UI Components (In Progress)
- [x] Button component with variants
- [ ] Input component (text, email, tel, number)
- [ ] Select/Dropdown component
- [ ] Card component
- [ ] Badge component
- [ ] Modal/Dialog component
- [ ] Checkbox component
- [ ] Label component
- [ ] Textarea component

**Acceptance:** All components have proper TypeScript types, accessibility attributes (ARIA), and keyboard navigation.

### 1.3 Layout Components
- [ ] Header (desktop: full nav, mobile: hamburger)
- [ ] Footer (4 columns on desktop, stacked on mobile)
- [ ] Mobile Navigation (slide-in drawer)
- [ ] Container component (max-width, responsive padding)

**Acceptance:** Header and footer render correctly on all breakpoints (360px, 768px, 1280px, 1440px).

### 1.4 Home Page
- [ ] Hero section with search form
  - [ ] Location dropdown
  - [ ] Property type segmented control
  - [ ] BHK multi-select
  - [ ] Budget range slider
  - [ ] Submit button → navigate to /listings
- [ ] Featured New Projects section (3-4 property cards)
- [ ] Featured Resale section (3-4 property cards)
- [ ] Popular Areas section (grid of 4-6 areas)
- [ ] Why Choose Us section (3-5 value propositions with icons)
- [ ] Recent Blog Posts section (2-3 blog cards)

**Acceptance:** Home page loads in <2s on 3G. Lighthouse score ≥90 (mobile and desktop). All sections responsive.

### 1.5 Property Components
- [ ] PropertyCard component
  - [ ] Image with lazy loading
  - [ ] Badge overlay (Ready/Under Construction)
  - [ ] Title, location, price
  - [ ] BHK configurations
  - [ ] "View Details" button
  - [ ] Hover effects (desktop only)
- [ ] PropertyGallery component (lightbox with thumbnails)
- [ ] PropertyFilters component
  - [ ] Desktop: left sidebar
  - [ ] Mobile: bottom sheet
  - [ ] Filters: area, type, BHK, budget, possession, status
  - [ ] Apply/Reset buttons
- [ ] FilterChips component (active filters, removable)
- [ ] EMI Calculator component
- [ ] SimilarProperties component

**Acceptance:** PropertyCard renders with placeholder images. Filters update URL query params. EMI calculator computes correctly.

### 1.6 Listings Page
- [ ] Create /listings route
- [ ] Integrate PropertyFilters (sidebar on desktop, bottom sheet on mobile)
- [ ] Display FilterChips (active filters)
- [ ] Property grid (1 column mobile, 2 tablet, 3-4 desktop)
- [ ] Sorting dropdown (price low-high, price high-low, newest, possession)
- [ ] Pagination component (12 per page)
- [ ] Empty state ("No properties found, try adjusting filters")
- [ ] Loading skeleton

**Acceptance:** Filters are shareable via URL. Pagination preserves filters. Empty state displays helpful message.

### 1.7 Property Detail Page
- [ ] Create /property/[slug] route
- [ ] Property gallery (large image + thumbnails)
- [ ] Property information section
  - [ ] Title, location, price
  - [ ] Configurations (BHK, size, price per config)
  - [ ] Floor plans (if available)
  - [ ] Amenities list
  - [ ] Possession year
  - [ ] MahaRERA number (if available)
  - [ ] Status badge
  - [ ] Description
  - [ ] Location map (placeholder for now)
- [ ] Sticky enquiry panel (desktop right sidebar, mobile bottom bar)
  - [ ] "Book Site Visit" button
  - [ ] "WhatsApp Us" button
  - [ ] "Ask the Assistant" button
  - [ ] Contact phone number
- [ ] EMI Calculator
- [ ] Similar Properties section
- [ ] 404 handling for invalid slugs

**Acceptance:** Property detail page renders with all sections. Sticky panel works on desktop and mobile. Gallery lightbox functional.

### 1.8 Static Pages
- [ ] About page (/about)
- [ ] Contact page (/contact) with office addresses, map placeholders, phone, hours
- [ ] Privacy Policy page (/privacy)
- [ ] Terms of Service page (/terms)

**Acceptance:** All pages have proper meta tags, mobile-responsive, accessible.

### 1.9 Placeholder Images & Assets
- [ ] Create placeholder property images (3-5 variations)
- [ ] Add property type icons
- [ ] Add amenity icons
- [ ] Add "coming soon" placeholders for missing images

**Acceptance:** Placeholder images are WebP format, properly sized, with alt text.

### 1.10 Responsive Testing
- [ ] Test all pages at 360px width (mobile)
- [ ] Test all pages at 768px width (tablet)
- [ ] Test all pages at 1280px width (laptop)
- [ ] Test all pages at 1440px width (desktop)
- [ ] Test all pages at 1920px width (wide desktop)
- [ ] Verify no horizontal scrolling at any breakpoint

**Acceptance:** Screenshots captured at each breakpoint. No layout issues.

### 1.11 Accessibility Audit (Phase 1)
- [ ] Keyboard navigation test (Tab, Shift+Tab, Enter, Escape)
- [ ] Focus indicators visible on all interactive elements
- [ ] Screen reader test (VoiceOver on macOS or NVDA on Windows)
- [ ] Alt text for all images
- [ ] ARIA labels for icon-only buttons
- [ ] Heading hierarchy (h1 → h2 → h3)
- [ ] Color contrast check (WCAG AA)
- [ ] Form labels visible and associated

**Acceptance:** All interactive elements keyboard-accessible. Screen reader announces content correctly.

### 1.12 Performance Optimization (Phase 1)
- [ ] Lazy load below-the-fold images
- [ ] Use Next.js Image component with responsive sizes
- [ ] WebP format with JPEG fallback
- [ ] Minimize client-side JavaScript (use Server Components)
- [ ] Run Lighthouse audit on Home, Listings, Property Detail

**Acceptance:** Lighthouse Performance ≥90 on mobile and desktop.

---

## Phase 2: Database, Admin, Lead Capture

### 2.1 Database Setup
- [ ] Create Prisma schema (all models from design.md)
- [ ] Configure PostgreSQL connection (local or Neon)
- [ ] Run initial migration
- [ ] Create seed script with 5 sample properties
- [ ] Run seed: `pnpm prisma db seed`

**Acceptance:** Database populated with 5 properties. All relations work.

### 2.2 Database Utilities
- [ ] Create Prisma client singleton (src/lib/db.ts)
- [ ] Create property queries (getProperties, getPropertyBySlug, getFeaturedProperties)
- [ ] Create lead queries (createLead, updateLead, getLeads, getLeadById)
- [ ] Add error handling and logging

**Acceptance:** All queries tested with sample data. Error handling works.

### 2.3 Property CRUD (Admin)
- [ ] Create admin layout with navigation
- [ ] Create /admin/properties page (list all properties)
- [ ] Create /admin/properties/new page (add property form)
- [ ] Create /admin/properties/[id]/edit page (edit property form)
- [ ] Implement image upload (store in public/images/properties/)
- [ ] Implement soft delete

**Acceptance:** Admin can add, edit, delete properties. Images upload successfully.

### 2.4 Lead Capture Forms
- [ ] Site Visit Booking form component
  - [ ] Name, phone, preferred date, time slot
  - [ ] Consent checkbox
  - [ ] Submit → create Lead + SiteVisit records
  - [ ] Success message
- [ ] Contact Form component
  - [ ] Name, phone, email, message
  - [ ] Consent checkbox
  - [ ] Submit → create Lead record
  - [ ] Success message
- [ ] Validation with Zod
- [ ] Error handling and display

**Acceptance:** Forms validate inputs. Leads created in database. Consent stored.

### 2.5 Admin Authentication
- [ ] Simple session-based auth (email + password)
- [ ] /admin/login page
- [ ] Password hashing with bcrypt
- [ ] Session token stored in HTTP-only cookie
- [ ] Middleware to protect /admin/* routes
- [ ] Redirect unauthenticated users to /admin/login

**Acceptance:** Admin can log in. Session expires after 8 hours. Unauthorized users redirected.

### 2.6 Admin Dashboard
- [ ] Create /admin/dashboard page
- [ ] Display metrics: total leads, Hot/Warm/Cold breakdown, today's new leads
- [ ] Recent leads table (10 most recent)
- [ ] Link to view all leads

**Acceptance:** Dashboard displays correct counts. Links navigate to lead list.

### 2.7 Leads Management
- [ ] Create /admin/leads page
  - [ ] Data table with sortable columns
  - [ ] Filters: score, date range, pipeline stage, source
  - [ ] Search by name or phone
  - [ ] Pagination (20 per page)
  - [ ] Export to CSV button
- [ ] Create /admin/leads/[id] page
  - [ ] Display all lead details
  - [ ] Conversation history
  - [ ] Site visit bookings
  - [ ] Notes section (add, view)
  - [ ] Activity timeline
  - [ ] Pipeline stage dropdown (update)
  - [ ] "Take Over Conversation" button (placeholder for Phase 3)

**Acceptance:** Leads filterable and searchable. Lead detail page shows all data. Notes can be added.

### 2.8 Lead Scoring Implementation
- [ ] Create scoring logic (src/lib/leads/scoring.ts)
- [ ] Implement Hot/Warm/Cold rules (see design.md)
- [ ] Parse budget from various formats ("80 lakh", "1 crore", "80L-1Cr")
- [ ] Check after-hours enquiry (7 PM - 10 AM IST)
- [ ] Auto-score on lead create/update

**Acceptance:** Unit tests pass for all scoring scenarios. Leads scored correctly.

### 2.9 CSV Export
- [ ] Implement /api/leads/export endpoint
- [ ] Generate CSV with columns: Lead ID, Name, Phone, Budget, Area, BHK, Score, Pipeline, Source, Dates
- [ ] Apply filters from query params
- [ ] Return as downloadable file

**Acceptance:** CSV downloads with filtered data. Opens correctly in Excel.

### 2.10 Unit Tests (Phase 2)
- [ ] Test lead scoring logic (10+ test cases)
- [ ] Test budget parsing
- [ ] Test phone number normalization
- [ ] Test Zod validation schemas
- [ ] Run: `pnpm test:unit`

**Acceptance:** All tests pass. Coverage >80% for business logic.

---

## Phase 3: Web AI Assistant

### 3.1 LLM Provider Interface
- [ ] Create provider interface (src/lib/ai/provider.ts)
- [ ] Implement OpenAIProvider
- [ ] Implement AnthropicProvider (optional)
- [ ] Factory function to get provider from env
- [ ] Create environment validation for LLM keys

**Acceptance:** Provider interface works with OpenAI. Easy to swap providers.

### 3.2 AI Assistant Logic
- [ ] Create system prompt (src/lib/ai/prompts.ts)
- [ ] Define function calling tools (search_properties, book_site_visit, etc.)
- [ ] Implement processUserMessage function
- [ ] Extract lead information from conversation
- [ ] Implement consent flow logic
- [ ] Implement guardrails (no fact invention, no data leakage)

**Acceptance:** Assistant responds to user messages. Extracts lead info. Asks for consent.

### 3.3 Chat API Endpoint
- [ ] Create POST /api/chat route
- [ ] Accept: conversationId (optional), message, leadId (optional), channel
- [ ] Validate with Zod
- [ ] Rate limit (10 req/min per IP)
- [ ] Call processUserMessage
- [ ] Store messages in database
- [ ] Return: conversationId, assistant message, leadId

**Acceptance:** API responds with assistant message. Conversation stored in DB.

### 3.4 Chat UI Component
- [ ] Create ChatWindow component (desktop: docked 400px, mobile: full-screen)
- [ ] Create MessageBubble component (user right, assistant left)
- [ ] Create TypingIndicator component
- [ ] Create PropertyCardCompact component (for assistant suggestions)
- [ ] Floating chat icon button
- [ ] Send message on Enter key
- [ ] Scroll to bottom on new message
- [ ] Preserve conversation in session

**Acceptance:** Chat window opens/closes. Messages display correctly. Property cards render.

### 3.5 Lead Extraction
- [ ] Extract name from conversation
- [ ] Extract phone from conversation (normalize to E.164)
- [ ] Extract budget (various formats)
- [ ] Extract areas
- [ ] Extract BHK preferences
- [ ] Extract timeline
- [ ] Create or update lead record

**Acceptance:** Lead info extracted accurately from natural language. Merged by phone.

### 3.6 Function Calling Implementation
- [ ] Implement search_properties tool (query database)
- [ ] Implement book_site_visit tool (create SiteVisit record)
- [ ] Implement request_callback tool (create Lead with callback request)
- [ ] Implement handoff_to_agent tool (mark conversation for takeover)
- [ ] Handle tool results and format for LLM

**Acceptance:** Tools execute correctly. Results returned to LLM for final response.

### 3.7 Guardrails Testing
- [ ] Test prompt injection attempts
- [ ] Test data leakage attempts (show all leads)
- [ ] Test fact invention (ask unknown property detail)
- [ ] Test off-topic questions (prime minister)
- [ ] Run automated guardrail test suite

**Acceptance:** All guardrail tests pass. Assistant never leaks data or invents facts.

### 3.8 Integration with Property Pages
- [ ] Add chat icon to Property Detail page
- [ ] Add chat icon to Listings page
- [ ] Add chat icon to Header (desktop and mobile)
- [ ] Pre-fill context when opened from property page

**Acceptance:** Chat opens from multiple pages. Context aware of current property.

### 3.9 Fallback Form
- [ ] Display fallback form if LLM fails
- [ ] Form fields: name, phone, message
- [ ] Submit → create lead
- [ ] Confirmation message

**Acceptance:** Fallback form displays on LLM error. Lead created successfully.

---

## Phase 4: WhatsApp, Site Visit Booking, Alerts

### 4.1 WhatsApp Client
- [ ] Create WhatsAppClient class (src/lib/whatsapp/client.ts)
- [ ] Implement sendTextMessage
- [ ] Implement sendTemplateMessage
- [ ] Handle errors and retries

**Acceptance:** Messages sent successfully to test number.

### 4.2 WhatsApp Webhook
- [ ] Create POST /api/webhooks/whatsapp route
- [ ] Implement webhook verification (GET handler)
- [ ] Verify X-Hub-Signature-256
- [ ] Parse incoming messages
- [ ] Check idempotency (message ID)
- [ ] Find or create Lead by phone
- [ ] Find or create Conversation
- [ ] Save incoming Message
- [ ] Process with AI or notify agent (if taken over)
- [ ] Send reply via WhatsAppClient
- [ ] Return 200 OK to Meta

**Acceptance:** Webhook receives messages. Signature verified. Replies sent. Duplicates ignored.

### 4.3 Opt-Out Handling
- [ ] Detect STOP keywords
- [ ] Save to WhatsAppOptOut table
- [ ] Send confirmation message
- [ ] Prevent future messages to opted-out numbers
- [ ] Display warning in admin if opted out

**Acceptance:** STOP keyword triggers opt-out. No messages sent after opt-out.

### 4.4 Mock Mode
- [ ] Create MockWhatsAppClient (src/lib/whatsapp/mock.ts)
- [ ] Log messages to console instead of sending
- [ ] Enable with WHATSAPP_MOCK_MODE=true
- [ ] Display banner in admin when mock mode active

**Acceptance:** Mock mode works without Meta credentials. Messages logged.

### 4.5 Site Visit Booking (Enhanced)
- [ ] Allow site visit booking via chat (web and WhatsApp)
- [ ] Show available slots (exclude past, before 10 AM, after 7 PM)
- [ ] Create SiteVisit record
- [ ] Send confirmation message (WhatsApp or web chat)

**Acceptance:** Site visit booked via chat. Confirmation sent.

### 4.6 Hot Lead Alerts
- [ ] Create alert logic (src/lib/leads/alerts.ts)
- [ ] Send email when Hot lead created (<2 min)
- [ ] Email includes: name, phone, budget, area, BHK, link to lead detail
- [ ] Configure email service (Resend, Sendgrid, or SMTP)

**Acceptance:** Email sent within 2 minutes of Hot lead creation.

### 4.7 Daily Summary
- [ ] Create summary logic (src/lib/leads/summary.ts)
- [ ] Generate summary at 9:30 AM IST (use cron or scheduled job)
- [ ] Include: total overnight leads (7 PM - 9:30 AM), Hot/Warm/Cold breakdown, top 5 Hot leads
- [ ] Send email to all active agents

**Acceptance:** Summary email sent at 9:30 AM with correct data.

### 4.8 Agent Takeover
- [ ] Implement /api/leads/[id]/takeover endpoint
- [ ] Mark conversation as AGENT_TAKEN_OVER
- [ ] Send message to user: "A team member is now handling your enquiry"
- [ ] Stop AI from responding
- [ ] Route new messages to agent's inbox (admin dashboard)

**Acceptance:** Agent can take over. AI stops responding. User notified.

### 4.9 Agent Reply (from Admin)
- [ ] Add "Reply" UI in lead detail conversation view
- [ ] Textarea + Send button
- [ ] Submit → create Message with role=AGENT
- [ ] Send via WhatsApp or web chat (depending on channel)

**Acceptance:** Agent can reply from admin. Message delivered to user.

### 4.10 24-Hour Window Compliance
- [ ] Track last user message timestamp
- [ ] Allow free-form replies within 24 hours
- [ ] After 24 hours, show template message options only
- [ ] Display warning if window expired

**Acceptance:** Admin UI shows window status. Templates required after expiry.

---

## Phase 5: Testing, Accessibility, Performance, Deployment

### 5.1 Unit Tests (Complete)
- [ ] Lead scoring (all scenarios)
- [ ] Phone normalization
- [ ] Budget parsing
- [ ] Consent tracking
- [ ] Property search query building
- [ ] Run: `pnpm test:unit`
- [ ] Achieve >80% coverage

**Acceptance:** All unit tests pass. Coverage report generated.

### 5.2 Integration Tests
- [ ] POST /api/chat (send message, receive reply)
- [ ] POST /api/webhooks/whatsapp (verify signature, process message, handle duplicates)
- [ ] GET /api/leads (list, filter, search)
- [ ] POST /api/leads (create with consent)
- [ ] Run: `pnpm test:integration`

**Acceptance:** All integration tests pass. API contracts stable.

### 5.3 End-to-End Tests (Playwright)
- [ ] Test 1: Home → search → listings → property detail → book site visit (mobile 360px, desktop 1440px)
- [ ] Test 2: Property detail → chat → ask for 2 BHK → suggestions → provide name/phone → consent → lead created
- [ ] Test 3: Admin login → leads dashboard → open lead → take over → send reply
- [ ] Run: `pnpm test:e2e`
- [ ] Capture screenshots at each breakpoint

**Acceptance:** All E2E tests pass. Visual regression baselines captured.

### 5.4 Lighthouse CI
- [ ] Set up Lighthouse CI in GitHub Actions
- [ ] Audit: Home (mobile + desktop)
- [ ] Audit: Listings (mobile + desktop)
- [ ] Audit: Property Detail (mobile + desktop)
- [ ] Fail if Performance, Accessibility, or SEO <90

**Acceptance:** CI passes. All pages score ≥90.

### 5.5 Accessibility Audit (Complete)
- [ ] Manual keyboard navigation test (all pages)
- [ ] Screen reader test with VoiceOver (macOS) or NVDA (Windows)
- [ ] Automated checks with axe DevTools
- [ ] Color contrast verification (WCAG AA)
- [ ] Focus management (modals, dropdowns)
- [ ] Form error announcements

**Acceptance:** No critical accessibility issues. WCAG 2.1 AA compliant.

### 5.6 Performance Optimization (Complete)
- [ ] Optimize images (WebP, lazy loading, responsive sizes)
- [ ] Minimize JavaScript bundle (use Server Components where possible)
- [ ] Implement caching strategy (ISR for static pages)
- [ ] Database query optimization (indexes, select only needed fields)
- [ ] Re-run Lighthouse

**Acceptance:** Lighthouse Performance ≥90 on all tested pages.

### 5.7 Environment Variables & Configuration
- [ ] Create .env.example with all required keys
- [ ] Document each variable (comments)
- [ ] Implement environment validation (src/lib/env.ts with Zod)
- [ ] Test with missing variables (should throw error)

**Acceptance:** .env.example complete. App refuses to start if required vars missing.

### 5.8 Documentation
- [ ] README.md with setup instructions
- [ ] Database setup guide (Prisma migrations, seeding)
- [ ] Environment variables guide
- [ ] Development guide (run locally, mock mode)
- [ ] Deployment guide (Vercel + self-hosted)
- [ ] Testing guide (run unit, integration, E2E tests)

**Acceptance:** Another developer can clone repo and run locally following README.

### 5.9 Deployment (Staging)
- [ ] Deploy to Vercel staging environment
- [ ] Configure environment variables
- [ ] Run database migrations on staging DB
- [ ] Seed staging DB with test data
- [ ] Test full flow on staging (web chat + WhatsApp in mock mode)

**Acceptance:** Staging environment functional. No errors in logs.

### 5.10 Deployment (Production)
- [ ] Set up production database (Neon, Railway, or AWS RDS)
- [ ] Run migrations on production DB
- [ ] Configure production environment variables (LLM API key, WhatsApp credentials, etc.)
- [ ] Deploy to Vercel production
- [ ] Test critical flows on production
- [ ] Monitor logs for errors

**Acceptance:** Production site live. No critical errors. Lighthouse scores ≥90.

---

## Backlog (Future Enhancements)

### Blog System
- [ ] Create Blog model in Prisma
- [ ] Admin CRUD for blog posts
- [ ] Rich text editor (Tiptap or similar)
- [ ] /blog page (list)
- [ ] /blog/[slug] page (detail)
- [ ] Featured image upload

### Advanced Features
- [ ] Multi-language UI (Hindi, Marathi)
- [ ] Buyer portal (saved searches, favorites)
- [ ] Advanced analytics dashboard
- [ ] Email drip campaigns
- [ ] Video tours / 360° views
- [ ] Online token payment integration
- [ ] Mortgage calculator with bank API integration
- [ ] Voice assistant

---

## Notes

- **Testing strategy**: Write tests alongside features, not at the end.
- **Accessibility**: Test with keyboard and screen reader continuously, not just in Phase 5.
- **Performance**: Monitor Lighthouse scores after each phase.
- **Deployment**: Use preview deployments (Vercel) to test features before merging to main.
- **Dependencies**: Some tasks block others (e.g., can't test chat API without database).

---

## Current Status

**Phase 1:** In Progress (foundation complete, building components)
**Next up:** Finish base UI components, then layout components, then home page.
