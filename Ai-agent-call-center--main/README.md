Flow - AI Agents for Business

---

```
flow/
├── app/
│   ├── page.tsx                 # Home page with the 7-agent carousel
│   ├── signin/page.tsx          # Auth gate for subscriptions
│   ├── features/page.tsx        # Detailed agent descriptions
│   ├── pricing/page.tsx         # Enhanced plans + custom system CTA
│   ├── dashboard/[agent]/       # Dynamic dashboards per agent
│   ├── layout.tsx               # App providers (theme, auth, language, chatbot)
│   └── globals.css              # Global styles & animations
├── components/
│   ├── dashboard/agent-dashboard.tsx
│   ├── chatbot-assistant.tsx
│   ├── language-toggle.tsx
│   ├── providers/               # Auth, Chatbot, Language contexts
│   └── ui/                      # Reusable UI elements (ShinyButton, ShineBorder, etc.)
├── hooks/use-subscription.ts    # Shared subscribe logic
└── lib/
    ├── agents.ts                # Agent slugs + pricing defaults
    ├── translations.ts          # English/Arabic copy + dashboard data
    └── utils.ts

How to Use
----------
1. `npm install` (already run to add Recharts).
2. `npm run dev` to start Next.js locally.
3. Toggle language/theme via the header controls.
4. Sign in with `mohammadnafia1@gmail.com` to unlock dashboard redirects.
5. Explore `/dashboard/ai-call-center`, `/dashboard/order-support`, … `/dashboard/sales` for the new analytics experiences.
```
