import { AgentSlug, type SubscriptionPlan } from "@/lib/agents"

export type Language = "en" | "ar"

type ChartPoint = {
  label: string
  value: number
  secondary?: number
}

type ChartCopy = {
  title: string
  subtitle?: string
  primaryLabel: string
  secondaryLabel?: string
  data: ChartPoint[]
  primaryColor: string
  secondaryColor?: string
}

type MetricCopy = {
  label: string
  value: string
  change: string
}

type ActivityCopy = {
  title: string
  time: string
  detail?: string
}

type CallLogCopy = {
  caller: string
  summary: string
  duration: string
}

type DashboardCopy = {
  description: string
  metrics: MetricCopy[]
  lineChart: ChartCopy
  barChart: ChartCopy
  activityTitle: string
  activities: ActivityCopy[]
  summaryTitle: string
  summaryLines: string[]
  callLogs?: {
    title: string
    loadLabel: string
    entries: CallLogCopy[]
  }
  integrationGuide: IntegrationGuide
}

type AgentCopy = {
  name: string
  shortDescription: string
  longDescription: string
  planDescription: string
  features: string[]
}

type QuickReply = {
  key: string
  label: string
  response: string
}

type AgentDetailCopy = {
  highlights: string[]
  workflows: string[]
  integrations: string[]
}

type DocsSection = {
  id: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  callout?: string
}

type DocsFaq = {
  question: string
  answer: string
}

type DocsCopy = {
  heroKicker: string
  heroTitle: string
  heroSubtitle: string
  tocTitle: string
  faqTitle: string
  faqHeading: string
  backToTop: string
  sections: DocsSection[]
  faq: DocsFaq[]
}

type IntegrationSnippet = {
  label: string
  code: string
}

type IntegrationGuide = {
  title: string
  description: string
  steps: string[]
  snippets: IntegrationSnippet[]
}

type AuthFlowCopy = {
  kicker: string
  heading: string
  subheading: string
  description: string
  tabs: {
    signIn: string
    signUp: string
  }
  labels: {
    email: string
    password: string
    displayName: string
  }
  actions: {
    signIn: string
    signUp: string
  }
  states: {
    signingIn: string
    signingUp: string
    signInSuccess: string
    signUpSuccess: string
  }
  errors: {
    invalidCredentials: string
    accountExists: string
    passwordShort: string
    requiredFields: string
  }
  helpers: {
    needAccount: string
    haveAccount: string
  }
}

type DashboardExtrasCopy = {
  signInPrompt: string
  last7: string
  last7Description: string
  last30: string
  last30Description: string
  sparkline: string
  apiKeys: string
  generateKey: string
  emptyKeys: string
  copy: string
  copied: string
  revoke: string
  settings: string
  rotate: string
  keyPermission: string
  lastUsed: string
  usageHistory: string
  integrationTitle: string
  integrationSteps: string
}

type AgentPricingCopy = {
  kicker: string
  backLabel: string
  scrollToPlans: string
  viewFeatures: string
  alreadySubscribed: string
  activePlanLabel: string
  renewsLabel: string
  goToDashboard: string
  authHint: string
  perksTitle: string
  perks: string[]
  planLabels: Record<SubscriptionPlan, string>
  planDescriptions: Record<SubscriptionPlan, string>
  monthlyPerks: string
  perMonthSuffix: string
  bestValue: string
  subscribeCta: string
}

type AgentFilterCategory = "all" | "support" | "security" | "hr" | "marketing" | "analytics" | "sales"
type AgentFilterSize = "all" | "small" | "medium" | "enterprise"

type TranslationTree = {
  nav: {
    home: string
    features: string
    pricing: string
    docs: string
    signIn: string
    dashboards: string
  }
  home: {
    heroKicker: string
    heroHeadline: string
    heroDescription: string
    mainHeading: string
    mainDescription: string
    agentsTitle: string
    learnMore: string
    scrollLabel: string
    carouselKicker: string
    agentsDescription: string
    agentCardLabel: string
    getStarted: string
    viewFeatures: string
  }
  featuresPage: {
    kicker: string
    heading: string
    subheading: string
    overviewTitle: string
    paragraphs: string[]
    agentsTitle: string
    cta: string
    scrollHint: string
    filters: {
      label: string
      sizeLabel: string
      categories: Record<AgentFilterCategory, string>
      sizes: Record<AgentFilterSize, string>
    }
    detailBlocks: {
      workflows: string
      integrations: string
    }
    expand: string
    collapse: string
    compare: string
    compareTitle: string
    agentDetails: Record<AgentSlug, AgentDetailCopy>
  }
  pricing: {
    heading: string
    subheading: string
    customPlanTitle: string
    customPlanDescription: string
    customPlanPrice: string
    customPlanFeatures: string[]
    dialogTitle: string
    dialogDescription: string
    agentPage: AgentPricingCopy
  }
  footer: {
    tagline: string
    contact: string
    quickLinks: string
    about: string
    since: string
    rights: string
    location: string
  }
  authFlow: AuthFlowCopy
  auth: {
    signInToSubscribe: string
  }
  chatbot: {
    bubbleLabel: string
    greeting: string
    subtext: string
    suggestionsTitle: string
    quickReplies: QuickReply[]
    closeLabel: string
  }
  common: {
    subscribe: string
    learnMore: string
    seePricing: string
    viewDashboard: string
    bookMeeting: string
    contactViaChatbot: string
    signOut: string
    languageToggleLabel: string
    english: string
    arabic: string
    menuToggle: string
  }
  contact: {
    phone: string
    email: string
  }
  docsPage: DocsCopy
  dashboardExtras: DashboardExtrasCopy
  agents: Record<AgentSlug, AgentCopy>
  dashboards: Record<AgentSlug, DashboardCopy>
}

const englishAgents: Record<AgentSlug, AgentCopy> = {
  "ai-call-center": {
    name: "AI Call Center Agent",
    shortDescription: "Handles customer calls, questions, and escalations with natural dialog.",
    longDescription:
      "This agent manages inbound and outbound calls, summarizes conversations, classifies intent, and prioritizes urgent cases. It understands tone, recommendations, and seamlessly connects to live reps when needed.",
    planDescription: "Automate customer calls, triage inquiries, and keep satisfaction high 24/7.",
    features: [
      "Real-time voice understanding with sentiment tracking",
      "Smart call routing and escalation to humans when required",
      "Automatic ticket creation with clean summaries",
      "Live dashboard with response time and satisfaction trends",
    ],
  },
  "order-support": {
    name: "Order Support & Chat AI Agent",
    shortDescription: "Manages live chat, order tracking, refunds, and ticket follow-ups.",
    longDescription:
      "Give your shoppers instant answers about order status, delivery ETAs, replacements, and exchanges. This agent keeps conversations personalized and syncs every touchpoint with your commerce stack.",
    planDescription: "Resolve chats, manage order flows, and triage escalations without the wait.",
    features: [
      "Unified inbox for chat, email, and ticket routing",
      "Order tracking with proactive status alerts",
      "Refund, exchange, and coupon workflows",
      "Automatic sentiment tagging for every session",
    ],
  },
  security: {
    name: "Security AI Agent",
    shortDescription: "Monitors activity, detects anomalies, and flags risky sessions in real-time.",
    longDescription:
      "The security agent correlates login patterns, device fingerprints, and transaction signals to highlight threats before they spread. Analysts get narrative alerts plus recommended actions.",
    planDescription: "Real-time activity monitoring and fraud detection with narrative insights.",
    features: [
      "Continuous user and entity behavior modeling",
      "Instant alerting on failed auth spikes or anomalies",
      "Fraud scoring and recommended playbooks",
      "Audit-ready reports and compliance exports",
    ],
  },
  hr: {
    name: "HR AI Agent",
    shortDescription: "Guides candidates, schedules interviews, and answers employee FAQs.",
    longDescription:
      "Automate applicant screening, coordinate interviews, and respond to HR inbox traffic. The HR agent keeps candidates engaged while helping HR teams run faster hiring loops.",
    planDescription: "Assist with recruitment, interviews, onboarding, and policy questions.",
    features: [
      "Smart resume screening with skills extraction",
      "Calendar-aware interview scheduling",
      "Employee knowledge base with conversational answers",
      "Engagement analytics for hiring pipelines",
    ],
  },
  marketing: {
    name: "Marketing AI Agent",
    shortDescription: "Analyzes campaigns, content performance, and audience engagement.",
    longDescription:
      "Track engagement, sentiment, and channel attribution across every campaign. The marketing agent spots winning creatives, surfaces experiments, and alerts your team when KPIs shift.",
    planDescription: "Monitor campaigns, optimize spend, and uncover insights automatically.",
    features: [
      "Cross-channel engagement tracking",
      "Creative performance summaries with highlights",
      "Audience cohort analysis with lookalike suggestions",
      "Realtime alerts for KPI swings and anomalies",
    ],
  },
  "data-analytics": {
    name: "Data Analytics AI Agent",
    shortDescription: "Processes metrics, visualizes KPIs, and brings insights into one console.",
    longDescription:
      "Feed spreadsheets or dashboards and let the agent narrate trends, spikes, and forecasts. It keeps leadership aligned with automated digests and drill-down charts.",
    planDescription: "Process business metrics, visualize trends, and track KPIs effortlessly.",
    features: [
      "Auto-generated KPI summaries and trends",
      "Scenario modeling with quick comparisons",
      "Data quality monitoring across sources",
      "Executive-ready dashboards with narration",
    ],
  },
  sales: {
    name: "Sales Optimization Agent",
    shortDescription: "Scores leads, automates outreach, and tracks conversion velocity.",
    longDescription:
      "The sales agent prioritizes the next best action, nudges reps, and syncs notes into CRM. It predicts deal risk, surfaces win stories, and keeps pipelines healthy.",
    planDescription: "Predict leads, automate outreach, and monitor conversions in one place.",
    features: [
      "Predictive lead scoring with confidence tags",
      "Sequenced outreach with tone-aware suggestions",
      "Deal health tracking and at-risk alerts",
      "Conversion analytics with rep-level insights",
    ],
  },
}

