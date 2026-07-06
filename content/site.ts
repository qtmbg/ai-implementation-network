// =====================================================================
// SITE CONFIG: the one file you edit before launch.
// Everything marked TODO must be set. See README.md for the runbook.
// =====================================================================

export const site = {
  name: "AI Implementation Network",
  short: "AIN",
  tagline: "Systems that ship. Then we hand over.",

  // TODO: real domain. Also set NEXT_PUBLIC_SITE_URL in Vercel env.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ai-implementation-network.vercel.app",

  // TODO: your Calendly link for the 30-min diagnosis call
  calendly: "https://calendly.com/your-link/diagnosis",

  // TODO: public contact email (lead form delivery is set via env)
  email: "hello@aiimplementation.network",

  // TODO: the lead architect's LinkedIn (the content engine points here)
  linkedin: "https://www.linkedin.com/in/your-profile",

  // Video slots. Leave "" to show the styled placeholder frame.
  // Paste a YouTube/Loom EMBED url when recorded.
  // Scripts for both are in content/video-scripts.md
  video: {
    heroVsl: "",     // 90-second homepage VSL
    aboutIntro: "",  // 60-second about-page intro
  },

  newsletter: {
    name: "One System a Week",
    pitch:
      "One real AI system, broken down: what it replaces, how it works, what it costs to build. Written for operators, not engineers. Weekly, free.",
  },
} as const;

export type OfferKey = "audit" | "training" | "deposit";

// Prices shown on the page. Amounts actually charged live in Stripe;
// keep these labels in sync with your Stripe Products.
export const offers = [
  {
    key: "audit" as OfferKey,
    kicker: "START HERE",
    name: "AI Opportunity Audit",
    price: "$1,490",
    unit: "fixed · one week",
    summary:
      "We map your processes, rank where AI actually pays, and hand you a build-ready roadmap. Useful even if we never build together.",
    includes: [
      "Two working sessions with the people who run the process",
      "A map of your workflows and where the hours actually go",
      "Ranked opportunities: build first, skip, or kill",
      "A build-ready spec for the top opportunity, with a fixed quote",
    ],
    note: "Credited in full against a sprint if we build together.",
    cta: "Buy the audit",
  },
  {
    key: "training" as OfferKey,
    kicker: "FOR TEAMS",
    name: "Team Enablement Day",
    price: "$3,900",
    unit: "per day · on-site or remote",
    summary:
      "One day that moves your team from AI-curious to AI-operational. Built on your real work, not generic demos. They leave with running workflows.",
    includes: [
      "Pre-day intake: we learn your tools and bottlenecks first",
      "Hands-on: every person builds with their own real tasks",
      "Your prompt and workflow library, written down, owned by you",
      "30-day follow-up call to fix what drifted",
    ],
    note: "Led by architects certified through Anthropic and OpenAI.",
    cta: "Book the day",
  },
  {
    key: "deposit" as OfferKey,
    kicker: "THE CORE OFFER",
    name: "Implementation Sprint",
    price: "from $9,500",
    unit: "fixed quote after audit · 4–10 weeks",
    summary:
      "The full build: diagnosis to handover. Working software on your infrastructure, one or two operators trained, then we exit. The $2,500 reserves your start date and is deducted from the quote.",
    includes: [
      "Fixed scope, fixed price, fixed date, in writing",
      "Weekly working demos: you steer while steering is cheap",
      "Operator training on the real system, in plain language",
      "Code, docs, and ownership transferred. Then we leave.",
    ],
    note: "A few sprints run at a time. The deposit holds your slot.",
    cta: "Reserve a slot · $2,500",
  },
] as const;

export const faq = [
  {
    q: "Is this just a training in disguise?",
    a: "No. The deliverable is working software running on your infrastructure. The training is a side effect: your operators learn the system by running the real thing, not a slide about it. You keep the capability after we go, not a certificate.",
  },
  {
    q: "Will my team actually use what you build?",
    a: "Adoption is built into the method. We only build systems your people had input on, and we train the exact operators who will run it. People use what they helped shape, and they trust what they understand.",
  },
  {
    q: "Who exactly works on my project?",
    a: "A lead architect owns your build end to end, and brings in a specialist from the network only when your problem needs one. You always know who is building, and you work with them directly. No account managers, no junior handoffs.",
  },
  {
    q: "What if we do not have engineers?",
    a: "You do not need any. You need one or two people willing to learn the system. We train them in plain language until they can operate it and make small changes without us. You own the code, so any developer can extend it later.",
  },
  {
    q: "What if the project fails?",
    a: "Scope is deliberately small and loops are short. You see the system running every week. If it is not working by week three, we pivot or stop, and unused sprint fees are returned. You only pay for work that is moving.",
  },
  {
    q: "Do you stay after launch?",
    a: "No, and that is the point. We hand over and exit. If you want us on call, there is an optional retainer, but the system is designed to run without it. Independence is the deliverable, not an upsell.",
  },
  {
    q: "How much does it cost?",
    a: "The diagnosis call is free. The audit is $1,490 fixed. A team day is $3,900. Sprints start at $9,500 and are quoted exactly, in writing, after the audit. No hourly billing, no surprises.",
  },
  {
    q: "Which industries do you work with?",
    a: "The method does not care about the industry, the problem does. Hospitality, HR, clinics, legal, e-commerce, agencies, logistics: the shape is always the same. A specific process that eats time or loses money, reduced to a system your team can run.",
  },
];
