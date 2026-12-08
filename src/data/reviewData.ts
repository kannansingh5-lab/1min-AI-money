export type FocusSlug =
  | 'side-income'
  | 'digital-workflows'
  | 'content-funnels'
  | 'skill-building';

export interface FocusOption {
  slug: FocusSlug;
  label: string;
  summary: string;
  checklist: string[];
}

export const DEFAULT_BASE_URL = 'https://www.jvzoo.com/c/2904649/449511';

export const STITCH_IMAGES = {
  dashboard: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrDMKg4seiFNZPlUif99C48vHLsAE3L6xVpUTrMEUulbIwzMSdDOZMuy6gD5z_RthNGHGcAm0asI-gmG9vRv37iL2phlRKJV5X-J-ukGkaOdYl-9pGfGwE_TuyyQUeeWkMZjNpDMLnGG7x0SiRTVVDTzNGXHjk8YPzTbt9mu7Z2_QA0z7V6tfukP886ci3wAnYqfHasZ2ehTNtMe_BHj3uAc735Dif8ajHOP54SvWd2khsb2OPzNYuTuunREBSCe',
    alt: 'Dark-mode AI Income Machine workflow and analytics dashboard preview',
    variant: 'dashboard' as const,
  },
  mobileWorkflow: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD_6Nm9UHymaeRxQTa7N2DiTAoLDnZqi-2e5SdKs0-L7goPgsOLCUTEAIAcnnsCuvFqQAE6QXlJ0D6MN6rEqhOWlmWTOg8-UqUIFoFqB04rX4v28GNf85M2xtnUGFlp3ymlA_aZWrpDTgIYgVeHSAHbG_zt1Ea-kH91iglRwhf1EDZpJ8C9p1-FSUdKH5JDOuPgO0jsnyQp44QbwQQ62LVXgk631QE7_R2yXBjc9dRYLs9k-lcbn4ioCk_rSeM',
    alt: 'Smartphone displaying a 24/7 AI automation workflow interface in dark mode',
    variant: 'mobile' as const,
  },
  checklistBlueprint: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBgG_eIwwCQJj0rLYlHeX9b5d_-G9kH4Q2m1hI7RMpYXOB339u-rH57l9TC7kfngB6iUMP-zaAb0mmDemZm747w2qi0M98ANJHofZfQCr8bf6EjrKLD4aICUTvzjBJximeuB6tTUWpHmSj4OA6r9RyEc9qluXnSBxelG6C4j6andRsAMKf1kY51CGYql0h3A-lG0Abs5bIbcCPuSgtq5gKhJsv53tp-ppqOJmIfIQ6I94sPUkmn5-fchbDIZ80',
    alt: '3D dark-mode illustration of the AI Income Starter Checklist and funnel blueprint',
    variant: 'blueprint' as const,
  },
};

export const FOCUS_OPTIONS: FocusOption[] = [
  {
    slug: 'side-income',
    label: 'Side Income',
    summary:
      'Designed for part-time builders aiming to pair a lean AI workflow with a single affiliate or digital offer in 4–6 hours per week.',
    checklist: [
      'Pick one clear side-income problem and a single partner offer (avoid promoting 5+ tools at once).',
      'Create a 3-prompt AI workflow to draft helpful comparison posts or short-form scripts in 30 minutes.',
      'Publish one value-first review or tutorial page with a clean lead-magnet opt-in.',
      'Review click-throughs and opt-ins every Sunday and refine your top-performing headline.',
    ],
  },
  {
    slug: 'digital-workflows',
    label: 'Digital Workflows',
    summary:
      'Focused on turning repetitive research, formatting, and content prep into documented, repeatable AI SOPs.',
    checklist: [
      'Audit your weekly tasks and pick the 2 most time-consuming manual steps to streamline with AI.',
      'Standardize input/output prompt templates so your results stay consistent every run.',
      'Connect your workflow output directly to a publishable asset (brief, checklist, or email draft).',
      'Time-track your workflow weekly to confirm hours saved and output quality.',
    ],
  },
  {
    slug: 'content-funnels',
    label: 'Content & Funnels',
    summary:
      'Built for creators who want search-friendly articles, lead magnets, and email follow-ups working together.',
    checklist: [
      'Map one search-intent topic to a matching free checklist or template lead magnet.',
      'Draft a structured, helpful review or guide using clear headings and comparison tables.',
      'Add a friction-free opt-in box and a 3-part welcome sequence pointing back to your core resource.',
      'Monitor organic impressions, opt-in conversion rate, and outbound CTA clicks weekly.',
    ],
  },
  {
    slug: 'skill-building',
    label: 'Skill Building',
    summary:
      'Ideal for learners building practical prompt engineering, landing-page copy, and digital marketing fundamentals.',
    checklist: [
      'Choose one core skill track (prompting, SEO writing, or conversion copy) for the next 14 days.',
      'Complete one small real-world project (such as a live review page or checklist) instead of passive tutorials.',
      'Compare your AI-assisted drafts against top-ranking human examples and edit for clarity.',
      'Document your best prompts and lessons learned in a personal playbook.',
    ],
  },
];