const englishDashboards: Record<AgentSlug, DashboardCopy> = {
  "ai-call-center": {
    description: "Handles customer support calls and inquiries with human-like context awareness.",
    metrics: [
      { label: "Response Rate", value: "98%", change: "+4% vs last week" },
      { label: "Avg Handling Time", value: "02:14", change: "-18s vs target" },
      { label: "Customer Satisfaction", value: "4.8/5", change: "Steady improvement" },
      { label: "Automation Coverage", value: "86%", change: "+9% self-serve" },
    ],
    lineChart: {
      title: "Response Rate Over Time",
      subtitle: "Rolling weekly performance",
      primaryLabel: "Response Rate",
      data: [
        { label: "Week 1", value: 82 },
        { label: "Week 2", value: 85 },
        { label: "Week 3", value: 88 },
        { label: "Week 4", value: 93 },
        { label: "Week 5", value: 95 },
        { label: "Week 6", value: 98 },
      ],
      primaryColor: "#a855f7",
    },
    barChart: {
      title: "Recent Conversations",
      subtitle: "Channel distribution",
      primaryLabel: "Interactions",
      data: [
        { label: "Voice", value: 42 },
        { label: "WhatsApp", value: 28 },
        { label: "SMS", value: 18 },
        { label: "Email", value: 12 },
      ],
      primaryColor: "#38bdf8",
    },
    activityTitle: "Most common questions",
    activities: [
      { title: "Billing adjustments clarified", time: "2 minutes ago" },
      { title: "Warranty questions routed to live team", time: "12 minutes ago" },
      { title: "Order confirmations resent", time: "29 minutes ago" },
    ],
    summaryTitle: "Operational summary",
    summaryLines: [
      "Last 10 calls were resolved without human escalation.",
      "48% of callers received proactive knowledge base articles.",
    ],
    callLogs: {
      title: "Live call log",
      loadLabel: "Load Call Data",
      entries: [
        {
          caller: "Sarah K.",
          summary: "Billing discrepancy resolved and follow-up email sent.",
          duration: "3m 12s • Positive sentiment",
        },
        {
          caller: "Leo T.",
          summary: "Warranty replacement processed, SMS confirmation delivered.",
          duration: "4m 02s • Neutral sentiment",
        },
        {
          caller: "Nadia R.",
          summary: "Shipping ETA updated and loyalty offer extended.",
          duration: "2m 44s • Positive sentiment",
        },
      ],
    },
    integrationGuide: {
      title: "Voice agent quickstart",
      description: "Trigger voice workflows by calling the Flow SDK or HTTPS endpoint.",
      steps: [
        "Create an API key from the dashboard and store it securely.",
        "POST caller metadata and intents to /agents/ai-call-center/trigger.",
        "Listen for webhook summaries to sync transcripts back into your CRM.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `import { FlowClient } from "@flow/sdk";\nconst client = new FlowClient({ apiKey: process.env.FLOW_KEY });\nawait client.agents("ai-call-center").trigger({\n  caller: "+964700000000",\n  intent: "order_status",\n  locale: "en"\n});`,
        },
        {
          label: "Python",
          code: `from flow import FlowClient\nclient = FlowClient(api_key="sk_live_demo")\nclient.agents("ai-call-center").trigger({\n    "intent": "billing_question",\n    "locale": "ar"\n})`,
        },
      ],
    },
  },
  "order-support": {
    description: "Manages live chat, order tracking, and support tickets in one timeline.",
    metrics: [
      { label: "Live Chats Resolved", value: "312", change: "+18 today" },
      { label: "Ticket Backlog", value: "14", change: "-6 vs yesterday" },
      { label: "Proactive Alerts", value: "76", change: "+12 new shipments notified" },
      { label: "First Response Time", value: "58s", change: "-11% faster" },
    ],
    lineChart: {
      title: "Engagement Over Time",
      subtitle: "Daily sessions",
      primaryLabel: "Chats handled",
      data: [
        { label: "Mon", value: 64 },
        { label: "Tue", value: 72 },
        { label: "Wed", value: 80 },
        { label: "Thu", value: 75 },
        { label: "Fri", value: 68 },
        { label: "Sat", value: 58 },
        { label: "Sun", value: 52 },
      ],
      primaryColor: "#f97316",
    },
    barChart: {
      title: "Order Support Funnel",
      subtitle: "Actions completed",
      primaryLabel: "Volume",
      data: [
        { label: "Tracking", value: 120 },
        { label: "Refunds", value: 64 },
        { label: "Exchange", value: 52 },
        { label: "Ticket Escalation", value: 30 },
      ],
      primaryColor: "#4ade80",
    },
    activityTitle: "Recent automation",
    activities: [
      { title: "Shipment delays explained for EU region", time: "5 minutes ago" },
      { title: "Subscription renewal chat deflected to FAQ", time: "22 minutes ago" },
      { title: "Tracking links refreshed for VIP cohort", time: "41 minutes ago" },
    ],
    summaryTitle: "Support summary",
    summaryLines: [
      "Chats rated 4.9/5 in the last 24h.",
      "27% tickets closed automatically after proactive outreach.",
    ],
    integrationGuide: {
      title: "Support orchestration",
      description: "Deflect chats and automate order updates over REST or the Flow SDK.",
      steps: [
        "Install the SDK and grab your API key from this dashboard.",
        "Call /agents/order-support/resolve with order_id + channel context.",
        "Use the webhook payload to update your ticketing or messaging stack.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `import { FlowClient } from "@flow/sdk";\nconst client = new FlowClient({ apiKey: process.env.FLOW_KEY });\nawait client.agents("order-support").trigger({\n  order_id: "SO-2391",\n  channel: "whatsapp",\n  intent: "track"\n});`,
        },
        {
          label: "Python",
          code: `from flow import FlowClient\nclient = FlowClient(api_key="sk_live_demo")\nclient.agents("order-support").trigger({\n    "order_id": "SO-2391",\n    "channel": "chat",\n    "intent": "refund"\n})`,
        },
      ],
    },
  },
  security: {
    description: "Monitors activities, detects fraud, and protects every sensitive action.",
    metrics: [
      { label: "Critical Alerts", value: "8", change: "2 acknowledged" },
      { label: "Suspicious Sessions", value: "34", change: "-5 vs avg" },
      { label: "MFA Challenges", value: "112", change: "+9% coverage" },
      { label: "Compliance Status", value: "Green", change: "No violations" },
    ],
    lineChart: {
      title: "Threat Detections",
      subtitle: "Hourly anomaly trend",
      primaryLabel: "Flags raised",
      data: [
        { label: "00:00", value: 3 },
        { label: "03:00", value: 4 },
        { label: "06:00", value: 5 },
        { label: "09:00", value: 7 },
        { label: "12:00", value: 6 },
        { label: "15:00", value: 8 },
        { label: "18:00", value: 5 },
        { label: "21:00", value: 4 },
      ],
      primaryColor: "#f97316",
    },
    barChart: {
      title: "Alerts By Severity",
      subtitle: "Today",
      primaryLabel: "Alerts",
      data: [
        { label: "Critical", value: 8 },
        { label: "High", value: 14 },
        { label: "Medium", value: 21 },
        { label: "Low", value: 33 },
      ],
      primaryColor: "#ef4444",
    },
    activityTitle: "Recent investigations",
    activities: [
      { title: "API keys rotated after anomaly", time: "7 minutes ago" },
      { title: "Unusual login velocity challenged with MFA", time: "24 minutes ago" },
      { title: "High-risk IPs blocked automatically", time: "1 hour ago" },
    ],
    summaryTitle: "Security summary",
    summaryLines: [
      "Fraud coverage improved by 11% week over week.",
      "No policy deviations detected within the last 36 hours.",
    ],
    integrationGuide: {
      title: "Security webhooks",
      description: "Push events into the security agent to scan sessions or payloads for anomalies.",
      steps: [
        "Generate a key with write permissions.",
        "POST risk signals to /agents/security/scan with user + region metadata.",
        "Consume the webhook verdict to alert teams or block the action.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await fetch("https://api.flow.ai/agents/security/scan", {\n  method: "POST",\n  headers: { "Authorization": ` + "`Bearer ${process.env.FLOW_KEY}`" + ` },\n  body: JSON.stringify({\n    user_id: "u_91",\n    signal: "multiple_failed_login"\n  })\n});`,
        },
        {
          label: "Python",
          code: `import requests\nrequests.post("https://api.flow.ai/agents/security/scan", json={\n    "user_id": "u_91",\n    "signal": "ip_mismatch"\n}, headers={"Authorization": "Bearer sk_live_demo"})`,
        },
      ],
    },
  },
  hr: {
    description: "Assists with recruitment, interview orchestration, and employee knowledge.",
    metrics: [
      { label: "Candidates Screened", value: "148", change: "Today +12" },
      { label: "Interviews Scheduled", value: "37", change: "+6 vs target" },
      { label: "Offer Acceptance", value: "78%", change: "+5% vs last quarter" },
      { label: "FAQ Resolutions", value: "92%", change: "Self-serve" },
    ],
    lineChart: {
      title: "Pipeline Momentum",
      subtitle: "Weekly",
      primaryLabel: "Qualified candidates",
      data: [
        { label: "Week 1", value: 32 },
        { label: "Week 2", value: 40 },
        { label: "Week 3", value: 36 },
        { label: "Week 4", value: 48 },
        { label: "Week 5", value: 52 },
      ],
      primaryColor: "#facc15",
    },
    barChart: {
      title: "Interview Load",
      subtitle: "Per team",
      primaryLabel: "Sessions",
      data: [
        { label: "Engineering", value: 18 },
        { label: "Design", value: 9 },
        { label: "Sales", value: 11 },
        { label: "Operations", value: 7 },
      ],
      primaryColor: "#06b6d4",
    },
    activityTitle: "HR assistant highlights",
    activities: [
      { title: "Onboarding packets refreshed for new hires", time: "9 minutes ago" },
      { title: "Candidate feedback summaries shared with panel", time: "34 minutes ago" },
      { title: "Policy FAQ resolved for payroll team", time: "48 minutes ago" },
    ],
    summaryTitle: "Talent summary",
    summaryLines: [
      "40% fewer scheduling conflicts after automation.",
      "Employee FAQ deflection saved 12 support hours this week.",
    ],
    integrationGuide: {
      title: "Talent API blueprint",
      description: "Send candidate profiles to the HR agent for screening, scoring, and FAQ responses.",
      steps: [
        "Issue a key with HR scopes.",
        "POST candidate payloads to /agents/hr/screen along with role priorities.",
        "Consume the structured summary to update ATS stages or send replies.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("hr").trigger({\n  candidate: {\n    name: "Lena",\n    role: "PM"\n  },\n  priority: "high"\n});`,
        },
        {
          label: "Python",
          code: `client.agents("hr").trigger({\n    "candidate": {"name": "Omar", "role": "Designer"},\n    "priority": "medium"\n})`,
        },
      ],
    },
  },
  marketing: {
    description: "Analyzes campaigns, audience insights, and engagement flows.",
    metrics: [
      { label: "Campaigns Live", value: "24", change: "+3 new launches" },
      { label: "Engagement Rate", value: "7.4%", change: "+0.8% uplift" },
      { label: "Conversion Lift", value: "18%", change: "+3% week over week" },
      { label: "Top Channel", value: "Video", change: "39% of reach" },
    ],
    lineChart: {
      title: "Engagement Over Time",
      subtitle: "14-day rolling",
      primaryLabel: "Engagement",
      data: [
        { label: "Day 1", value: 5.8 },
        { label: "Day 4", value: 6.2 },
        { label: "Day 7", value: 6.9 },
        { label: "Day 10", value: 7.1 },
        { label: "Day 14", value: 7.4 },
      ],
      primaryColor: "#ec4899",
    },
    barChart: {
      title: "Conversion Funnel",
      subtitle: "Last campaign",
      primaryLabel: "Conversion",
      data: [
        { label: "Impressions", value: 1200 },
        { label: "Clicks", value: 540 },
        { label: "Trials", value: 210 },
        { label: "Customers", value: 82 },
      ],
      primaryColor: "#a855f7",
    },
    activityTitle: "Recent insights",
    activities: [
      { title: "Creative V7 outperformed baseline by 34%", time: "11 minutes ago" },
      { title: "Audience cohort 'Growth Ops' spiked engagement", time: "38 minutes ago" },
      { title: "Recommended budget shift to YouTube Shorts", time: "1 hour ago" },
    ],
    summaryTitle: "Marketing summary",
    summaryLines: [
      "Sentiment on launch posts remained 92% positive.",
      "Attribution model updated with new partner data.",
    ],
    integrationGuide: {
      title: "Campaign sync",
      description: "Keep Flow marketing in lockstep with your campaign stack via lightweight API calls.",
      steps: [
        "Share campaign metadata with /agents/marketing/campaigns.",
        "Pass targets and budget so the agent can optimize copy + spend.",
        "Ingest the returned brief or summary into your CMS/ads pipeline.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("marketing").trigger({\n  campaign: "spring_launch",\n  budget: 12000,\n  focus: "conversion"\n});`,
        },
        {
          label: "Python",
          code: `client.agents("marketing").trigger({\n    "campaign": "awareness_push",\n    "budget": 8000,\n    "focus": "brand"\n})`,
        },
      ],
    },
  },
  "data-analytics": {
    description: "Visualizes KPIs, highlights anomalies, and keeps leadership aligned.",
    metrics: [
      { label: "Dashboards Refreshed", value: "56", change: "Across 8 teams" },
      { label: "Data Quality Score", value: "97%", change: "+2% vs last run" },
      { label: "Insight Cards", value: "34", change: "Shared today" },
      { label: "Forecast Accuracy", value: "93%", change: "+1.2% vs plan" },
    ],
    lineChart: {
      title: "Activity Overview",
      subtitle: "Weekly syncs",
      primaryLabel: "Reports generated",
      data: [
        { label: "Week 1", value: 22 },
        { label: "Week 2", value: 28 },
        { label: "Week 3", value: 31 },
        { label: "Week 4", value: 35 },
        { label: "Week 5", value: 36 },
      ],
      primaryColor: "#38bdf8",
    },
    barChart: {
      title: "Customer Satisfaction Index",
      subtitle: "Team scoring",
      primaryLabel: "Score",
      data: [
        { label: "Product", value: 92 },
        { label: "Success", value: 89 },
        { label: "Finance", value: 94 },
        { label: "Ops", value: 90 },
      ],
      primaryColor: "#fde047",
    },
    activityTitle: "Data assistant notes",
    activities: [
      { title: "Flagged drop in LATAM revenue run-rate", time: "14 minutes ago" },
      { title: "Suggested new metric for retention segmentation", time: "31 minutes ago" },
      { title: "Synced dashboard narration to leadership digest", time: "1 hour ago" },
    ],
    summaryTitle: "Analytics summary",
    summaryLines: [
      "Executive digest delivered to 12 stakeholders this morning.",
      "Data freshness >99% for customer and revenue sources.",
    ],
    integrationGuide: {
      title: "Analytics hooks",
      description: "Send metrics or anomalies to the analytics agent to narrate dashboards and digests.",
      steps: [
        "POST datasets to /agents/data-analytics/report with labels + values.",
        "Optionally include highlights for the agent to emphasize.",
        "Read the markdown summary and push it into your BI or email tools.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("data-analytics").trigger({\n  metric: "revenue",\n  value: 420000,\n  change: 0.12\n});`,
        },
        {
          label: "Python",
          code: `client.agents("data-analytics").trigger({\n    "metric": "nps",\n    "value": 67,\n    "change": 2\n})`,
        },
      ],
    },
  },
  sales: {
    description: "Predicts leads, automates outreach, and tracks conversions across teams.",
    metrics: [
      { label: "Pipeline Coverage", value: "4.3x", change: "+0.4 vs target" },
      { label: "Meetings Booked", value: "68", change: "+12 this week" },
      { label: "Win Rate", value: "34%", change: "+3% vs last month" },
      { label: "Nurture Sequences", value: "112", change: "Active" },
    ],
    lineChart: {
      title: "Revenue Velocity",
      subtitle: "Quarter to date",
      primaryLabel: "Closed Won",
      data: [
        { label: "Week 1", value: 120 },
        { label: "Week 2", value: 180 },
        { label: "Week 3", value: 210 },
        { label: "Week 4", value: 260 },
        { label: "Week 5", value: 310 },
      ],
      primaryColor: "#f472b6",
    },
    barChart: {
      title: "Lead Conversion",
      subtitle: "Stage completion",
      primaryLabel: "Leads",
      data: [
        { label: "Contacted", value: 520 },
        { label: "Qualified", value: 310 },
        { label: "Proposal", value: 144 },
        { label: "Closed", value: 82 },
      ],
      primaryColor: "#10b981",
    },
    activityTitle: "Pipeline intelligence",
    activities: [
      { title: "Automation nudged 6 dormant leads", time: "16 minutes ago" },
      { title: "Upsell opportunity flagged for Fintech segment", time: "43 minutes ago" },
      { title: "Rep enablement snippet shared with SDRs", time: "1 hour ago" },
    ],
    summaryTitle: "Sales summary",
    summaryLines: [
      "AI suggested 9 next actions for top deals today.",
      "Sequence A/B test improved reply rate by 14%.",
    ],
    integrationGuide: {
      title: "Pipeline assistant",
      description: "Feed Flow sales with lead data so it can recommend next actions and draft outreach.",
      steps: [
        "Send lead payloads to /agents/sales/assist with stage + ARR.",
        "Let the agent prioritize or craft messaging.",
        "Sync the returned plan back to your CRM or sequencer.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("sales").trigger({\n  lead: "ACME",\n  arr: 54000,\n  stage: "proposal"\n});`,
        },
        {
          label: "Python",
          code: `client.agents("sales").trigger({\n    "lead": "Nadir Logistics",\n    "arr": 18000,\n    "stage": "discovery"\n})`,
        },
      ],
    },
  },
}

