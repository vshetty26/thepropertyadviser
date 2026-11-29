# The Property Adviser

A premium real estate website with 24x7 AI-powered lead generation for Navi Mumbai and Panvel properties.

## Features

- 🏠 **Property Listings** - New projects, resale, rentals, and commercial properties
- 🤖 **24x7 AI Assistant** - Instant responses via web chat and WhatsApp
- 📱 **Fully Responsive** - Mobile-first design, optimized for all screen sizes
- 🎯 **Smart Lead Scoring** - Automatic Hot/Warm/Cold classification
- 📊 **Admin Dashboard** - Manage leads, conversations, and properties
- ♿ **Accessible** - WCAG 2.1 AA compliant
- ⚡ **Fast** - Lighthouse score 90+ on mobile and desktop

## Tech Stack

- **Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes, Server Actions
- **Database:** PostgreSQL with Prisma ORM
- **AI:** Provider-agnostic interface (OpenAI, Anthropic, Google)
- **Messaging:** WhatsApp Business Platform
- **Testing:** Vitest, Playwright
- **Deployment:** Vercel (recommended) or any Node.js host

## Getting Started

### Prerequisites

- Node.js 18+ (24.4.1 recommended)
- PostgreSQL database
- pnpm (or npm/yarn)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd thepropertyadviser
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required variables:
- `DATABASE_URL` - PostgreSQL connection string
- `LLM_PROVIDER` - Choose: openai, anthropic, or google
- `OPENAI_API_KEY` (or ANTHROPIC_API_KEY or GOOGLE_API_KEY)
- `WHATSAPP_MOCK_MODE=true` (for local development)

4. **Set up the database**

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push

# Seed sample data
pnpm db:seed
```

5. **Run the development server**

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Credentials

After seeding, you can log in to the admin panel at `/admin/login`:

- **Email:** admin@thepropertyadviser.com
- **Password:** admin123

**⚠️ Change these credentials in production!**

## Project Structure

```
thepropertyadviser/
├── .kiro/steering/      # Project steering documents
├── prisma/              # Database schema and migrations
├── src/
│   ├── app/             # Next.js App Router pages
│   ├── components/      # React components
│   │   ├── ui/          # Base UI components
│   │   ├── property/    # Property-specific components
│   │   ├── chat/        # Chat UI components
│   │   ├── admin/       # Admin dashboard components
│   │   └── layout/      # Layout components
│   ├── lib/             # Utilities and business logic
│   │   ├── ai/          # AI provider interface
│   │   ├── whatsapp/    # WhatsApp client and webhook
│   │   └── leads/       # Lead scoring and management
│   ├── config/          # Configuration files
│   └── types/           # TypeScript types
├── tests/               # Test files
│   ├── unit/            # Unit tests (Vitest)
│   ├── integration/     # Integration tests
│   └── e2e/             # End-to-end tests (Playwright)
└── public/              # Static assets
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint
- `pnpm type-check` - Run TypeScript type checking
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:push` - Push schema changes to database
- `pnpm db:seed` - Seed database with sample data
- `pnpm db:studio` - Open Prisma Studio (database GUI)

## Development Guide

### Mock Mode (WhatsApp)

For local development without WhatsApp credentials, set:

```
WHATSAPP_MOCK_MODE=true
```

This will log WhatsApp messages to the console instead of sending them.

### Adding Properties

1. Log in to the admin panel (`/admin/login`)
2. Navigate to Properties
3. Click "Add Property"
4. Fill in details and upload images
5. Save

### Testing Lead Capture

1. Visit a property detail page
2. Click "Book Site Visit"
3. Fill the form and submit
4. Check the admin dashboard for the new lead

### Database Migrations

After changing `prisma/schema.prisma`:

```bash
pnpm db:push
```

For production, use proper migrations:

```bash
npx prisma migrate dev --name describe_your_changes
```

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables
4. Deploy

Vercel will automatically:
- Build the Next.js app
- Set up preview deployments for PRs
- Configure edge functions

### Self-Hosted

1. Build the application:

```bash
pnpm build
```

2. Start the server:

```bash
pnpm start
```

3. Use PM2 or similar for process management:

```bash
pm2 start npm --name "thepropertyadviser" -- start
```

4. Set up Nginx reverse proxy:

```nginx
server {
    listen 80;
    server_name thepropertyadviser.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## WhatsApp Setup

1. Create a Meta Business account
2. Set up WhatsApp Business Platform app
3. Get phone number ID and access token
4. Configure webhook URL: `https://your-domain.com/api/webhooks/whatsapp`
5. Set webhook secret in environment variables
6. Subscribe to `messages` webhook events

## Testing

### Unit Tests

```bash
pnpm test:unit
```

### Integration Tests

```bash
pnpm test:integration
```

### End-to-End Tests

```bash
pnpm test:e2e
```

## Performance

Target Lighthouse scores:
- **Performance:** 90+
- **Accessibility:** 90+
- **Best Practices:** 90+
- **SEO:** 90+

Tested at breakpoints: 360px, 768px, 1280px, 1366px, 1440px, 1920px

## Accessibility

- WCAG 2.1 AA compliant
- Keyboard navigation
- Screen reader support
- Focus management
- Color contrast 4.5:1 minimum

## Security

- Environment variables for secrets
- Rate limiting on API endpoints
- Input validation with Zod
- SQL injection protection (Prisma)
- XSS prevention
- CSRF protection
- Webhook signature verification

## Documentation

- `requirements.md` - User stories and acceptance criteria
- `design.md` - Technical architecture and design specifications
- `tasks.md` - Implementation tasks and progress tracking

## Support

For questions or issues:

- **Email:** info@thepropertyadviser.com
- **Phone:** +91 97687 68795

## License

Proprietary - All rights reserved

---

**Built with ❤️ for The Property Adviser**
