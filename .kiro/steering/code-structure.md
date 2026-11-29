# Code Structure: The Property Adviser

## Directory layout
```
thepropertyadviser/
├── .kiro/
│   └── steering/           # Project steering docs
├── prisma/
│   ├── schema.prisma       # Database schema
│   ├── seed.ts             # Seed data script
│   └── migrations/
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── (public)/       # Public pages (home, listings, property, about)
│   │   ├── admin/          # Admin dashboard (auth-protected)
│   │   ├── api/            # REST endpoints
│   │   │   ├── chat/       # Web chat
│   │   │   ├── webhooks/   # WhatsApp webhook
│   │   │   └── leads/      # Lead management
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/             # Base UI components (Button, Input, Card, etc.)
│   │   ├── property/       # Property-specific (PropertyCard, PropertyGallery)
│   │   ├── chat/           # Chat UI (ChatWindow, MessageBubble)
│   │   ├── admin/          # Admin components (DataTable, LeadCard)
│   │   └── layout/         # Layout components (Header, Footer, MobileNav)
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── provider.ts        # LLM provider interface
│   │   │   ├── assistant.ts       # Assistant logic, guardrails
│   │   │   ├── prompts.ts         # System prompts
│   │   │   └── tools.ts           # Function calling definitions
│   │   ├── whatsapp/
│   │   │   ├── client.ts          # WhatsApp API client
│   │   │   ├── webhook.ts         # Webhook verification, parsing
│   │   │   ├── mock.ts            # Mock mode for local dev
│   │   │   └── templates.ts       # Approved message templates
│   │   ├── leads/
│   │   │   ├── scoring.ts         # Lead scoring rules
│   │   │   ├── alerts.ts          # Hot lead notifications
│   │   │   └── summary.ts         # Daily summary generation
│   │   ├── db.ts                  # Prisma client singleton
│   │   ├── auth.ts                # Admin authentication
│   │   ├── rate-limit.ts          # Rate limiting utilities
│   │   ├── validation.ts          # Zod schemas
│   │   └── utils.ts               # Shared utilities
│   ├── config/
│   │   ├── design-tokens.ts       # Colors, spacing, typography
│   │   ├── site.ts                # Site metadata, navigation
│   │   └── constants.ts           # Business constants (office hours, areas)
│   └── types/
│       ├── property.ts
│       ├── lead.ts
│       └── chat.ts
├── tests/
│   ├── unit/               # Vitest unit tests
│   ├── integration/        # Vitest integration tests
│   └── e2e/                # Playwright end-to-end tests
├── public/
│   ├── images/
│   │   └── placeholder/    # Placeholder property images
│   └── fonts/              # Custom fonts (if needed)
├── .env.example
├── .eslintrc.json
├── .prettierrc
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Naming conventions
- **Files**: kebab-case (`property-card.tsx`, `lead-scoring.ts`)
- **Components**: PascalCase exports (`PropertyCard`, `ChatWindow`)
- **Functions**: camelCase (`getProperties`, `scoreLeads`)
- **Types/Interfaces**: PascalCase (`Property`, `Lead`, `ChatMessage`)
- **Constants**: UPPER_SNAKE_CASE (`API_VERSION`, `MAX_RESULTS`)

## Component patterns
- **Server Components by default**: Use React Server Components for data fetching
- **Client Components explicitly**: Mark with `"use client"` only when needed (interactivity, hooks)
- **Composition over props drilling**: Use context sparingly, prefer explicit prop passing
- **Colocation**: Keep related components, hooks and utilities close to where they're used

## State management
- **Server state**: React Server Components, server actions
- **URL state**: searchParams for filters, pagination
- **Client state**: React useState, useReducer (no global state library in phase 1)
- **Form state**: React Hook Form + Zod validation

## Data flow
1. User request → Next.js route
2. Server Component fetches from Prisma (cached where appropriate)
3. Render → stream to client
4. Client interactions → server actions or API routes
5. Revalidate cache as needed

## Testing strategy
- **Unit tests**: Pure functions (scoring, validation, formatting)
- **Integration tests**: API routes, server actions, database queries
- **E2E tests**: Critical user journeys (search → property → enquiry → lead)
- **Visual regression**: Playwright screenshots at breakpoints
- **Accessibility**: Automated checks + manual keyboard navigation

## Configuration files
- `.env.local` (never committed): actual secrets
- `.env.example` (committed): required keys with placeholder values
- `src/lib/env.ts`: Zod validation of `process.env` at build time