const englishAgentDetails: Record<AgentSlug, AgentDetailCopy> = {
  "ai-call-center": {
    highlights: [
      "Autonomous escalation and fallback routing for VIP callers",
      "Sentiment-aware QA with rich transcripts",
      "Instant ticket syncing back into CRM",
    ],
    workflows: [
      "Route premium callers to human pods with context snapshots",
      "Auto-translate Arabic ↔ English conversations in real time",
      "Trigger warranty workflows when defect keywords appear",
    ],
    integrations: ["Twilio", "Zendesk", "Salesforce"],
  },
  "order-support": {
    highlights: [
      "End-to-end order status automation",
      "Refund orchestration with guardrails",
      "Live order timeline for every shopper",
    ],
    workflows: [
      "Detect delayed shipments and proactively send updates",
      "Collect proof for refunds before escalating to finance",
      "Push resolved chats into your helpdesk with tagged outcomes",
    ],
    integrations: ["Shopify", "Gorgias", "Slack"],
  },
  security: {
    highlights: [
      "Risk scoring for every session",
      "Playbook recommendations per alert",
      "Audit-ready evidence bundles",
    ],
    workflows: [
      "Auto-freeze tokens when anomaly score spikes",
      "Page on-call analysts with enriched summaries",
      "Sync alerts back into SIEM once acknowledged",
    ],
    integrations: ["CrowdStrike", "Okta", "PagerDuty"],
  },
  hr: {
    highlights: [
      "Automated candidate nurture messaging",
      "Policy FAQ copilot for employees",
      "Calendar-aware scheduling blocks",
    ],
    workflows: [
      "Screen resumes and extract stack-ranked skill tags",
      "Offer candidates dynamic scheduling links based on hiring pods",
      "Answer payroll or benefits questions from employees instantly",
    ],
    integrations: ["Greenhouse", "Workday", "Google Calendar"],
  },
  marketing: {
    highlights: [
      "Cross-channel creative intelligence",
      "Budget anomaly detection",
      "Audience cohort spotting",
    ],
    workflows: [
      "Flag creative fatigue and recommend fresh variations",
      "Shift spend between campaigns when CPA drifts",
      "Sync weekly storyboards directly to stakeholders",
    ],
    integrations: ["Meta Ads", "Google Ads", "Notion"],
  },
  "data-analytics": {
    highlights: [
      "Narrated KPI digests",
      "Instant anomaly callouts",
      "Executive-ready dashboards",
    ],
    workflows: [
      "Watch real-time metrics and send Slack digests every morning",
      "Drill into a metric and auto-generate variance explanations",
      "Publish multi-lingual board-ready packets with one click",
    ],
    integrations: ["Snowflake", "Looker", "Slack"],
  },
  sales: {
    highlights: [
      "Pipeline inspection with intent scoring",
      "Next-best-action nudges",
      "Revenue leak detection",
    ],
    workflows: [
      "Auto-coach reps after each discovery call with action items",
      "Sync renewal risk alerts back into CRM owners",
      "Enrich leads with firmographic context before outreach",
    ],
    integrations: ["HubSpot", "Salesforce", "Gong"],
  },
}