export const FOCUS_MAP: Record<FocusSlug, FocusOption> = FOCUS_OPTIONS.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<FocusSlug, FocusOption>,
);

export const SUMMARY_TABLE_ROWS = [
  {
    criteria: 'Setup Time',
    summary:
      '2 minutes to complete the initial quiz; designed for day-one onboarding and quick workflow activation.',
  },
  {
    criteria: 'Skill & Device',
    summary:
      'Made for everyone—no prior tech knowledge, coding, or desktop computer required (accessible from phone or browser).',
  },
  {
    criteria: 'Traffic & Automation',
    summary:
      'Positioned to run 24/7 automated sequences, though long-term results still depend on consistent traffic and offer execution.',
  },
  {
    criteria: 'Cost to Start Quiz',
    summary:
      'Free ($0) to take the 2-Minute Builder quiz; optional paid upgrades include a money-back guarantee at checkout.',
  },
  {
    criteria: 'Retail Platform',
    summary:
      'JVZoo (handles checkout, money-back guarantee terms, affiliate tracking, and buyer receipts).',
  },
  {
    criteria: 'Best Use Case',
    summary:
      'Busy beginners, mobile-first users, and solo creators who want a guided, 24/7 AI execution plan without tech complexity.',
  },
];

export const QUIZ_STEPS = [
  {
    step: 'Step 1',
    title: 'Goal & Time Commitment Intake',
    description:
      'You start by selecting your primary objective—such as building a side income stream, automating digital workflows, launching content funnels, or developing marketable AI skills—alongside how many hours per week you can realistically commit.',
  },
  {
    step: 'Step 2',
    title: 'Experience & Resource Segmentation',
    description:
      'The quiz filters out complex technical stacks if you are starting from scratch. Instead of recommending custom code or heavy integrations, it narrows the path to accessible prompt workflows and simple page builders.',
  },
  {
    step: 'Step 3',
    title: 'Tailored Workflow Presentation',
    description:
      'Immediately after submitting your answers, the builder displays a custom-framed summary outlining how your selected track works—connecting content creation, lead capture, and monetization into one repeatable loop.',
  },
  {
    step: 'Step 4',
    title: 'Optional JVZoo Training & Tool Upgrades',
    description:
      'Like standard JVZoo funnels, the free quiz is the front door to optional paid templates, training modules, or software bundles. You can review the presentation first and decide whether any paid upgrade fits your budget.',
  },
];

export const PROS_LIST = [
  {
    lead: 'Made for everyone (no computer or tech skills):',
    body: 'Accessible from a phone or browser in plain language—no coding or complex setup required.',
  },
  {
    lead: '24/7 workflow & day-one onboarding:',
    body: 'Designed to help you get a working AI sequence live quickly without needing hours of daily manual work.',
  },
  {
    lead: 'Zero-cost entry:',
    body: 'Taking the 2-minute quiz and seeing your segmented workflow costs nothing upfront.',
  },
  {
    lead: 'Money-back guarantee on JVZoo:',
    body: 'Optional paid upgrades are processed through JVZoo with a money-back guarantee and transparent checkout terms.',
  },
];

