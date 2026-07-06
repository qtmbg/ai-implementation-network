// Blog engine. Posts are structured TypeScript, no markdown pipeline.
// To publish: copy an object, change slug/title/date/dek/blocks, git push.
// The newsletter capture renders automatically under every post.

export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "callout"; text: string };

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  dek: string;
  minutes: number;
  blocks: Block[];
};

export const posts: Post[] = [
  {
    slug: "why-your-ai-pilot-died-in-week-three",
    title: "Why your AI pilot died in week three",
    date: "2026-06-15",
    dek: "It was never a technology problem. It was an ownership problem, decided before the first line of code.",
    minutes: 5,
    blocks: [
      { t: "p", text: "Most AI pilots inside companies follow the same arc. Week one: excitement, a demo, someone says this changes everything. Week two: the demo meets real data and real people, and the edges show. Week three: the champion gets pulled into quarter-end, nobody owns the follow-through, and the pilot quietly stops being mentioned in meetings." },
      { t: "p", text: "The autopsy almost never blames the model. The model did what models do. What died was ownership." },
      { t: "h2", text: "The three ways ownership fails" },
      { t: "ul", items: [
        "Nobody was named. The pilot belonged to a team, which means it belonged to no one. Systems without a named operator decay in weeks.",
        "The operator was not in the room when it was designed. So the tool matched the vendor's imagination, not the actual workflow, and people reverted to the old way the first time it got awkward.",
        "The builder left before the handover was real. A handover is not a screen recording. It is a person who can run, explain, and change the system without calling anyone.",
      ]},
      { t: "h2", text: "The fix is boring and structural" },
      { t: "p", text: "Before any build starts, name the operator. One person, by name, whose job now includes this system. Put them in the design sessions. Train them on the real thing, not a sandbox. And do not let the builder leave until the operator has changed something in the system themselves, alone, successfully." },
      { t: "callout", text: "A pilot with a named, trained operator and a tight scope almost cannot fail the way most pilots fail. It can still be the wrong bet, but it will fail honestly and fast, which is the second-best outcome." },
      { t: "p", text: "This is why we structure every engagement around a handover and an exit. Not because leaving is noble, but because a system nobody inside the company owns is a system that is already dead. The exit date forces the ownership question on day one, when it is cheap, instead of in week three, when it is fatal." },
    ],
  },
  {
    slug: "the-audit-before-the-automation",
    title: "The audit before the automation",
    date: "2026-06-22",
    dek: "The most expensive sentence in AI adoption is 'let's just automate it.' Map first. Most of what you think needs AI needs a decision instead.",
    minutes: 6,
    blocks: [
      { t: "p", text: "When a company decides to 'do AI,' the first instinct is to pick a tool. The right first move is to pick nothing, and instead spend one honest week finding out where the hours actually go." },
      { t: "p", text: "Every audit we run finds the same three categories, in roughly the same proportions." },
      { t: "h2", text: "1. Work that should not exist" },
      { t: "p", text: "A surprising share of the painful work is not a candidate for automation. It is a candidate for deletion. Reports nobody reads. Approvals that approve every time. Data entered because a form has a field, not because anyone uses the value. Automating this is paving a road to nowhere. The audit's first job is to kill it, which costs nothing and pays immediately." },
      { t: "h2", text: "2. Work that needs a rule, not a model" },
      { t: "p", text: "The second share needs plain automation: a Zapier flow, a script, a template. No intelligence required. Using a language model here adds cost, latency, and a new failure mode to a problem a rule solves perfectly. Boring wins." },
      { t: "h2", text: "3. Work that actually needs judgment at scale" },
      { t: "p", text: "What remains is the real AI surface: work that requires reading, understanding, drafting, or deciding, at a volume humans cannot sustain. Answering in your voice from your documents. Reading a file and saying where to look. Turning raw data into a recommendation. This is where a model earns its keep, and where the build should start." },
      { t: "callout", text: "The ranked output of an audit is worth more than most builds, because it prevents the wrong builds. The cheapest system is the one you correctly never built." },
      { t: "p", text: "This is why the audit is a standalone product with a fixed price. If the map says your best move is deleting two reports and writing one automation rule, you will hear exactly that, and the engagement can end there. The roadmap is yours either way." },
    ],
  },
  {
    slug: "chatbots-are-the-wrong-first-project",
    title: "Chatbots are the wrong first project",
    date: "2026-06-29",
    dek: "The most requested AI project is also the riskiest place to start. Begin where failure is invisible and value is weekly.",
    minutes: 5,
    blocks: [
      { t: "p", text: "Nine out of ten first conversations start the same way: we want a chatbot on the website. It is the most visible, most imaginable AI project, which is exactly why it is usually the wrong one to build first." },
      { t: "h2", text: "The customer-facing bar is brutal" },
      { t: "p", text: "A customer-facing assistant performs in public, in your brand's name, with no human between it and the person paying you. Its failures are screenshots. To go live responsibly it needs grounding in your real data, guardrails against inventing answers, escalation logic, monitoring, and someone trained to maintain all of it. That is a serious build, and doing it first means learning on the highest wire available." },
      { t: "h2", text: "Start where failure is private" },
      { t: "p", text: "Internal systems fail gracefully. A draft that misses the mark gets edited by the employee it was written for. A wrong retrieval gets a raised eyebrow, not a refund request. The feedback loop is instant, honest, and free." },
      { t: "ul", items: [
        "An internal answer system on your own documents teaches you what grounding and guardrails really require.",
        "A drafting assistant in your voice teaches you what tone control costs and where it breaks.",
        "A weekly data brief teaches you what your data can and cannot actually support.",
      ]},
      { t: "p", text: "Six weeks of internal operation builds the operator muscle and produces the exact components a customer-facing product needs. Then you put AI in front of customers on purpose, with evidence, instead of on faith." },
      { t: "callout", text: "Sequence: internal first, customer-facing second. Same destination, radically less risk, and the first system pays for the second." },
    ],
  },
];