const arabicAgents: Record<AgentSlug, AgentCopy> = {
  "ai-call-center": {
    name: "وكيل مركز الاتصال بالذكاء الاصطناعي",
    shortDescription: "يدير المكالمات والاستفسارات بذكاء حواري طبيعي.",
    longDescription:
      "يدير هذا الوكيل المكالمات الواردة والصادرة، ويلخص المحادثات، ويصنف النية، ويعطي الأولوية للحالات العاجلة. يفهم النبرة والسياق ويربط العملاء بالموظفين عند الحاجة.",
    planDescription: "أتمتة المكالمات وتوجيه الاستفسارات مع الحفاظ على رضا العملاء على مدار الساعة.",
    features: [
      "فهم صوتي لحظي مع تتبع المشاعر",
      "توجيه ذكي للمكالمات وتصعيد سلس للبشر",
      "إنشاء تذاكر تلقائي مع ملخصات واضحة",
      "لوحة تحكم مباشرة لسرعة الاستجابة ورضا العملاء",
    ],
  },
  "order-support": {
    name: "وكيل الدردشة ودعم الطلبات",
    shortDescription: "يدير الدردشة المباشرة وتتبع الطلبات والتذاكر في لوحة واحدة.",
    longDescription:
      "احصل على إجابات فورية حول حالة الطلب ووقت التسليم والاستبدالات. يحافظ هذا الوكيل على محادثات مخصصة ويزامن كل لمسة مع منظومة التجارة لديك.",
    planDescription: "حل المحادثات وإدارة تدفقات الطلبات وتصعيد القضايا دون انتظار.",
    features: [
      "صندوق وارد موحد للدردشة والبريد والتذاكر",
      "تتبع الطلبات مع تنبيهات استباقية",
      "عمليات استرداد واستبدال وقسائم تلقائية",
      "وسم المشاعر لكل جلسة لدعم أعمق",
    ],
  },
  security: {
    name: "وكيل الأمان بالذكاء الاصطناعي",
    shortDescription: "يراقب النشاط ويكتشف الاحتيال ويبلغ عن الجلسات الخطرة فورًا.",
    longDescription:
      "يربط وكيل الأمان أنماط تسجيل الدخول وبصمات الأجهزة وإشارات المعاملات لتمييز التهديدات قبل انتشارها. يحصل المحللون على تنبيهات سردية وإجراءات موصى بها.",
    planDescription: "مراقبة فورية للنشاط وكشف الاحتيال مع رؤى تفسيرية.",
    features: [
      "نمذجة مستمرة لسلوك المستخدمين والكيانات",
      "تنبيه فوري عند طفرات الفشل أو الشذوذ",
      "تقييمات خداع مع خطط عمل مقترحة",
      "تقارير جاهزة للتدقيق وتصدير الامتثال",
    ],
  },
  hr: {
    name: "وكيل الموارد البشرية بالذكاء الاصطناعي",
    shortDescription: "يرشد المرشحين، يجدول المقابلات، ويجيب عن أسئلة الموظفين.",
    longDescription:
      "أتمتة فرز المتقدمين، تنظيم المقابلات، والرد على صندوق وارد الموارد البشرية. يبقي الوكيل المرشحين متفاعلين ويساعد الفرق على تسريع التوظيف.",
    planDescription: "المساعدة في التوظيف والمقابلات والانضمام والاستفسارات الداخلية.",
    features: [
      "فرز ذكي للسير الذاتية مع استخراج المهارات",
      "جدولة مقابلات واعية بالتقويم",
      "قاعدة معرفة موظفين بإجابات محادثية",
      "تحليلات تفاعل لمسارات التوظيف",
    ],
  },
  marketing: {
    name: "وكيل التسويق بالذكاء الاصطناعي",
    shortDescription: "يحلل الحملات وأداء المحتوى وتفاعل الجمهور.",
    longDescription:
      "تابع التفاعل والمشاعر ونسب القنوات لكل حملة. يحدد الوكيل الإبداع الناجح ويقترح التجارب وينبه فريقك عندما تتغير مؤشرات الأداء.",
    planDescription: "راقب الحملات، وحسّن الإنفاق، واكتشف الرؤى تلقائيًا.",
    features: [
      "تتبع تفاعل متعدد القنوات",
      "ملخصات أداء للإبداعات مع نقاط بارزة",
      "تحليل شرائح الجمهور مع اقتراحات شبيهة",
      "تنبيهات لحظية لتقلبات مؤشرات الأداء",
    ],
  },
  "data-analytics": {
    name: "وكيل تحليلات البيانات",
    shortDescription: "يعالج المقاييس، ويُظهر مؤشرات الأداء، ويوحد الرؤى.",
    longDescription:
      "زوّد الوكيل بالجداول أو لوحات التحكم ودعه يشرح الاتجاهات والارتفاعات والتوقعات. يحافظ على اصطفاف الإدارة بتقارير تلقائية وروايات غنية.",
    planDescription: "معالجة مؤشرات الأعمال ورسم الاتجاهات وتتبع مؤشرات الأداء بسهولة.",
    features: [
      "ملخصات تلقائية لمؤشرات الأداء والاتجاهات",
      "نماذج سيناريوهات مع مقارنات سريعة",
      "مراقبة جودة البيانات عبر المصادر",
      "لوحات تنفيذية جاهزة مع سرد واضح",
    ],
  },
  sales: {
    name: "وكيل تحسين المبيعات",
    shortDescription: "يتنبأ بالعملاء المحتملين، يؤتمت التواصل، ويتابع التحويلات.",
    longDescription:
      "يحدد الوكيل أفضل خطوة تالية، ويذكر المندوبين، ويزامن الملاحظات داخل نظام CRM. يتنبأ بمخاطر الصفقات ويعرض قصص النجاح ويحافظ على صحة القمع.",
    planDescription: "تنبؤ بالعملاء، أتمتة التواصل، ومراقبة التحويلات من مكان واحد.",
    features: [
      "تصنيف تنبؤي للعملاء مع مؤشرات الثقة",
      "تسلسل تواصل مع اقتراحات واعية للنبرة",
      "متابعة صحة الصفقات وتنبيهات المخاطر",
      "تحليلات التحويل برؤية على مستوى المندوب",
    ],
  },
}