export const CONS_LIST = [
  {
    lead: 'No guaranteed earnings:',
    body: 'Income depends entirely on your traffic, offer selection, and consistent execution.',
  },
  {
    lead: 'Optional upsells exist:',
    body: 'Expect to see paid offers after the free quiz; evaluate each one based on real utility.',
  },
  {
    lead: 'Traffic is still your job:',
    body: 'Even the cleanest AI-built funnel needs steady visitors from search, social, or email.',
  },
  {
    lead: 'Requires weekly iteration:',
    body: 'Your first headline or checklist may need tweaking based on real user clicks.',
  },
];

export const PREVIEW_CHECKLIST_STEPS = [
  {
    num: 1,
    lead: 'Define Your Focus & Offer Angle:',
    body: 'Pick one problem, one audience, and one clear monetization link.',
  },
  {
    num: 2,
    lead: 'Set Up Your Core AI Workflow:',
    body: 'Build a repeatable prompt template for outlines, summaries, or drafts.',
  },
  {
    num: 3,
    lead: 'Launch a Simple Traffic & Capture Loop:',
    body: 'Pair a helpful page or post with an opt-in checklist.',
  },
  {
    num: 4,
    lead: 'Measure Weekly Output & Iterate:',
    body: 'Track clicks, opt-ins, and conversions every 7 days.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is the 2-Minute AI Income Builder quiz actually free to start?',
    answer:
      'Yes. Completing the initial 2-minute builder quiz and receiving your tailored workflow summary costs nothing. Like most digital marketing funnels on JVZoo, optional paid upgrades, templates, or training programs may be offered after you finish the quiz, and purchasing them is completely optional.',
  },
  {
    question: 'Does the 2-Minute AI Income Builder guarantee passive income or fast earnings?',
    answer:
      'No. Neither the 2-Minute Builder nor any AI tool can guarantee income. The funnel helps you pick a structured direction—such as side income workflows, content funnels, or skill building—but real results depend on consistent execution, audience-building, traffic, and offer quality.',
  },
  {
    question: 'What happens right after I complete the 2-minute quiz?',
    answer:
      'Based on your answers—available weekly hours, primary goal, and experience level—the builder segments your profile into a recommended AI workflow path and directs you to a tailored presentation explaining the suggested tools, steps, and optional next-step resources hosted via JVZoo.',
  },
  {
    question: 'Do I need coding, a computer, or prior AI experience to use this workflow?',
    answer:
      'No coding, computer, or prior tech knowledge is required. The funnel is built for everyone and works on mobile or desktop, guiding you through a 24/7 automated workflow setup you can preview on day one.',
  },
  {
    question: 'How is the SmartBuzz Free AI Income Starter Checklist different from the quiz?',
    answer:
      "The 2-Minute Builder quiz gives you the vendor's recommended funnel path, while the SmartBuzz Starter Checklist gives you a practical, platform-agnostic 4-step action plan you can copy and execute immediately—covering offer focus, workflow setup, traffic loops, and weekly tracking.",
  },
  {
    question: 'How does JVZoo handle payments and the money-back guarantee if I choose an optional upgrade?',
    answer:
      'JVZoo serves as the retail platform and payment processor for optional paid products inside the funnel. Optional upgrades are backed by a money-back guarantee, with specific pricing, billing terms, and refund windows displayed on the JVZoo checkout page before you confirm any purchase.',
  },
];

export function buildAffiliateUrl(baseUrl: string, focusSlug: FocusSlug): string {
  const cleanBase = (baseUrl || DEFAULT_BASE_URL).trim();
  const validBase = /^https?:\/\//i.test(cleanBase) ? cleanBase : DEFAULT_BASE_URL;
  const separator = validBase.includes('?') ? '&' : '?';
  return `${validBase}${separator}focus=${encodeURIComponent(focusSlug)}`;
}
