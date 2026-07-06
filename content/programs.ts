// The three deep-dive builds, rendered at /programs/[slug].

export type Program = {
  slug: string;
  no: string;
  title: string;
  teaser: string;
  outcome: string;
  symptoms: string[];
  whyOldFails: string;
  system: string;
  flow: { label: string; text: string; out?: boolean }[];
  stack: string[];
  now: string[];
  engage: { k: string; v: string }[];
};

export const programs: Program[] = [
  {
    slug: "internal-workflows",
    no: "01",
    title: "Automating the work nobody should do by hand",
    teaser:
      "The same data entered in three places. Answers trapped in people's heads. New hires slow because the knowledge never got written down.",
    outcome: "The boring work runs itself. Onboarding measured in days.",
    symptoms: [
      "Your team enters the same customer detail three times, across your CRM, your chat, and email.",
      "The answer to a common question exists, in a document, that nobody can find in the moment.",
      "A new hire takes weeks to be useful because the real process only lives in one person's head.",
    ],
    whyOldFails:
      "Off-the-shelf tools assume a workflow you do not run, so they get abandoned. A training day teaches the tool, not your process, and it does not stick. Hiring a developer means losing them to the next urgent thing before it is done.",
    system:
      "An internal assistant plus a quiet automation layer. It reads your own documents and tools, answers and drafts in your voice, and routes the exceptions to a person. Guardrails keep it from inventing anything it cannot cite.",
    flow: [
      { label: "Inputs", text: "Your docs, CRM, inbox, tickets" },
      { label: "Logic", text: "Retrieve, draft, route, flag" },
      { label: "Outputs", text: "Answers, filled records, clean handoffs", out: true },
    ],
    stack: ["Python", "Retrieval / RAG", "Supabase", "Your existing tools"],
    now: [
      "People stop being the search engine. Answers come back in seconds, sourced from your own documents.",
      "The repetitive entry and routing runs on its own, with a human only where judgment is actually needed.",
      "A new hire is productive in days, because the system carries the knowledge instead of a colleague.",
    ],
    engage: [
      { k: "Timeline", v: "Roughly 4 to 8 weeks." },
      { k: "Price", v: "Fixed, quoted after the audit." },
      { k: "Your time", v: "A few hours a week: data access, a couple of interviews, review." },
      { k: "Handover", v: "One or two operators trained. You own the code." },
    ],
  },
  {
    slug: "customer-facing-ai",
    no: "02",
    title: "Putting AI in front of your customers, on purpose",
    teaser:
      "Your inbox is the bottleneck. You lose bookings and sales after hours. Support answers the same questions forever.",
    outcome: "A product that serves and sells while you sleep, in your voice.",
    symptoms: [
      "Your inbox and chat are the bottleneck. Response time is your real product, and it is slipping.",
      "You lose bookings, orders, or leads overnight and on weekends, when no one is at the keyboard.",
      "Support spends its day answering the same handful of questions in slightly different words.",
    ],
    whyOldFails:
      "A bolted-on chatbot is generic, off-brand, and makes things up, so it damages trust instead of building it. A real customer-facing product needs a builder who understands both the model and your business, and most vendors only understand one.",
    system:
      "A customer-facing assistant grounded in your live data. It answers in your voice, takes real actions through your systems, and refuses to invent. Every capability is scoped and tested against how it can go wrong before it goes live.",
    flow: [
      { label: "Inputs", text: "Customer message, your live catalogue and rules" },
      { label: "Logic", text: "Answer in brand voice, act, escalate" },
      { label: "Outputs", text: "Bookings, orders, resolved questions, clean escalations", out: true },
    ],
    stack: ["Next.js", "Model API", "Your booking / commerce", "Guardrails"],
    now: [
      "A customer-facing assistant that speaks in your brand voice and knows your real inventory, prices, and policies.",
      "It can act, not just chat: quote, book, route, and hand off to a human at the exact right moment.",
      "It is yours, running on your infrastructure. Not a rented widget you keep paying per seat to lease.",
    ],
    engage: [
      { k: "Timeline", v: "Roughly 6 to 10 weeks." },
      { k: "Price", v: "Fixed, quoted after the audit." },
      { k: "Your time", v: "Brand voice, your data, and sign-off on what it is allowed to do." },
      { k: "Handover", v: "Operators trained to update and monitor it. You own the code." },
    ],
  },
  {
    slug: "data-to-decisions",
    no: "03",
    title: "Turning your data into decisions you will actually make",
    teaser:
      "Dashboards nobody opens. Months of data, zero decisions. Every question needs an analyst and three days.",
    outcome: "A weekly brief that tells you where to look, in a sentence.",
    symptoms: [
      "You have dashboards, and nobody opens them. Reporting has quietly become theatre.",
      "You are sitting on months of data and still cannot say what the next right move is.",
      "Every real question needs an analyst, a few days, and a meeting to explain the chart.",
    ],
    whyOldFails:
      "More dashboards do not create decisions, they create more things to ignore. Standard BI answers the questions you already knew to ask, and stays silent on the ones you did not think of.",
    system:
      "A system that reads your data on a schedule and returns judgment, not just charts: what changed, what it likely means, and the specific decisions to consider. Written for the person who has to act, not the person who built the pipeline.",
    flow: [
      { label: "Inputs", text: "Your sales, ops, and product data" },
      { label: "Logic", text: "Detect change, explain, recommend" },
      { label: "Outputs", text: "A weekly brief and plain-language answers on demand", out: true },
    ],
    stack: ["Python", "Your warehouse", "Model API", "Scheduled delivery"],
    now: [
      "A short brief lands on a schedule that names the few decisions worth your attention this week.",
      "You ask a question in plain language and get an answer in a sentence, not a sprint.",
      "The system watches for what changed and tells you before it becomes a problem.",
    ],
    engage: [
      { k: "Timeline", v: "Roughly 4 to 7 weeks." },
      { k: "Price", v: "Fixed, quoted after the audit." },
      { k: "Your time", v: "Access to the data, and the questions you actually care about." },
      { k: "Handover", v: "An operator trained to run and extend it. You own the code." },
    ],
  },
];

export const ledger = [
  { who: "Hotel", before: "The front desk answers the same twenty questions all day, in one language, and books nothing after midnight.", after: "A guest assistant that replies in any language, quotes real availability, and takes the booking while the desk sleeps." },
  { who: "HR", before: "Every new hire waits days for answers that already live in a policy document nobody reads.", after: "A private assistant trained on your policies that onboards people in a day and never tires of the same question." },
  { who: "Clinic", before: "Intake, insurance, and follow-ups quietly eat the front office alive.", after: "A system that drafts the paperwork, flags what needs a human, and hands staff a clean queue." },
  { who: "Law firm", before: "Associates spend nights turning documents into summaries before anyone can act on them.", after: "A review system that reads the file first and tells them exactly where to look." },
  { who: "E-commerce", before: "Two years of orders and returns, and no clear idea what they are telling you.", after: "A weekly brief that names the three moves worth making, in plain language." },
  { who: "Agency", before: "Proposals, recaps, and reports are copy-paste marathons that burn your best people.", after: "Drafts that arrive in your voice, ready to edit, not ready to start from a blank page." },
];