const arabicDashboards: Record<AgentSlug, DashboardCopy> = {
  "ai-call-center": {
    description: "يتعامل مع مكالمات ودعم العملاء بوعي سياقي يشبه البشر.",
    metrics: [
      { label: "معدل الاستجابة", value: "98%", change: "+4% عن الأسبوع الماضي" },
      { label: "متوسط زمن المعالجة", value: "02:14", change: "-18 ثانية عن الهدف" },
      { label: "رضا العملاء", value: "4.8/5", change: "تحسّن مستمر" },
      { label: "نسبة الأتمتة", value: "86%", change: "+9% خدمة ذاتية" },
    ],
    lineChart: {
      title: "معدل الاستجابة عبر الزمن",
      subtitle: "أداء أسبوعي متغير",
      primaryLabel: "معدل الاستجابة",
      data: [
        { label: "الأسبوع 1", value: 82 },
        { label: "الأسبوع 2", value: 85 },
        { label: "الأسبوع 3", value: 88 },
        { label: "الأسبوع 4", value: 93 },
        { label: "الأسبوع 5", value: 95 },
        { label: "الأسبوع 6", value: 98 },
      ],
      primaryColor: "#a855f7",
    },
    barChart: {
      title: "المحادثات الأخيرة",
      subtitle: "توزيع القنوات",
      primaryLabel: "التفاعلات",
      data: [
        { label: "مكالمات صوتية", value: 42 },
        { label: "واتساب", value: 28 },
        { label: "رسائل", value: 18 },
        { label: "بريد إلكتروني", value: 12 },
      ],
      primaryColor: "#38bdf8",
    },
    activityTitle: "أكثر الأسئلة تكرارًا",
    activities: [
      { title: "توضيح تعديلات الفواتير", time: "قبل دقيقتين" },
      { title: "توجيه أسئلة الضمان للفريق المباشر", time: "قبل 12 دقيقة" },
      { title: "إعادة إرسال تأكيدات الطلب", time: "قبل 29 دقيقة" },
    ],
    summaryTitle: "ملخص تشغيلي",
    summaryLines: [
      "تم حل آخر 10 مكالمات دون تصعيد بشري.",
      "تلقى 48% من المتصلين مقالات معرفية استباقية.",
    ],
    callLogs: {
      title: "سجل المكالمات المباشر",
      loadLabel: "تحميل بيانات المكالمات",
      entries: [
        {
          caller: "سارة ك.",
          summary: "تم حل فرق الفاتورة وإرسال بريد متابعة.",
          duration: "3د 12ث • مشاعر إيجابية",
        },
        {
          caller: "ليو ت.",
          summary: "معالجة استبدال الضمان وإرسال رسالة قصيرة.",
          duration: "4د 02ث • مشاعر محايدة",
        },
        {
          caller: "نادية ر.",
          summary: "تحديث وقت الشحن وتقديم عرض ولاء.",
          duration: "2د 44ث • مشاعر إيجابية",
        },
      ],
    },
    integrationGuide: {
      title: "تكامل المكالمات الصوتية",
      description: "أرسل نية المتصل إلى الوكيل عبر واجهة Flow أو الـ SDK.",
      steps: [
        "أنشئ مفتاح API وخزّنه في الخادم.",
        "أرسل بيانات المتصل إلى /agents/ai-call-center/trigger.",
        "استقبل الملخص عبر webhook وحدّث الـ CRM لديك.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `import { FlowClient } from "@flow/sdk";\nconst client = new FlowClient({ apiKey: process.env.FLOW_KEY });\nawait client.agents("ai-call-center").trigger({\n  caller: "+964700000000",\n  intent: "order_status",\n  locale: "en"\n});`,
        },
        {
          label: "Python",
          code: `from flow import FlowClient\nclient = FlowClient(api_key="sk_live_demo")\nclient.agents("ai-call-center").trigger({\n    "intent": "billing_question",\n    "locale": "ar"\n})`,
        },
      ],
    },
  },
  "order-support": {
    description: "يدير الدردشة، تتبع الطلبات، وتذاكر الدعم ضمن تدفق واحد.",
    metrics: [
      { label: "جلسات الدردشة المحلولة", value: "312", change: "+18 اليوم" },
      { label: "التذاكر المعلقة", value: "14", change: "-6 عن الأمس" },
      { label: "التنبيهات الاستباقية", value: "76", change: "+12 شحنة مخبرة" },
      { label: "أول زمن استجابة", value: "58ث", change: "-11% أسرع" },
    ],
    lineChart: {
      title: "التفاعل عبر الزمن",
      subtitle: "جلسات يومية",
      primaryLabel: "الدردشات المعالجة",
      data: [
        { label: "الإثنين", value: 64 },
        { label: "الثلاثاء", value: 72 },
        { label: "الأربعاء", value: 80 },
        { label: "الخميس", value: 75 },
        { label: "الجمعة", value: 68 },
        { label: "السبت", value: 58 },
        { label: "الأحد", value: 52 },
      ],
      primaryColor: "#f97316",
    },
    barChart: {
      title: "قمع دعم الطلبات",
      subtitle: "إجراءات مكتملة",
      primaryLabel: "الحجم",
      data: [
        { label: "تتبع الشحن", value: 120 },
        { label: "استردادات", value: 64 },
        { label: "استبدال", value: 52 },
        { label: "تصعيد تذكرة", value: 30 },
      ],
      primaryColor: "#4ade80",
    },
    activityTitle: "أتمتة حديثة",
    activities: [
      { title: "شرح تأخيرات الشحن لمنطقة أوروبا", time: "قبل 5 دقائق" },
      { title: "تحويل دردشة تجديد الاشتراك إلى الأسئلة الشائعة", time: "قبل 22 دقيقة" },
      { title: "تحديث روابط التتبع لشريحة كبار العملاء", time: "قبل 41 دقيقة" },
    ],
    summaryTitle: "ملخص الدعم",
    summaryLines: [
      "تقييم الدردشات 4.9/5 خلال آخر 24 ساعة.",
      "تم إغلاق 27% من التذاكر تلقائيًا بعد التواصل الاستباقي.",
    ],
    integrationGuide: {
      title: "تكامل دعم الطلبات",
      description: "اربط الدردشة وتتبع الشحن مع Flow لإغلاق التذاكر تلقائيًا.",
      steps: [
        "أنشئ مفتاحًا واستخدمه مع واجهة /agents/order-support/resolve.",
        "أرسل رقم الطلب والقناة كي يقترح الوكيل الرد المناسب.",
        "استخدم webhook المرسل لتحديث نظام التذاكر أو رسائل العملاء.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `import { FlowClient } from "@flow/sdk";\nconst client = new FlowClient({ apiKey: process.env.FLOW_KEY });\nawait client.agents("order-support").trigger({\n  order_id: "SO-2391",\n  channel: "whatsapp",\n  intent: "track"\n});`,
        },
        {
          label: "Python",
          code: `from flow import FlowClient\nclient = FlowClient(api_key="sk_live_demo")\nclient.agents("order-support").trigger({\n    "order_id": "SO-2391",\n    "channel": "chat",\n    "intent": "refund"\n})`,
        },
      ],
    },
  },
  security: {
    description: "يراقب الأنشطة، يكتشف الاحتيال، ويحمي كل إجراء حساس.",
    metrics: [
      { label: "تنبيهات حرجة", value: "8", change: "تم تأكيد 2" },
      { label: "جلسات مشكوك بها", value: "34", change: "-5 عن المتوسط" },
      { label: "اختبارات التحقق المتعدد", value: "112", change: "+9% تغطية" },
      { label: "حالة الامتثال", value: "خضراء", change: "لا مخالفات" },
    ],
    lineChart: {
      title: "كشف التهديدات",
      subtitle: "اتجاه شذوذ بالساعة",
      primaryLabel: "الإنذارات",
      data: [
        { label: "00:00", value: 3 },
        { label: "03:00", value: 4 },
        { label: "06:00", value: 5 },
        { label: "09:00", value: 7 },
        { label: "12:00", value: 6 },
        { label: "15:00", value: 8 },
        { label: "18:00", value: 5 },
        { label: "21:00", value: 4 },
      ],
      primaryColor: "#f97316",
    },
    barChart: {
      title: "التنبيهات حسب الخطورة",
      subtitle: "اليوم",
      primaryLabel: "تنبيهات",
      data: [
        { label: "حرج", value: 8 },
        { label: "عالٍ", value: 14 },
        { label: "متوسط", value: 21 },
        { label: "منخفض", value: 33 },
      ],
      primaryColor: "#ef4444",
    },
    activityTitle: "تحقيقات حديثة",
    activities: [
      { title: "تدوير مفاتيح API بعد شذوذ", time: "قبل 7 دقائق" },
      { title: "تحدي سرعة تسجيل دخول غير معتادة بمصادقة إضافية", time: "قبل 24 دقيقة" },
      { title: "حظر عناوين IP عالية المخاطر تلقائيًا", time: "قبل ساعة" },
    ],
    summaryTitle: "ملخص الأمان",
    summaryLines: [
      "تحسنت تغطية الاحتيال بنسبة 11% أسبوعيًا.",
      "لا توجد انحرافات عن السياسات خلال آخر 36 ساعة.",
    ],
    integrationGuide: {
      title: "تكامل الأمان",
      description: "أرسل مؤشرات الخطر ليقوم الوكيل بتحليلها وإرجاع قرار فوري.",
      steps: [
        "أنشئ مفتاحًا بصلاحية الكتابة.",
        "أرسل البيانات إلى /agents/security/scan مع معرف المستخدم والمنطقة.",
        "اقرأ نتيجة الـ webhook لتنبيه الفريق أو حظر الإجراء.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await fetch("https://api.flow.ai/agents/security/scan", {\n  method: "POST",\n  headers: { "Authorization": ` + "`Bearer ${process.env.FLOW_KEY}`" + ` },\n  body: JSON.stringify({\n    user_id: "u_91",\n    signal: "multiple_failed_login"\n  })\n});`,
        },
        {
          label: "Python",
          code: `import requests\nrequests.post("https://api.flow.ai/agents/security/scan", json={\n    "user_id": "u_91",\n    "signal": "ip_mismatch"\n}, headers={"Authorization": "Bearer sk_live_demo"})`,
        },
      ],
    },
  },
  hr: {
    description: "يساعد في التوظيف، تنسيق المقابلات، ومعرفة الموظفين.",
    metrics: [
      { label: "مرشحون تم فرزهم", value: "148", change: "+12 اليوم" },
      { label: "مقابلات مجدولة", value: "37", change: "+6 عن الهدف" },
      { label: "نسبة قبول العروض", value: "78%", change: "+5% عن الربع الماضي" },
      { label: "حلول الأسئلة الشائعة", value: "92%", change: "خدمة ذاتية" },
    ],
    lineChart: {
      title: "زخم خط التوظيف",
      subtitle: "أسبوعي",
      primaryLabel: "مرشحون مؤهلون",
      data: [
        { label: "الأسبوع 1", value: 32 },
        { label: "الأسبوع 2", value: 40 },
        { label: "الأسبوع 3", value: 36 },
        { label: "الأسبوع 4", value: 48 },
        { label: "الأسبوع 5", value: 52 },
      ],
      primaryColor: "#facc15",
    },
    barChart: {
      title: "حجم المقابلات",
      subtitle: "لكل فريق",
      primaryLabel: "جلسات",
      data: [
        { label: "الهندسة", value: 18 },
        { label: "التصميم", value: 9 },
        { label: "المبيعات", value: 11 },
        { label: "العمليات", value: 7 },
      ],
      primaryColor: "#06b6d4",
    },
    activityTitle: "أبرز مهام الموارد البشرية",
    activities: [
      { title: "تحديث حقائب الانضمام للمنضمين الجدد", time: "قبل 9 دقائق" },
      { title: "مشاركة ملخصات تعليقات المرشحين مع اللجنة", time: "قبل 34 دقيقة" },
      { title: "حل سؤال سياسات لفريق الرواتب", time: "قبل 48 دقيقة" },
    ],
    summaryTitle: "ملخص المواهب",
    summaryLines: [
      "انخفضت التعارضات الزمنية بنسبة 40% بعد الأتمتة.",
      "وفرت الأسئلة الشائعة 12 ساعة دعم هذا الأسبوع.",
    ],
    integrationGuide: {
      title: "تكامل التوظيف",
      description: "أرسل ملفات المرشحين للوكيل كي يفرزهم ويقترح الردود.",
      steps: [
        "أنشئ مفتاحًا بصلاحيات HR.",
        "أرسل بيانات المرشح إلى /agents/hr/screen مع أولوية الدور.",
        "استخدم الملخص الناتج لتحديث نظام التوظيف أو إرسال بريد للمرشح.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("hr").trigger({\n  candidate: {\n    name: "Lena",\n    role: "PM"\n  },\n  priority: "high"\n});`,
        },
        {
          label: "Python",
          code: `client.agents("hr").trigger({\n    "candidate": {"name": "Omar", "role": "Designer"},\n    "priority": "medium"\n})`,
        },
      ],
    },
  },
  marketing: {
    description: "يحلل الحملات، رؤى الجمهور، وتدفقات التفاعل.",
    metrics: [
      { label: "حملات نشطة", value: "24", change: "+3 حملات جديدة" },
      { label: "معدل التفاعل", value: "7.4%", change: "+0.8% ارتفاع" },
      { label: "رفع التحويل", value: "18%", change: "+3% أسبوعيًا" },
      { label: "القناة الأفضل", value: "الفيديو", change: "39% من الوصول" },
    ],
    lineChart: {
      title: "التفاعل عبر الزمن",
      subtitle: "14 يوم متحرك",
      primaryLabel: "التفاعل",
      data: [
        { label: "اليوم 1", value: 5.8 },
        { label: "اليوم 4", value: 6.2 },
        { label: "اليوم 7", value: 6.9 },
        { label: "اليوم 10", value: 7.1 },
        { label: "اليوم 14", value: 7.4 },
      ],
      primaryColor: "#ec4899",
    },
    barChart: {
      title: "قمع التحويل",
      subtitle: "آخر حملة",
      primaryLabel: "التحويل",
      data: [
        { label: "الظهور", value: 1200 },
        { label: "النقرات", value: 540 },
        { label: "التجارب", value: 210 },
        { label: "العملاء", value: 82 },
      ],
      primaryColor: "#a855f7",
    },
    activityTitle: "رؤى حديثة",
    activities: [
      { title: "الإبداع V7 تفوق الأساس بـ 34%", time: "قبل 11 دقيقة" },
      { title: "شريحة “عمليات النمو” سجلت تفاعلًا مرتفعًا", time: "قبل 38 دقيقة" },
      { title: "توصية بتحويل الميزانية إلى YouTube Shorts", time: "قبل ساعة" },
    ],
    summaryTitle: "ملخص التسويق",
    summaryLines: [
      "بقيت مشاعر منشورات الإطلاق إيجابية بنسبة 92%.",
      "تم تحديث نموذج الإسناد ببيانات الشركاء الجدد.",
    ],
    integrationGuide: {
      title: "تكامل الحملات",
      description: "زامن حملاتك مع Flow لإدارة الميزانيات والمحتوى تلقائيًا.",
      steps: [
        "أرسل بيانات الحملة إلى /agents/marketing/campaigns.",
        "ضمّن الهدف والميزانية كي يقترح الوكيل النص والإنفاق.",
        "أدرج الملخص الناتج في نظام الإعلانات أو CMS لديك.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("marketing").trigger({\n  campaign: "spring_launch",\n  budget: 12000,\n  focus: "conversion"\n});`,
        },
        {
          label: "Python",
          code: `client.agents("marketing").trigger({\n    "campaign": "awareness_push",\n    "budget": 8000,\n    "focus": "brand"\n})`,
        },
      ],
    },
  },
  "data-analytics": {
    description: "يعرض مؤشرات الأداء، يبرز الشذوذ، ويحافظ على توازن القيادة.",
    metrics: [
      { label: "لوحات محدثة", value: "56", change: "عبر 8 فرق" },
      { label: "درجة جودة البيانات", value: "97%", change: "+2% عن آخر فحص" },
      { label: "بطاقات الرؤى", value: "34", change: "تمت مشاركتها اليوم" },
      { label: "دقة التوقع", value: "93%", change: "+1.2% عن الخطة" },
    ],
    lineChart: {
      title: "نظرة نشاط",
      subtitle: "اجتماعات أسبوعية",
      primaryLabel: "تقارير منشأة",
      data: [
        { label: "الأسبوع 1", value: 22 },
        { label: "الأسبوع 2", value: 28 },
        { label: "الأسبوع 3", value: 31 },
        { label: "الأسبوع 4", value: 35 },
        { label: "الأسبوع 5", value: 36 },
      ],
      primaryColor: "#38bdf8",
    },
    barChart: {
      title: "مؤشر رضا العملاء",
      subtitle: "تقييم الفرق",
      primaryLabel: "النتيجة",
      data: [
        { label: "المنتج", value: 92 },
        { label: "النجاح", value: 89 },
        { label: "المالية", value: 94 },
        { label: "العمليات", value: 90 },
      ],
      primaryColor: "#fde047",
    },
    activityTitle: "ملاحظات مساعد البيانات",
    activities: [
      { title: "الإشارة إلى تراجع إيرادات أمريكا اللاتينية", time: "قبل 14 دقيقة" },
      { title: "اقتراح مؤشر جديد لتقسيم الاحتفاظ", time: "قبل 31 دقيقة" },
      { title: "مزامنة سرد اللوحات مع موجز القيادة", time: "قبل ساعة" },
    ],
    summaryTitle: "ملخص التحليلات",
    summaryLines: [
      "تم تسليم موجز تنفيذي إلى 12 صاحب مصلحة هذا الصباح.",
      "تجاوزت حداثة البيانات 99% لمصادر العملاء والإيرادات.",
    ],
    integrationGuide: {
      title: "تكامل التحليلات",
      description: "أرسل مؤشرات الأداء أو الشذوذ ليقوم الوكيل بصياغة ملخص تنفيذي.",
      steps: [
        "أرسل البيانات إلى /agents/data-analytics/report مع القيم والأسماء.",
        "يمكنك إضافة نقاط أبرزها للمساعدة في السرد.",
        "استخدم الملخص الناتج لإرسال موجز أو تحديث لوحة التحكم.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("data-analytics").trigger({\n  metric: "revenue",\n  value: 420000,\n  change: 0.12\n});`,
        },
        {
          label: "Python",
          code: `client.agents("data-analytics").trigger({\n    "metric": "nps",\n    "value": 67,\n    "change": 2\n})`,
        },
      ],
    },
  },
  sales: {
    description: "يتنبأ بالعملاء، يؤتمت التواصل، ويراقب التحويلات عبر الفرق.",
    metrics: [
      { label: "تغطية القمع", value: "4.3x", change: "+0.4 عن الهدف" },
      { label: "اجتماعات محجوزة", value: "68", change: "+12 هذا الأسبوع" },
      { label: "معدل الفوز", value: "34%", change: "+3% عن الشهر الماضي" },
      { label: "تسلسلات الرعاية", value: "112", change: "نشطة" },
    ],
    lineChart: {
      title: "سرعة الإيرادات",
      subtitle: "منذ بداية الربع",
      primaryLabel: "صفقات منجزة",
      data: [
        { label: "الأسبوع 1", value: 120 },
        { label: "الأسبوع 2", value: 180 },
        { label: "الأسبوع 3", value: 210 },
        { label: "الأسبوع 4", value: 260 },
        { label: "الأسبوع 5", value: 310 },
      ],
      primaryColor: "#f472b6",
    },
    barChart: {
      title: "تحويل العملاء المحتملين",
      subtitle: "المراحل",
      primaryLabel: "عملاء محتملون",
      data: [
        { label: "تم التواصل", value: 520 },
        { label: "مؤهل", value: 310 },
        { label: "عرض", value: 144 },
        { label: "منجز", value: 82 },
      ],
      primaryColor: "#10b981",
    },
    activityTitle: "ذكاء القنوات",
    activities: [
      { title: "تنشيط 6 عملاء محتملين خاملين", time: "قبل 16 دقيقة" },
      { title: "إشارة فرصة ترقية لقطاع التقنية المالية", time: "قبل 43 دقيقة" },
      { title: "مشاركة مقطع تمكين مع فريق المبيعات المبدئية", time: "قبل ساعة" },
    ],
    summaryTitle: "ملخص المبيعات",
    summaryLines: [
      "اقترح الذكاء الاصطناعي 9 خطوات للصفقات الكبرى اليوم.",
      "حسّن اختبار تسلسل A/B معدل الرد بنسبة 14%.",
    ],
    integrationGuide: {
      title: "تكامل المبيعات",
      description: "ارسل بيانات العملاء المحتملين للوكيل كي يقترح الخطوة التالية وينسق الرسائل.",
      steps: [
        "أرسل الحقول إلى /agents/sales/assist مع المرحلة وحجم الصفقة.",
        "دع الوكيل يصنف الأولويات أو يولد نص الرسالة.",
        "أعد خطة العمل الناتجة إلى CRM أو أداة التسلسل الخاصة بك.",
      ],
      snippets: [
        {
          label: "Node.js",
          code: `await client.agents("sales").trigger({\n  lead: "ACME",\n  arr: 54000,\n  stage: "proposal"\n});`,
        },
        {
          label: "Python",
          code: `client.agents("sales").trigger({\n    "lead": "Nadir Logistics",\n    "arr": 18000,\n    "stage": "discovery"\n})`,
        },
      ],
    },
  },
}

