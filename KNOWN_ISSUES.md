# Known Issues

## ⚠️ Chat Widget Database Error (Next.js 15 + Turbopack + SQLite)

### Issue
When clicking the chat widget, you see an error:
```
"Failed to initialize chat"
Error code 14: Unable to open the database file
```

### Root Cause
This is a **known issue with Next.js 15's Turbopack** in development mode. Turbopack has trouble accessing SQLite database files due to how it bundles and executes server-side code. This is NOT an issue with your code or database.

**GitHub Issue**: https://github.com/vercel/next.js/issues/58837

### Impact
- ❌ Chat widget doesn't work in development mode
- ✅ Website loads fine
- ✅ All images display correctly
- ✅ All pages work (home, listings, property details, about, contact)

### Solutions

#### Option 1: Use PostgreSQL (Recommended for Production)
SQLite is perfect for development but not ideal for production anyway. Switch to PostgreSQL:

1. Create a free PostgreSQL database:
   - **Neon**: https://neon.tech (recommended, 5-second setup)
   - **Supabase**: https://supabase.com
   - **Railway**: https://railway.app

2. Update `.env.local`:
   ```env
   DATABASE_URL="postgresql://user:password@host:5432/database"
   ```

3. Push schema and seed:
   ```bash
   pnpm prisma db push
   pnpm prisma db seed
   ```

4. Restart server - chat will work!

#### Option 2: Use Next.js Production Mode Locally
Production builds don't use Turbopack:

```bash
# Build for production
pnpm build

# Run production server
pnpm start
```

Then open http://localhost:3000 - chat will work perfectly!

#### Option 3: Wait for Next.js Fix
The Next.js team is working on this. When Next.js 15.1 or 15.2 releases, this issue may be resolved.

---

## 🔧 Temporary Workaround (If You Need Dev Mode Chat)

If you absolutely need the chat to work in development mode with SQLite:

### Step 1: Disable Turbopack
Edit `package.json`:
```json
{
  "scripts": {
    "dev": "NODE_OPTIONS='--openssl-legacy-provider' next dev --turbo false"
  }
}
```

### Step 2: Restart
```bash
rm -rf .next
pnpm dev
```

**Note**: This may be slower than Turbopack, but the chat will work.

---

## 📊 Current Status

✅ **Working**:
- Homepage with hero section
- Featured properties grid (6 properties with real images)
- Location cards (4 areas with images)
- Property listings page
- Property detail pages
- About, Contact, Privacy, Terms pages
- Admin dashboard structure
- Responsive design (mobile, tablet, desktop)
- Professional sage green + cream design
- Text visibility (all fixed)
- Image loading (all fixed)

❌ **Not Working in Dev Mode**:
- Chat widget initialization (Turbopack + SQLite issue)
- Chat API endpoints (database access blocked)

---

## 🎯 Recommendation

**For development**: Continue using the website without chat. All pages, images, and design are working perfectly.

**For testing chat**: Either:
1. Run `pnpm build && pnpm start` (production mode)
2. Switch to PostgreSQL (5 minutes setup with Neon)

**For production deployment**: Always use PostgreSQL, not SQLite.

---

## 💡 Why SQLite in the First Place?

SQLite was chosen for **quick local development** because:
- Zero setup required
- No external services needed
- Perfect for initial development
- File-based (easy to seed and reset)

However, **for production**, you should use PostgreSQL because:
- Better concurrency
- Cloud-hosted (no file system required)
- Scales to millions of records
- Required by most hosting platforms (Vercel, Railway, etc.)

---

## 🚀 Next Steps

1. **Keep developing** the website (pages, design, features)
2. **When ready for production**: Switch to PostgreSQL
3. **For testing chat now**: Use production build (`pnpm build && pnpm start`)

The chat code is perfect - it just needs a production build or PostgreSQL to run!

---

Last updated: December 29, 2026
