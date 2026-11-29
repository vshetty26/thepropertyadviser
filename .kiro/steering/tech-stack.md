# Tech Stack: The Property Adviser

## Frontend
- **Next.js 15** (App Router, React Server Components)
- **TypeScript** (strict mode)
- **Tailwind CSS** with custom design tokens
- **Radix UI** primitives for accessible components
- **Framer Motion** (subtle, respects `prefers-reduced-motion`)

## Backend
- **Next.js API Routes** for REST endpoints
- **Server Actions** for form submissions and mutations
- **PostgreSQL** (hosted on Neon, Railway or similar)
- **Prisma** ORM with type-safe queries

## AI & Integration
- **LLM provider interface**: Abstract layer supporting OpenAI, Anthropic, Google, local models. Configured via environment variables.
- **WhatsApp Business Platform**: Meta Cloud API with webhook verification, signature validation, idempotent message processing
- **Mock mode**: Full local development without Meta credentials

## Validation & Testing
- **Zod**: Schema validation for forms, API payloads, environment variables
- **Vitest**: Unit and integration tests
- **Playwright**: End-to-end tests at 360px, 768px, 1280px, 1366px, 1440px, 1920px
- **Lighthouse CI**: Automated performance, accessibility, SEO checks

## Security
- **Environment variables** only, never committed
- **Rate limiting** via Upstash Redis or in-memory (Vercel KV compatible)
- **Input sanitization** at every boundary
- **Role-based access control** for admin routes
- **Webhook signature verification**

## Deployment
- **Vercel** (recommended) or any Node.js host
- **GitHub Actions** for CI: linting, type checking, tests, Lighthouse
- **Preview deployments** for every pull request

## Development
- **pnpm** (fast, disk-efficient)
- **ESLint** + **Prettier**
- **Husky** + **lint-staged** for pre-commit checks
- **TypeScript path aliases** (`@/components`, `@/lib`, etc.)