const arabicAgentDetails: Record<AgentSlug, AgentDetailCopy> = {
  "ai-call-center": {
    highlights: [
      "تصعيد تلقائي مع مسارات احتياطية للمتصلين المميزين",
      "مراقبة جودة تعتمد على المزاج مع نصوص دقيقة",
      "مزامنة فورية للتذاكر مع نظام إدارة علاقات العملاء",
    ],
    workflows: [
      "توجيه المتصلين المهمين إلى الفرق البشرية مع ملخص سياقي",
      "ترجمة فورية بين العربية والإنجليزية أثناء المكالمة",
      "تشغيل سير الضمان عند ظهور كلمات تدل على عطل أو مطالبة",
    ],
    integrations: ["Twilio", "Zendesk", "Salesforce"],
  },
  "order-support": {
    highlights: [
      "أتمتة كاملة لحالة الطلب والتسليم",
      "تنسيق عمليات الاسترداد مع ضوابط واضحة",
      "جدول زمني مباشر لكل طلب للعميل",
    ],
    workflows: [
      "رصد التأخير وإرسال تحديثات استباقية للعملاء",
      "جمع الأدلة قبل تحويل طلب الاسترداد إلى المالية",
      "دفع المحادثات المغلقة إلى نظام الدعم مع الوسوم المناسبة",
    ],
    integrations: ["Shopify", "Gorgias", "Slack"],
  },
  security: {
    highlights: [
      "تقييم مخاطر لكل جلسة",
      "اقتراح إجراءات جاهزة لكل إنذار",
      "حزم أدلة جاهزة للتدقيق والامتثال",
    ],
    workflows: [
      "تجميد الرموز تلقائيًا عند ارتفاع مؤشر الشذوذ",
      "تنبيه فرق المناوبة مع ملخص سياقي غني",
      "مزامنة التنبيهات مع أنظمة SIEM بعد المعالجة",
    ],
    integrations: ["CrowdStrike", "Okta", "PagerDuty"],
  },
  hr: {
    highlights: [
      "رسائل رعاية تلقائية للمرشحين",
      "مساعد سياسة تفاعلي للموظفين",
      "حجوزات مقابلات تراعي التوفر في التقويم",
    ],
    workflows: [
      "فرز السير الذاتية واستخراج مهارات مصنفة",
      "تقديم روابط حجز ذكية وفق فريق التوظيف",
      "الإجابة الفورية عن أسئلة الرواتب أو المزايا للموظفين",
    ],
    integrations: ["Greenhouse", "Workday", "Google Calendar"],
  },
  marketing: {
    highlights: [
      "ذكاء إبداعي متعدد القنوات",
      "كشف انحرافات الميزانية",
      "اكتشاف الشرائح والجماهير",
    ],
    workflows: [
      "التنبيه عند إرهاق التصميمات واقتراح نسخ جديدة",
      "تحويل الميزانيات بين الحملات عند تغير تكلفة الاكتساب",
      "مزامنة قصص أسبوعية مع أصحاب المصلحة",
    ],
    integrations: ["Meta Ads", "Google Ads", "Notion"],
  },
  "data-analytics": {
    highlights: [
      "ملخصات KPI مع سرد واضح",
      "تنبيهات فورية عن الشذوذ",
      "لوحات جاهزة للتنفيذيين",
    ],
    workflows: [
      "مراقبة المؤشرات وإرسال ملخصات Slack صباحية",
      "التعمق في أي مؤشر وشرح أسباب التغير",
      "نشر تقارير متعددة اللغات للمجلس بثلاث ضغطات",
    ],
    integrations: ["Snowflake", "Looker", "Slack"],
  },
  sales: {
    highlights: [
      "فحص شامل لقمع المبيعات مع نقاط نية",
      "تنبيهات لأفضل خطوة تالية",
      "كشف تسرب الإيرادات مبكرًا",
    ],
    workflows: [
      "تقديم ملاحظات وتوجيه بعد كل مكالمة اكتشاف",
      "مزامنة تنبيهات مخاطر التجديد داخل CRM",
      "إثراء العملاء المحتملين قبل حملات التواصل",
    ],
    integrations: ["HubSpot", "Salesforce", "Gong"],
  },
}

