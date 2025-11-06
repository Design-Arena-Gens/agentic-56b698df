# Lead Generation AI Agent

An end-to-end Next.js application that lets any business spin up an AI-powered lead generation teammate. Feed it your positioning, capture qualified leads, export deal pipelines, and deploy instantly to Vercel.

## ✨ Highlights

- Conversational agent that adapts to your ICP, tone, and CTA.
- Lead capture module with CSV export for manual or CRM import.
- Configurable value proposition board to keep messaging aligned.
- Tailwind-powered responsive UI optimized for sales teams.
- Optional OpenAI integration for high-quality copy (with graceful fallback when no key is provided).

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to train the agent, capture leads, and generate outreach.

### Environment Variables

Set `OPENAI_API_KEY` to unlock advanced copy generation. Without it, the agent uses a rules-based fallback so the experience still works locally.

## 🧱 Project Structure

```
app/                 # App Router routes & layouts
├─ api/              # Edge-ready agent + lead endpoints
components/          # Client-side UI components
context/             # Shared state for business configuration
lib/                 # AI wrapper & lead persistence utilities
data/leads.json      # File-based lead storage (auto-created)
```

## 📦 Scripts

- `npm run dev` – Local development server.
- `npm run build` – Production build.
- `npm start` – Run the production server.
- `npm run lint` – Static analysis.

## 🔌 Deployment

The project is optimized for Vercel. After setting any required secrets (`OPENAI_API_KEY`), run:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-56b698df
```

## 📄 License

MIT
