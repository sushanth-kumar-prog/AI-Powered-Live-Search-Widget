# AI-Powered Live Search Widget 🚀

Embeddable JavaScript widget that adds **semantic AI search** to *any website* using OpenAI RAG (Retrieval Augmented Generation).

## Features
- 💬 **Floating Chat Bubble**: "Ask anything about this page"
- 🧠 **Smart Context**: Scrapes page content and answers using GPT-4o-mini
- ⚡ **Streaming**: Instant word-by-word responses via Socket.io
- 🔌 **Easy Embed**: Just one line of code

## Tech Stack
- **Widget**: Vanilla JS (Zero dependencies)
- **Backend**: Node.js, Express, Socket.io
- **AI**: OpenAI (Embeddings + Chat Completion)
- **Database**: MongoDB (Data), Redis (Cache)

## Quick Start (Development)

### Backend
```bash
cd backend
npm install
npm start
```

### Widget
```bash
cd widget
npm install
npm run build
```

### Dashboard
```bash
cd dashboard
npm install
npm run dev
```

## Embed Code
```html
<script src="http://localhost:3000/widget.js" data-key="site-dev-123"></script>
```