export const translations: Record<Language, TranslationTree> = {
  en: {
    nav: {
      home: "Home",
      features: "Features",
      pricing: "Pricing",
      docs: "Docs",
      signIn: "Sign In",
      dashboards: "Dashboards",
    },
    home: {
      heroKicker: "Multi-agent platform",
      heroHeadline: "Flow",
      heroDescription: "AI Agents that understand, engage, and scale your business.",
      mainHeading: "Transform Your Business with AI-Powered Call Agents",
      mainDescription:
        "Flow provides intelligent AI agents that handle customer interactions seamlessly. Our advanced AI understands context, speaks naturally, and scales effortlessly to meet your business vision.",
      agentsTitle: "Meet the agents",
      learnMore: "Learn More",
      scrollLabel: "Scroll to main section",
      carouselKicker: "Agent roster",
      agentsDescription: "Explore specialized AI teammates tuned for support, ops, sales, and growth.",
      agentCardLabel: "Autonomous",
      getStarted: "Get started",
      viewFeatures: "View details",
    },
    featuresPage: {
      kicker: "Exploration",
      heading: "Discover Flow – Smart AI Agents for Business",
      subheading: "Interactive filters, contextual cards, and adaptive layouts make it easy to compare agents.",
      overviewTitle: "What is Flow?",
      paragraphs: [
        "Flow is an AI platform built to modernize customer experience, sales, marketing, operations, and more. Each agent connects to your stack, learns quickly, and delivers context-aware conversations.",
        "Whether you're automating support or orchestrating an enterprise workflow, Flow's agents combine premium design, analytics, and multilingual experiences so your teams stay in control.",
      ],
      agentsTitle: "Our AI Agents",
      cta: "See Pricing",
      scrollHint: "Scroll to explore agents",
      filters: {
        label: "Filter by speciality",
        sizeLabel: "Company size",
        categories: {
          all: "All",
          support: "Support",
          security: "Security",
          hr: "HR",
          marketing: "Marketing",
          analytics: "Analytics",
          sales: "Sales",
        },
        sizes: {
          all: "All company sizes",
          small: "Startups",
          medium: "Growth teams",
          enterprise: "Enterprise",
        },
      },
      detailBlocks: {
        workflows: "Example workflows",
        integrations: "Integrations",
      },
      expand: "Expand",
      collapse: "Collapse",
      compare: "Compare agents",
      compareTitle: "Side-by-side clarity",
      agentDetails: englishAgentDetails,
    },
    pricing: {
      heading: "Pricing Plans",
      subheading: "Choose the perfect AI agent for your current priority and expand anytime.",
      customPlanTitle: "Custom AI System",
      customPlanDescription: "Contact us to build a tailored solution for your business.",
      customPlanPrice: "Contact us for pricing",
    customPlanFeatures: [
      "Dedicated AI architects and solution engineers",
      "Private deployment aligned with your compliance needs",
      "Onboarding, training, and playbook creation",
      "Advanced analytics and success reviews",
    ],
    dialogTitle: "Book a Meeting",
    dialogDescription: "Share your goals and we'll design a system blueprint with you.",
    agentPage: {
      kicker: "Agent subscription",
      backLabel: "All pricing",
      scrollToPlans: "Browse plans",
      viewFeatures: "View on Features",
      alreadySubscribed: "You're already subscribed to this agent.",
      activePlanLabel: "Current plan:",
      renewsLabel: "Renews",
      goToDashboard: "Open dashboard",
      authHint: "Sign in to pick a plan and unlock the dashboard instantly.",
      perksTitle: "What you unlock",
      perks: [
        "Dedicated seat for this Flow agent",
        "Full dashboard + API key access",
        "English & Arabic conversation packs",
        "Priority roadmap feedback loop",
      ],
      planLabels: {
        monthly: "Monthly",
        "six-month": "6 Months",
        yearly: "Yearly",
      },
      planDescriptions: {
        monthly: "Flexible month-to-month access with no commitments.",
        "six-month": "Lock pricing for half the year and save on ops time.",
        yearly: "Best rate plus premium support and roadmap reviews.",
      },
      monthlyPerks: "Billed monthly",
      perMonthSuffix: "avg per month",
      bestValue: "Best value",
      subscribeCta: "Subscribe & launch",
    },
  },
    footer: {
      tagline: "AI Agents that understand, engage, and scale your business.",
      contact: "Contact",
      quickLinks: "Quick Links",
      about: "About",
      since: "Since 2025",
      rights: "Flow © 2025. All rights reserved.",
      location: "Iraq, Baghdad",
    },
    authFlow: {
      kicker: "Account access",
      heading: "Sign in or create a Flow account",
      subheading: "Sessions stay in your browser so you can explore every agent without a backend.",
      description: "Switch tabs to sign in or spin up a new workspace in seconds.",
      tabs: {
        signIn: "Sign In",
        signUp: "Create Account",
      },
      labels: {
        email: "Email",
        password: "Password",
        displayName: "Display name",
      },
      actions: {
        signIn: "Sign In",
        signUp: "Create Account",
      },
      states: {
        signingIn: "Signing in...",
        signingUp: "Creating account...",
        signInSuccess: "Welcome back! Redirecting...",
        signUpSuccess: "Account ready. Redirecting...",
      },
      errors: {
        invalidCredentials: "We couldn’t match that email or password.",
        accountExists: "This email already has an account.",
        passwordShort: "Use at least 6 characters.",
        requiredFields: "Email and password are required.",
      },
      helpers: {
        needAccount: "Need an account?",
        haveAccount: "Already onboarded?",
      },
    },
    auth: {
      signInToSubscribe: "Please sign in to subscribe.",
    },
    chatbot: {
      bubbleLabel: "Open Flow Assistant",
      greeting: "Hi! I’m Flow Assistant 🤖",
      subtext: "How can I help you today?",
      suggestionsTitle: "Quick replies",
      closeLabel: "Close chatbot",
      quickReplies: [
        {
          key: "bookDemo",
          label: "Book a demo",
          response: "Great! I’ll connect you with our team to find a time that fits your schedule.",
        },
        {
          key: "pricing",
          label: "Learn about our pricing",
          response: "Flow offers agent-specific plans and a custom system tier. Check the pricing page for the latest bundles.",
        },
        {
          key: "contactSupport",
          label: "Contact support",
          response: "You can reach support at flow@gmail.com or start a conversation here and we’ll follow up.",
        },
      ],
    },
    common: {
      subscribe: "Subscribe",
      learnMore: "Learn More",
      seePricing: "See Pricing",
      viewDashboard: "Open dashboard",
      bookMeeting: "Book a Meeting",
      contactViaChatbot: "Contact us via Chatbot",
      signOut: "Sign Out",
      languageToggleLabel: "Switch language",
      english: "English",
      arabic: "العربية",
      menuToggle: "Toggle menu",
    },
    contact: {
      phone: "Phone",
      email: "Email",
    },
    docsPage: {
      heroKicker: "Documentation",
      heroTitle: "Flow Model & Platform Docs",
      heroSubtitle: "Understand how the mock multi-agent platform behaves across auth, features, dashboards, and docs.",
      tocTitle: "On this page",
      faqTitle: "FAQ",
      faqHeading: "Common questions",
      backToTop: "Back to top",
      sections: [
        {
          id: "introduction",
          title: "Introduction",
          paragraphs: [
            "Flow is a cinematic multi-agent experience that simulates a production platform for marketing, support, and operations.",
            "Every screen mirrors how the theme, typography, and 3D surfaces behave when agents coordinate decisions across regions.",
          ],
          bullets: [
            "Multi-agent orchestration covering call center, order support, security, HR, marketing, analytics, and sales personas.",
            "Front-end only implementation: accounts, subscriptions, API keys, and settings live inside browser storage.",
            "Dark-first aesthetic mirrored in light mode plus native English/Arabic layout direction.",
          ],
        },
        {
          id: "getting-started",
          title: "Getting Started",
          paragraphs: [
            "Use the Sign In / Create Account screen to spin up mock users. After submitting, sessions persist inside sessionStorage.",
            "Subscriptions are tied to each user. CTAs remember the agent you selected so redirects land back on pricing or dashboards after auth.",
          ],
          bullets: [
            "Create an account with any email and password.",
            "Return later and sign back in with the same credentials.",
            "Use the global Sign Out button in the header to clear the session.",
          ],
        },
        {
          id: "auth",
          title: "Authentication & Sessions",
          paragraphs: [
            "User profiles are stored in localStorage under flow-users while the active session email lives in sessionStorage.",
            "Passwords remain plain text because this is a mock product. API keys, settings, and subscriptions mutate the same record.",
          ],
          bullets: [
            "No backend calls or external APIs are invoked.",
            "Redirects respect the ?next query parameter when coming from pricing or dashboards.",
            "The header avatar updates instantly when a session is active.",
          ],
        },
        {
          id: "agents",
          title: "Agents & Dashboards",
          paragraphs: [
            "Each agent ships with bespoke dashboards containing metrics, charts, activities, summaries, and contextual call logs.",
            "Settings sliders, dropdowns, and toggles update per-agent configuration so admins can rehearse workflow changes.",
          ],
          bullets: [
            "Metrics and charts use localization-friendly copy from this file.",
            "API keys, settings, and subscriptions are isolated per agent and per user.",
            "Trend cards highlight last 7 days, last 30 days, and realtime momentum.",
          ],
        },
        {
          id: "api-keys",
          title: "API Keys & Integrations",
          paragraphs: [
            "The API keys section lets you generate, copy, and revoke mock credentials per agent.",
            "Keys are masked after creation but remain accessible through the copy action.",
          ],
          bullets: [
            "Keys are stored per agent, per user inside localStorage.",
            "Copy uses the Clipboard API and surfaces tactile feedback.",
            "Revoking a key immediately removes it from the local record.",
          ],
          callout: "In production, keys would be encrypted and stored server-side with audit logs.",
        },
        {
          id: "experience",
          title: "Multi-language & Theme",
          paragraphs: [
            "The language toggle switches between English and Arabic, adjusts direction, and swaps every piece of copy.",
            "The animated theme toggler flips CSS variables so cards, charts, and gradients respect dark or light mode.",
          ],
          bullets: [
            "Shadcn UI and MagicUI components subscribe to the same design tokens.",
            "Charts choose palettes with enough contrast for each theme.",
            "Docs, dashboards, chat, and filters are all theme-aware.",
          ],
        },
      ],
      faq: [
        {
          question: "Is Flow connected to a backend?",
          answer: "No. Everything runs on the client with mocked data stored in localStorage and sessionStorage.",
        },
        {
          question: "How do subscriptions work?",
          answer: "When you click Subscribe we tag the agent against your mock user and route you to the corresponding dashboard.",
        },
        {
          question: "Can I test multiple agents?",
          answer: "Yes. Create or sign in once, then generate API keys, tweak settings, and open dashboards for any agent.",
        },
        {
          question: "Does Flow support Arabic fully?",
          answer: "Yes. Copy, layout direction, and theme colors adapt when you toggle between EN and AR.",
        },
      ],
    },
    dashboardExtras: {
      signInPrompt: "Sign in to unlock this dashboard.",
      last7: "Last 7 days",
      last7Description: "Change across your primary metric.",
      last30: "Last 30 days",
      last30Description: "Total volume processed.",
      sparkline: "Realtime momentum",
      apiKeys: "API keys",
      generateKey: "Generate key",
      emptyKeys: "No keys yet. Create one to simulate integrations.",
      copy: "Copy",
      copied: "Copied!",
      revoke: "Revoke",
      settings: "Agent settings",
      rotate: "Rotate",
      keyPermission: "Permission",
      lastUsed: "Last used",
      usageHistory: "Usage history",
      integrationTitle: "Integration quickstart",
      integrationSteps: "Implementation steps",
    },
    agents: englishAgents,
    dashboards: englishDashboards,
  },
  ar: {
    nav: {
      home: "الرئيسية",
      features: "الميزات",
      pricing: "الأسعار",
      docs: "الوثائق",
      signIn: "تسجيل الدخول",
      dashboards: "لوحات التحكم",
    },
    home: {
      heroKicker: "منصة متعددة الوكلاء",
      heroHeadline: "Flow",
      heroDescription: "وكلاء ذكاء اصطناعي يفهمون عملك ويطورونه.",
      mainHeading: "حوّل عملك مع وكلاء المكالمات المدعومين بالذكاء الاصطناعي",
      mainDescription:
        "يقدم Flow وكلاء أذكياء يتعاملون مع تفاعلات العملاء بسلاسة. يفهمون السياق، يتحدثون بطبيعية، ويتوسعون بسهولة ليلائموا رؤيتك.",
      agentsTitle: "تعرف على الوكلاء",
      learnMore: "اعرف المزيد",
      scrollLabel: "انتقل للأسفل للاطلاع",
      carouselKicker: "تشكيلة الوكلاء",
      agentsDescription: "استكشف وكلاء ذكاء اصطناعي متخصصين للدعم والعمليات والمبيعات والنمو.",
      agentCardLabel: "ذاتي",
      getStarted: "ابدأ الآن",
      viewFeatures: "تفاصيل الميزات",
    },
    featuresPage: {
      kicker: "استكشاف",
      heading: "اكتشف Flow – وكلاء ذكاء اصطناعي للأعمال",
      subheading: "تخطيطات ديناميكية ومرشحات سهلة تساعدك على مقارنة الوكلاء بسرعة.",
      overviewTitle: "ما هو Flow؟",
      paragraphs: [
        "Flow منصة ذكاء اصطناعي لتحديث تجربة العملاء والمبيعات والتسويق والعمليات وأكثر. كل وكيل يتصل بنظامك ويتعلم بسرعة ويقدم محادثات واعية بالسياق.",
        "سواء كنت تؤتمت الدعم أو تدير سير عمل على مستوى المؤسسة، تجمع وكلاء Flow بين التصميم الفاخر والتحليلات والتجربة متعددة اللغات لإبقاء الفرق في الصدارة.",
      ],
      agentsTitle: "وكلاؤنا",
      cta: "اطلع على الأسعار",
      scrollHint: "اسحب لاستعراض الوكلاء",
      filters: {
        label: "فلترة حسب التخصص",
        sizeLabel: "حجم الشركة",
        categories: {
          all: "الكل",
          support: "الدعم",
          security: "الأمن",
          hr: "الموارد البشرية",
          marketing: "التسويق",
          analytics: "التحليلات",
          sales: "المبيعات",
        },
        sizes: {
          all: "كل الأحجام",
          small: "الشركات الناشئة",
          medium: "شركات النمو",
          enterprise: "المؤسسات",
        },
      },
      detailBlocks: {
        workflows: "أمثلة على سير العمل",
        integrations: "التكاملات",
      },
      expand: "عرض المزيد",
      collapse: "إخفاء التفاصيل",
      compare: "قارن الوكلاء",
      compareTitle: "وضوح جنبًا إلى جنب",
      agentDetails: arabicAgentDetails,
    },
    pricing: {
      heading: "خطط الأسعار",
      subheading: "اختر الوكيل المناسب لأولوياتك الحالية ووسّع متى شئت.",
      customPlanTitle: "نظام ذكاء اصطناعي مخصص",
      customPlanDescription: "تواصل معنا لبناء حل مصمم لعملك.",
      customPlanPrice: "تواصل معنا للتسعير",
      customPlanFeatures: [
        "مهندسو حلول وخبراء ذكاء اصطناعي مخصصون",
        "نشر خاص متوافق مع متطلباتك",
        "إعداد، تدريب، وإنشاء أدلة عمل",
        "تحليلات متقدمة ومراجعات نجاح",
      ],
      dialogTitle: "احجز اجتماعًا",
      dialogDescription: "شاركنا أهدافك وسنصمم مخطط النظام معك.",
      agentPage: {
        kicker: "اشتراك الوكيل",
        backLabel: "كل الأسعار",
        scrollToPlans: "استعرض الخطط",
        viewFeatures: "عرض في صفحة الميزات",
        alreadySubscribed: "أنت مشترك بهذا الوكيل.",
        activePlanLabel: "الخطة الحالية:",
        renewsLabel: "تتجدد",
        goToDashboard: "افتح اللوحة",
        authHint: "سجّل الدخول لاختيار الخطة وفتح اللوحة فورًا.",
        perksTitle: "ما الذي تحصل عليه",
        perks: [
          "مقعد مخصص لهذا الوكيل",
          "وصول كامل للوحة التحكم ومفاتيح API",
          "حوارات إنجليزية وعربية",
          "أولوية لتقديم الملاحظات على خارطة الطريق",
        ],
        planLabels: {
          monthly: "شهري",
          "six-month": "6 أشهر",
          yearly: "سنوي",
        },
        planDescriptions: {
          monthly: "اشتراك مرن بدفعات شهرية بدون التزام.",
          "six-month": "ثبّت السعر لنصف عام ووفر التكاليف.",
          yearly: "أفضل سعر مع دعم وخارطة طريق مخصصة.",
        },
        monthlyPerks: "يُدفع شهريًا",
        perMonthSuffix: "متوسط شهري",
        bestValue: "أفضل قيمة",
        subscribeCta: "اشترك وابدأ",
      },
    },
    footer: {
      tagline: "وكلاء ذكاء اصطناعي يفهمون ويطورون عملك.",
      contact: "تواصل",
      quickLinks: "روابط سريعة",
      about: "حول",
      since: "منذ 2025",
      rights: "Flow © 2025. جميع الحقوق محفوظة.",
      location: "العراق، بغداد",
    },
    authFlow: {
      kicker: "وصول الحساب",
      heading: "سجل دخولك أو أنشئ حساب Flow",
      subheading: "تبقى الجلسات داخل المتصفح لتستكشف الوكلاء بدون واجهة خلفية.",
      description: "بدّل بين التبويبات لتسجيل الدخول أو إنشاء مساحة جديدة في ثوانٍ.",
      tabs: {
        signIn: "تسجيل الدخول",
        signUp: "إنشاء حساب",
      },
      labels: {
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        displayName: "اسم العرض",
      },
      actions: {
        signIn: "تسجيل الدخول",
        signUp: "إنشاء حساب",
      },
      states: {
        signingIn: "جار تسجيل الدخول...",
        signingUp: "جار إنشاء الحساب...",
        signInSuccess: "مرحبًا بعودتك! جارٍ التحويل...",
        signUpSuccess: "تم تجهيز الحساب. جارٍ التحويل...",
      },
      errors: {
        invalidCredentials: "تعذّر مطابقة البريد أو كلمة المرور.",
        accountExists: "هذا البريد لديه حساب بالفعل.",
        passwordShort: "استخدم 6 أحرف على الأقل.",
        requiredFields: "البريد وكلمة المرور مطلوبان.",
      },
      helpers: {
        needAccount: "هل تحتاج حسابًا؟",
        haveAccount: "هل لديك حساب مسبقًا؟",
      },
    },
    auth: {
      signInToSubscribe: "يرجى تسجيل الدخول للاشتراك.",
    },
    chatbot: {
      bubbleLabel: "افتح مساعد Flow",
      greeting: "مرحبًا! أنا مساعد Flow 🤖",
      subtext: "كيف أستطيع مساعدتك اليوم؟",
      suggestionsTitle: "ردود سريعة",
      closeLabel: "إغلاق المساعد",
      quickReplies: [
        {
          key: "bookDemo",
          label: "حجز عرض توضيحي",
          response: "رائع! سأتواصل مع الفريق لاختيار وقت يناسب جدولك.",
        },
        {
          key: "pricing",
          label: "التعرف على الأسعار",
          response: "يقدم Flow خططًا خاصة لكل وكيل وخيارًا مخصصًا. اطلع على صفحة الأسعار لأحدث الباقات.",
        },
        {
          key: "contactSupport",
          label: "التواصل مع الدعم",
          response: "يمكنك مراسلتنا على flow@gmail.com أو بدء محادثة هنا وسنتابعك.",
        },
      ],
    },
    common: {
      subscribe: "اشترك",
      learnMore: "اعرف المزيد",
      seePricing: "اطلع على الأسعار",
      viewDashboard: "افتح لوحة التحكم",
      bookMeeting: "احجز اجتماعًا",
      contactViaChatbot: "تواصل عبر المساعد",
      signOut: "تسجيل الخروج",
      languageToggleLabel: "تبديل اللغة",
      english: "English",
      arabic: "العربية",
      menuToggle: "تبديل القائمة",
    },
    contact: {
      phone: "هاتف",
      email: "بريد",
    },
    docsPage: {
      heroKicker: "الوثائق",
      heroTitle: "دليل نموذج ومنصة Flow",
      heroSubtitle:
        "تعرّف على كيفية تصرف المنصة متعددة الوكلاء عبر المصادقة والميزات ولوحات التحكم والمحتوى.",
      tocTitle: "محتويات الصفحة",
      faqTitle: "الأسئلة الشائعة",
      faqHeading: "أسئلة متكررة",
      backToTop: "العودة للأعلى",
      sections: [
        {
          id: "introduction",
          title: "مقدمة",
          paragraphs: [
            "Flow تجربة متعددة الوكلاء تحاكي منصة إنتاج للتسويق والدعم والعمليات.",
            "كل شاشة تعكس كيفية تفاعل السمة والخطوط والأسطح ثلاثية الأبعاد عندما يتعاون الوكلاء عبر المناطق.",
          ],
          bullets: [
            "تنسيق متعدد الوكلاء يغطي مركز الاتصال ودعم الطلبات والأمن والموارد البشرية والتسويق والتحليلات والمبيعات.",
            "تنفيذ يعتمد على الواجهة الأمامية فقط: الحسابات والاشتراكات ومفاتيح API والإعدادات محفوظة داخل المتصفح.",
            "تصميم داكن كأساس مع نسخة فاتحة وتوافق كامل للإنجليزية والعربية.",
          ],
        },
        {
          id: "getting-started",
          title: "البدء السريع",
          paragraphs: [
            "استخدم شاشة تسجيل الدخول/إنشاء الحساب لبناء مستخدمين تجريبيين. بعد الإرسال تبقى الجلسة محفوظة في sessionStorage.",
            "ترتبط الاشتراكات بكل مستخدم. أزرار البدء تتذكر الوكيل الذي اخترته وتعيدك إلى التسعير أو لوحة التحكم بعد المصادقة.",
          ],
          bullets: [
            "أنشئ حسابًا بأي بريد وكلمة مرور.",
            "عد لاحقًا وسجّل دخولك بنفس البيانات.",
            "استخدم زر تسجيل الخروج في الرأس لمسح الجلسة.",
          ],
        },
        {
          id: "auth",
          title: "المصادقة والجلسات",
          paragraphs: [
            "تُخزن ملفات المستخدمين في localStorage تحت flow-users بينما يبقى البريد النشط في sessionStorage.",
            "كلمات المرور نصية لأن التجربة تجريبية. تحديثات مفاتيح API والإعدادات والاشتراكات تعدّل نفس السجل.",
          ],
          bullets: [
            "لا توجد استدعاءات خلفية أو واجهات خارجية.",
            "إعادة التوجيه تحترم وسيطة ?next عند القدوم من الأسعار أو اللوحات.",
            "تتغير أيقونة الرأس فور تفعيل الجلسة.",
          ],
        },
        {
          id: "agents",
          title: "الوكلاء ولوحات التحكم",
          paragraphs: [
            "كل وكيل مزود بلوحات مخصصة تضم مؤشرات ورسومات وأنشطة وخلاصات سياقية.",
            "عناصر التحكم من منزلقات وخيارات ومفاتيح تعدّل إعدادات كل وكيل لتجربة إدارة حقيقية.",
          ],
          bullets: [
            "المؤشرات والرسومات تستند إلى نصوص قابلة للتعريب من هذا الملف.",
            "مفاتيح API والإعدادات والاشتراكات معزولة لكل وكيل ولكل مستخدم.",
            "بطاقات الاتجاه تعرض آخر 7 أيام وآخر 30 يومًا والزخم اللحظي.",
          ],
        },
        {
          id: "api-keys",
          title: "مفاتيح API والتكاملات",
          paragraphs: [
            "يتيح قسم مفاتيح API إنشاء ونسخ وإلغاء مفاتيح تجريبية لكل وكيل.",
            "تبقى المفاتيح مخفية بعد إنشائها لكن يمكن نسخها في أي وقت.",
          ],
          bullets: [
            "المفاتيح محفوظة لكل وكيل ولكل مستخدم داخل localStorage.",
            "النسخ يستخدم واجهة الحافظة ويوفر تغذية بصرية.",
            "إلغاء المفتاح يزيله فورًا من السجل المحلي.",
          ],
          callout: "في بيئة الإنتاج تُخزن المفاتيح مشفرة على الخادم مع سجلات تدقيق.",
        },
        {
          id: "experience",
          title: "تعدد اللغات والثيمات",
          paragraphs: [
            "محوّل اللغة يبدل بين الإنجليزية والعربية ويعكس الاتجاه ويغير جميع النصوص.",
            "محوّل الثيم المتحرك يبدل متغيرات CSS لتستجيب البطاقات والرسومات والخلفيات للوضع الداكن أو الفاتح.",
          ],
          bullets: [
            "مكونات Shadcn و MagicUI تعتمد على نفس متغيرات التصميم.",
            "الرسومات تختار لوحات ألوان متباينة لكل ثيم.",
            "الوثائق واللوحات والمساعد والمرشحات كلها متوافقة مع الثيم.",
          ],
        },
      ],
      faq: [
        {
          question: "هل يتصل Flow بواجهة خلفية حقيقية؟",
          answer: "لا. كل شيء يعمل على الواجهة الأمامية مع بيانات مخزنة محليًا.",
        },
        {
          question: "كيف تعمل الاشتراكات؟",
          answer: "عند النقر على اشتراك نربط الوكيل بحسابك التجريبي ثم نوجهك إلى لوحة التحكم المناسبة.",
        },
        {
          question: "هل أستطيع تجربة عدة وكلاء؟",
          answer: "نعم، يمكنك إنشاء حساب واحد ثم إدارة المفاتيح والإعدادات لكل وكيل.",
        },
        {
          question: "هل يدعم Flow العربية بالكامل؟",
          answer: "نعم، يتم تغيير النص والاتجاه والألوان عند التبديل بين EN و AR.",
        },
      ],
    },
    dashboardExtras: {
      signInPrompt: "سجّل الدخول لعرض هذه اللوحة.",
      last7: "آخر 7 أيام",
      last7Description: "التغير عبر المؤشر الرئيسي.",
      last30: "آخر 30 يومًا",
      last30Description: "إجمالي الحجم المعالج.",
      sparkline: "الزخم اللحظي",
      apiKeys: "مفاتيح API",
      generateKey: "إنشاء مفتاح",
      emptyKeys: "لا توجد مفاتيح بعد. أنشئ واحدًا لمحاكاة التكامل.",
      copy: "نسخ",
      copied: "تم النسخ!",
      revoke: "إلغاء",
      settings: "إعدادات الوكيل",
      rotate: "تدوير",
      keyPermission: "الصلاحية",
      lastUsed: "آخر استخدام",
      usageHistory: "سجل الاستخدام",
      integrationTitle: "دليل التكامل السريع",
      integrationSteps: "خطوات التنفيذ",
    },
    agents: arabicAgents,
    dashboards: arabicDashboards,
  },
}

export type Dictionary = typeof translations.en
