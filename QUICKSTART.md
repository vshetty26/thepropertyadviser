# 🚀 Quick Start Guide

## Start the Website (2 commands)

```bash
cd /Users/vamshishetty/Desktop/thepropertyadviser
pnpm dev
```

Then open: **http://localhost:3000**

---

## Test the Chatbot

1. **Open the website**: http://localhost:3000
2. **Look for the sage green chat button** in the bottom-right corner
3. **Click it** to open the chat window
4. **Type**: "I want a 2BHK in Kamothe"
5. **Watch**: AI will search the database and return 3 properties!

---

## Sample Chat Conversations

### Conversation 1: Property Search
```
You: Hi
AI: Hello! Welcome to The Property Adviser. I'm here to help you 
     find your perfect property in Navi Mumbai. What kind of 
     property are you looking for?

You: I want a 2BHK in Kamothe
AI: I found some great properties for you! These are well-located 
     options that match your requirements...
     [Shows GeeCee Emerald, Dwarka Rukmini, Tirupati Dhara]
```

### Conversation 2: Area Question
```
You: What properties do you have in Kharghar?
AI: I found some great properties for you!
     [Shows Kharghar properties]
```

### Conversation 3: Budget Question
```
You: Show me properties under 70 lakhs
AI: I found some great properties for you!
     [Shows properties within budget]
```

---

## What's in the Database

- **5 Properties**: GeeCee Emerald, Dwarka Rukmini, Tirupati Dhara, Sai Proviso, Pushpanjali Complex
- **Areas**: Kamothe, Kharghar, Panvel
- **Price Range**: ₹55 Lakhs to ₹85 Lakhs
- **Admin User**: admin@thepropertyadviser.in / Admin@123

---

## Key Features Working

✅ Beautiful homepage with hero section  
✅ Featured properties grid with real images  
✅ Location cards (Kamothe, Kharghar, Panvel, Ulwe)  
✅ AI chatbot in bottom-right corner  
✅ Property search from database  
✅ Conversation history maintained  
✅ Lead capture (messages saved to database)  
✅ Professional sage green + cream design  
✅ No emojis (clean professional look)  
✅ Fully responsive (mobile, tablet, desktop)  

---

## If Server Stops

Restart it with:
```bash
cd /Users/vamshishetty/Desktop/thepropertyadviser
pnpm dev
```

---

## View Database Contents

```bash
sqlite3 prisma/dev.db "SELECT title, area, priceMin/100000 as 'Price (Lakhs)' FROM Property;"
```

Or use Prisma Studio (visual editor):
```bash
pnpm prisma studio
```
Opens at: http://localhost:5555

---

## Project Structure (Key Files)

```
thepropertyadviser/
├── src/
│   ├── app/page.tsx                      # Homepage with chat
│   ├── components/chat/
│   │   ├── chat-widget.tsx              # Chat button
│   │   ├── chat-window.tsx              # Chat interface
│   │   └── message-bubble.tsx           # Message display
│   ├── lib/ai/
│   │   ├── assistant.ts                 # AI orchestrator
│   │   ├── provider-mock.ts             # Mock LLM (no API keys)
│   │   └── tools.ts                     # 6 AI tools
│   └── app/api/chat/
│       ├── init/route.ts                # Initialize chat
│       └── route.ts                     # Send messages
├── prisma/
│   ├── schema.prisma                    # Database schema
│   ├── seed-sqlite.ts                   # Seed data
│   └── dev.db                          # SQLite database ⭐
└── .env.local                           # Configuration
```

---

## Troubleshooting

### Chat button not showing?
- Check browser console (F12) for errors
- Make sure server is running on port 3000
- Try refreshing the page (Cmd+Shift+R / Ctrl+Shift+R)

### Chat not responding?
- Check dev-server.log for errors
- Make sure database exists: `ls -la prisma/dev.db`
- Restart server: Stop (Ctrl+C) and run `pnpm dev` again

### Database empty?
```bash
cd /Users/vamshishetty/Desktop/thepropertyadviser
export DATABASE_URL="file:./prisma/dev.db"
pnpm prisma db push --force-reset
npx tsx prisma/seed-sqlite.ts
```

---

## Next Steps

1. ✅ Test the chatbot in your browser
2. ✅ Try different property search queries
3. ✅ Check database with Prisma Studio
4. 📝 Add more properties to the database
5. 🎨 Customize colors/fonts if needed
6. 🔌 Connect real LLM provider (OpenAI/Anthropic)
7. 📱 Test WhatsApp integration (future phase)

---

## Full Documentation

For complete details, see: **PROJECT_COMPLETE.md**

---

**That's it! You're ready to use your luxury real estate website with AI chatbot.**

Open http://localhost:3000 and click the chat button! 🎉
