export const siteConfig = {
  name: 'Sherif Olabode',
  role: 'Senior AI Evaluator & Trainer',
  title: 'Sherif Olabode | Senior AI Evaluator & Trainer',
  description:
    'I decide whether AI systems are good enough to ship. Seven years evaluating large language models, a PhD in data science, and open source evaluation tooling that makes those judgements reproducible.',
  url: 'https://0xninofi.vercel.app',
  scholarProfile: 'https://scholar.google.com/citations?user=9wQ8BHMAAAAJ&hl=en',
  author: 'Sherif Olabode',
  location: 'Lagos, Nigeria · working remotely',
  email: 'sherifolabode@gmail.com',
  keywords: [
    'LLM evaluation',
    'RLHF',
    'AI evaluation',
    'annotation QA',
    'red teaming',
    'calibration',
    'software engineer',
    'Python',
    'Java',
    'Spring Boot',
    'Next.js',
  ],
}

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Beliefs', href: '#beliefs' },
  { label: 'Notes', href: '#notes' },
  { label: 'Experience', href: '#experience' },
  { label: 'Tools', href: '#expertise' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Sharif899', icon: 'github' },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/sherif-olabode-128306415',
    icon: 'linkedin',
  },
  { label: 'X', href: 'https://x.com/0xNinofi', icon: 'twitter' },
  { label: 'TryHackMe', href: 'https://tryhackme.com/p/sherifolabode', icon: 'external' },
  { label: 'Email', href: 'mailto:sherifolabode@gmail.com', icon: 'mail' },
]

export interface CaseStudy {
  id: string
  index: string
  title: string
  oneLiner: string
  problem: string
  approach: string
  outcome: string
  evidence: string[]
  stack: string[]
  repo: string
  live?: string
  year: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'evalforge',
    index: '01',
    title: 'EvalForge',
    oneLiner: 'Live LLM evaluation service with private runs, blind review and a release gate a team can defend.',
    problem:
      'A benchmark score does not tell a team whether to ship. What decides a release is the failure, the evidence for it, and a gate that holds when safety fails. Most evaluation work stops at a toolkit and a demo run, so a reviewer cannot tell whether the numbers came from a real model or a script.',
    approach:
      'A hosted service with accounts, organisations, private runs, background workers, a public leaderboard, blind human review, branded reports and authenticated mail. The live catalogue holds 300 tasks across 9 suites in English, Yoruba and Nigerian Pidgin. A stronger 500 task catalogue is merged in the repository with 309 tests passing and CI green, and it stays labelled merged, not live, until the deployment proves it.',
    outcome:
      'Live health checked 2 Jan 2027: database, worker, judge and mail all running, suites endpoint reporting 300 live tasks. Mobile and desktop private runs finished 15 of 15, viewer access is read only, duplicate email guard is deployed, and billing stays disabled until payout is proved. Wider Yoruba and Pidgin fluent validation is still outstanding and stated plainly.',
    evidence: ['300 live tasks · 9 suites', '500 merged · 309 tests · CI green', 'Live health, worker, judge and mail running'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'Render'],
    repo: 'https://github.com/Sharif899/evalforgeservice',
    live: 'https://evalforgeservice.onrender.com',
    year: '2027',
  },
  {
    id: 'warningproof',
    index: '02',
    title: 'WarningProof',
    oneLiner: 'Checks that a translated safety warning still warns, across text, poster photo and voice note.',
    problem:
      'A translated warning can keep the words and lose the meaning. A changed number, a reversed do not, a removed warning or a new audience can turn a safe message dangerous, and the person sharing it on a phone has no fast way to check.',
    approach:
      'Gemini reads the source and the translation as separate structured calls, extracts required facts with exact quotes, then code verifies every quote, compares numbers and units, and decides the verdict in code. Prompt injection inside supplied material is treated as data. Yoruba, Hausa and Nigerian Pidgin are supported, transcripts are shown, and a review card exports for a human speaker.',
    outcome:
      'Live text, voice note and poster photo checks passed on the deployed site, including a reversed warning returning Hold and benign poster labels staying noncritical after a real bug fix. 16 tests passing, CI green, phone width keyboard journey passed with visible focus, touch targets and export confirmation. Benchmark labels received AI review only, not fluent human validation, and that limit is published.',
    evidence: ['Live text, audio and photo checks passed', '16 tests passing · CI green', 'Phone width journey passed'],
    stack: ['Next.js', 'TypeScript', 'Gemini API', 'Zod', 'Vercel'],
    repo: 'https://github.com/Sharif899/warningproof',
    live: 'https://warningproof.vercel.app',
    year: '2027',
  },
  {
    id: 'traceproof',
    index: '03',
    title: 'TraceProof',
    oneLiner: 'Finds the earliest provable failure in a recorded AI agent run, with exact evidence.',
    problem:
      'Agent demos fail quietly. A tool errors, the agent carries on, and the final answer sounds confident. Teams need the first step that provably broke, not a vague score and not an invented accusation.',
    approach:
      'A loader for JSON, JSONL, OpenAI messages, OpenTelemetry spans and TrajectDB rows, then deterministic failure checks for ignored tool errors, wrong targets, loops, state mismatch, hallucinated facts, unsafe actions and silent success claims. Clean means no failure proved. Uncertain means evidence is thin. Future AGI evaluation payloads are produced for independent scoring.',
    outcome:
      '103 tests passing, CI and Pages live, and the judge page runs without sign in. On 1,183 passing tau runs false alarms are 20. Planted error exact location is 806 of 867 and planted wrong identifier is 866 of 867. Who and When and TRAIL results are weak and published honestly, because a detector that hides its misses is not proof.',
    evidence: ['103 tests passing · Pages live', 'Tau false alarms 20 of 1,183', 'Weak heldout results published'],
    stack: ['Python', 'TrajectDB', 'Future AGI', 'GitHub Pages'],
    repo: 'https://github.com/Sharif899/traceproof',
    live: 'https://sharif899.github.io/traceproof/',
    year: '2027',
  },
  {
    id: 'mlevaluationtoolkit',
    index: '04',
    title: 'mlevaluationtoolkit',
    oneLiner: 'Senior ML evaluation toolkit for calibration, error slices and classifier trust.',
    problem:
      'Accuracy alone hides the failure. A classifier can score well overall while one slice collapses, confidence stays loud and wrong, and nobody can say where trust is earned.',
    approach:
      'Precision, recall and F1 with confusion analysis, error slices, calibration curves, expected calibration error, Brier score and temperature scaling, cross checked against scikit learn, hand computed values and brute force references. Live documentation publishes the method and the limits.',
    outcome:
      '6,091 lines and 373 tests passing, CI and Pages live. Accuracy 0.840 on the worked example, with expected calibration error improving from 0.091 to 0.046 after temperature scaling, and the fitting caveat stated where the number appears.',
    evidence: ['6,091 lines · 373 tests passing', 'CI and Pages live', 'ECE 0.091 to 0.046 after scaling'],
    stack: ['Python', 'scikit learn', 'pytest', 'GitHub Pages'],
    repo: 'https://github.com/Sharif899/mlevaluationtoolkit',
    live: 'https://sharif899.github.io/mlevaluationtoolkit/',
    year: '2026',
  },
  {
    id: 'shieldproof',
    index: '05',
    title: 'ShieldProof',
    oneLiner: 'Security proof with attack shaped tests behind every control claim.',
    problem:
      'Security copy is easy to write and hard to prove. Secrets, weak passwords, risky dependencies and tampered audit trails need checks that survive hostile input, not a checklist.',
    approach:
      'Ingestion, rules and indicators for secrets, passwords, dependencies and media integrity, plus an audit chain and report escaping tested with attack shaped input. Every claim maps to a test a reviewer can run.',
    outcome:
      '5,901 production lines and 77 tests passing, covering ingestion, rules, indicators, secrets, passwords, dependencies, media integrity, audit chain, report escaping and the command line surface.',
    evidence: ['5,901 production lines', '77 tests passing', 'Attack shaped input tested'],
    stack: ['Python', 'Security testing', 'pytest', 'CLI'],
    repo: 'https://github.com/Sharif899/ShieldProof',
    year: '2026',
  },
  {
    id: 'stockvault',
    index: '06',
    title: 'StockVault',
    oneLiner: 'Inventory, orders, payments and audit proof where every unit is accounted for.',
    problem:
      'Shops lose money in the gap between stock on the shelf and stock in the book. Edits without a trail make shrinkage invisible until it is too late.',
    approach:
      'An immutable stock movement ledger and a tamper evident audit chain across inventory, orders and payments, built for shops, pharmacies, clinics, food stores, warehouses and distributors. Release discipline, security documentation and contributor guidance are part of the product, not an afterthought.',
    outcome:
      '22,438 production lines, 307 tests passing, release v2.0.0 published and CI green. The proof is measured size plus a test suite a reviewer can run, with honest limits in the README.',
    evidence: ['22,438 production lines', '307 tests passing · CI green', 'Release v2.0.0'],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/Sharif899/stockvault',
    year: '2026',
  },
  {
    id: 'ledgerops',
    index: '07',
    title: 'LedgerOps',
    oneLiner: 'Private flagship operations platform built to sell, with measured size and honest limits.',
    problem:
      'Operations software that touches money and stock cannot be a demo. It needs audit trails, recovery paths and security that survives hostile input, and a buyer needs proof without the source being public.',
    approach:
      'A private repository by design, so there is no public code link here. The proof is the measured size, the deep test suite and CI, with limits stated in the private README: operating history is new, live Postgres is not verified, backups are unencrypted and no external penetration test has run yet.',
    outcome:
      '57,883 production lines and 599 tests passing with CI green. Private build, included here because the scale is real, and labelled private so nobody mistakes it for open source.',
    evidence: ['57,883 production lines', '599 tests passing · CI green', 'Private build · no public code link'],
    stack: ['Private repository', 'Security testing', 'CI'],
    repo: '',
    year: '2026',
  },
  {
    id: 'worldwidegigs',
    index: '08',
    title: 'WorldwideGigs',
    oneLiner: 'Live AI jobs board with honest Nigeria eligibility labels and clean apply routes.',
    problem:
      'Remote job boards waste applicants time. Roles say remote, then hide a country restriction at the final form, and closed roles stay listed for weeks.',
    approach:
      'Daily checked listings from official boards, eligibility labelled as Nigeria eligible, worldwide or not confirmed, direct apply routes where possible, closed roles removed, and a validator plus test suite guarding the data. The board is responsive and built for phone first job hunting.',
    outcome:
      '339 live listings checked 1 Jan 2027: 128 Nigeria eligible, 65 worldwide and 146 not confirmed, with 28 tests passing and the live data file verified. Not confirmed stays labelled not confirmed, never dressed up as eligible.',
    evidence: ['339 live listings · 1 Jan 2027', '128 Nigeria eligible · 65 worldwide', '28 tests passing · validator OK'],
    stack: ['JavaScript', 'Data validation', 'Vercel'],
    repo: 'https://github.com/Sharif899/worldwidegigs',
    live: 'https://worldwidegigs.vercel.app',
    year: '2027',
  },
  {
    id: 'heightventures',
    index: '09',
    title: 'Height Ventures',
    oneLiner: 'Full stack frozen food ordering with owner admin and itemised WhatsApp checkout.',
    problem:
      'A small food business needs orders, not a brochure. The owner must upload products, set prices and manage stock from a phone, while customers need a cart total that arrives already written into the order message.',
    approach:
      'Next.js storefront with cart, category browsing, itemised WhatsApp checkout, database backed products and orders, image upload, row level security on every table, security headers and an owner admin reached by direct link only. New products appear on the frontpage newest first with no new deployment. Owner copy stays plain, with no backend names and no delete buttons that could wipe stock.',
    outcome:
      'Live ordering site with six products, owner admin login tested, product images fixed and verified live, and a security audit with no unresolved Critical or High issue in the checks performed. Responsive phone shopping is the main route, because that is where customers order.',
    evidence: ['Live shop · owner admin tested', 'WhatsApp checkout with itemised total', 'Security audit complete'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    repo: 'https://github.com/Sharif899/HeightVentures',
    live: 'https://heightventures.vercel.app/',
    year: '2026',
  },
  {
    id: 'osogborent',
    index: '10',
    title: 'OsogboRent',
    oneLiner: 'Live homes and shops platform for Osogbo, built for real local demand.',
    problem:
      'House hunting in Osogbo runs on scattered posts and phone calls. Renters need search by area, type and price, and agents need a route that keeps listings current.',
    approach:
      'A live property platform with search, a request board and agent tools, hardened and checked daily, with the homepage cover and agent photos protected from casual change. The experience is responsive, because most renters arrive on a phone.',
    outcome:
      'Live at osogborent.com with 15 properties checked 1 Jan 2027 and daily security checks passing. Traffic reporting waits on a platform reauthorisation and is not claimed until it is proved.',
    evidence: ['Live at osogborent.com', '15 properties checked 1 Jan 2027', 'Daily security check passing'],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    repo: 'https://github.com/Sharif899/houseplug',
    live: 'https://osogborent.com',
    year: '2026',
  },
]

export interface FlagshipBuild {
  title: string
  description: string
  proof: string
  repo: string
  links: { label: string; href: string }[]
}

export const flagshipBuilds: FlagshipBuild[] = [
  {
    title: 'EvalForge',
    description:
      'Hosted LLM evaluation service with private runs, blind human review, release gates and branded reports. English, Yoruba and Nigerian Pidgin tasks sit inside one honest catalogue, with wider fluent validation still outstanding and stated plainly.',
    proof: '300 live tasks · 9 suites · 500 merged · 309 tests · billing disabled',
    repo: 'https://github.com/Sharif899/evalforgeservice',
    links: [{ label: 'Live site', href: 'https://evalforgeservice.onrender.com' }],
  },
  {
    title: 'Height Ventures',
    description:
      'Full stack frozen food ordering for Osogbo. Next.js storefront, cart and WhatsApp checkout with itemised calculation, Supabase database, owner admin for products, categories, inventory and orders, image upload, row level security on every table, security headers and a security audit with no Critical or High issue unresolved in the checks performed. New active products appear on the frontpage newest first with no new deployment.',
    proof: 'Live 29 Dec 2026 · Supabase admin · 35 tests at backend phase · security audit complete',
    repo: 'https://github.com/Sharif899/HeightVentures',
    links: [{ label: 'Live site', href: 'https://heightventures.vercel.app/' }],
  },
  {
    title: 'LedgerOps',
    description:
      'Private flagship built to sell. LedgerOps is a private repository, so there is no public code link here by design. The proof is the measured size, the test suite and CI, with honest limits stated in the private README.',
    proof: 'Private repository · 57,883 production lines · 599 tests passing · CI green · no public code link',
    repo: '',
    links: [],
  },
  {
    title: 'StockVault',
    description:
      'Inventory, orders, payments and audit proof for shops, pharmacies, clinics, food stores, warehouses and distributors. Every unit accounted for, with an immutable stock movement ledger and a tamper evident audit chain.',
    proof: '22,438 production lines · 307 tests passing · release v2.0.0 · CI green',
    repo: 'https://github.com/Sharif899/stockvault',
    links: [{ label: 'Release', href: 'https://github.com/Sharif899/stockvault/releases/tag/v2.0.0' }],
  },
  {
    title: 'WorldwideGigs',
    description:
      'Live AI jobs board with verified listings, clear Nigeria eligibility labels and clean apply routes. Listings are checked daily and closed roles are removed.',
    proof: '339 live listings checked 1 Jan 2027 · 128 Nigeria eligible · 65 worldwide · 146 not confirmed · 28 tests passing',
    repo: 'https://github.com/Sharif899/worldwidegigs',
    links: [{ label: 'Live site', href: 'https://worldwidegigs.vercel.app' }],
  },
  {
    title: 'PsyLens',
    description:
      'VisionPsy prototype for trader photos. A receipt, price board or meter photo becomes checked structured values with image guards, strict schema, scoring and audit export. Local VisionPsy2 inference is planned for the January build week and has not run yet, so no accuracy claim is made.',
    proof: 'Prototype · 45 tests passing · model inference not run yet · VisionPsy registered',
    repo: 'https://github.com/Sharif899/PsyLens',
    links: [],
  },
  {
    title: 'Bytex strategy',
    description:
      'Submitted Bytex trading strategy built on real OKX BTC bars with validation and a reproducible backtest. The result is a small sample, stated plainly, not a promise of future returns.',
    proof: 'Submitted · backtest plus 3.17 percent · 22 closed trades · 50 percent win rate · 1.18 percent drawdown',
    repo: 'https://github.com/Sharif899/bytex',
    links: [{ label: 'Submission', href: 'https://dorahacks.io/build/56376' }],
  },
  {
    title: 'Tripo Nostalgic Christmas',
    description:
      'Original festive 3D diorama submitted to the Tripo Nostalgic Christmas challenge, a toy train under a decorated tree with presents and a glowing retro console.',
    proof: 'Submitted and verified in My Entries · ranking by likes and collects',
    repo: 'https://studio.tripo3d.ai/event/nostalgic-christmas-challenge-1201',
    links: [{ label: 'Challenge', href: 'https://studio.tripo3d.ai/event/nostalgic-christmas-challenge-1201' }],
  },
  {
    title: 'DeveloperWeek 2027',
    description:
      'Registered solo for the DeveloperWeek 2027 online hackathon. Sponsor briefs arrive in January and the build follows the brief, not a guess.',
    proof: 'Registered · online 25 Jan to 11 Feb 2027 · build not started yet',
    repo: 'https://github.com/Sharif899',
    links: [],
  },
  {
    title: 'VisionPsy',
    description:
      'Registered solo for VisionPsy with PsyLens as the early prototype. The January submission must be a meaningful improvement with a real model run, tricky cases and a demo video.',
    proof: 'Registered · submit 11 to 17 Jan 2027 · prototype ready, model run owed',
    repo: 'https://github.com/Sharif899/PsyLens',
    links: [],
  },
  {
    title: 'ClaimProof',
    description:
      'Claim grounding workbench for editors and fact checkers. It tests whether each claim is supported by the source provided, flags invented numbers and missing names, and exports a fingerprinted editor report. Nothing pasted leaves the browser.',
    proof: 'Live site · 13 tests passing · CI green',
    repo: 'https://github.com/Sharif899/claimproof',
    links: [{ label: 'Live site', href: 'https://sharif899.github.io/claimproof/' }],
  },
  {
    title: 'TempTrail',
    description:
      'Cold chain evidence workbench for vaccines, medicine and food. It reads temperature logger files, measures time out of range and stability budget, and treats long gaps as unknown, never safe.',
    proof: 'Live site · 20 tests passing · CI green',
    repo: 'https://github.com/Sharif899/temptrail',
    links: [{ label: 'Live site', href: 'https://sharif899.github.io/temptrail/' }],
  },
  {
    title: 'evalforgeservice',
    description:
      'Hosted LLM evaluation service. Submit a model with your own key, run scored evaluations in the background, and publish to a public leaderboard with blind human review.',
    proof: 'Live on Render · 300 live tasks · 9 suites · 309 tests in repository · judge enabled · billing disabled',
    repo: 'https://github.com/Sharif899/evalforgeservice',
    links: [{ label: 'Live site', href: 'https://evalforgeservice.onrender.com' }],
  },
  {
    title: 'shipgate',
    description:
      'Release readiness gate for Jira. It scores an issue from its evidence, caps the score when a blocker is present, and explains the verdict inside Jira, Confluence and Rovo.',
    proof: 'Codegeist 2026 submitted · 41 tests passing · panel proof 94 Ready · dashboard 74 Caution',
    repo: 'https://github.com/Sharif899/shipgate',
    links: [
      { label: 'Submission', href: 'https://devpost.com/software/shipgate-2t9dpi' },
      { label: 'Video', href: 'https://youtu.be/NJDvOeCxF_8' },
    ],
  },
  {
    title: 'voicehelpdesk',
    description:
      'Voice help desk in English, Yoruba and Nigerian Pidgin, with cited grounded answers, scam warnings and call scoring.',
    proof: 'Twilio Voice AI Hackathon submitted · 31 tests passing · merged contributor Hassantech hub · live on Render',
    repo: 'https://github.com/Sharif899/voicehelpdesk',
    links: [
      { label: 'Live site', href: 'https://voicehelpdesk.onrender.com' },
      { label: 'Submission', href: 'https://devpost.com/software/voicehelpdesk' },
    ],
  },
  {
    title: 'evalscore',
    description:
      'Paid LLM scoring API on Solana. An unpaid call returns 402, payment unlocks the evaluation, and prepaid credits are held by an Anchor program on devnet.',
    proof: 'Encode Solana Bootcamp Week 6 complete · 6 of 6 lectures · 100 percent',
    repo: 'https://github.com/Sharif899/evalscore',
    links: [],
  },
  {
    title: 'safetrade',
    description:
      'Peer to peer Pi marketplace with escrow. Buyer payment is verified server side, release is created by the server, and disputes hold funds until resolved.',
    proof: '48 tests passing · live site · Production Mainnet listing submitted and in review',
    repo: 'https://github.com/Sharif899/safetrade',
    links: [{ label: 'Live site', href: 'https://safetrade-eight.vercel.app/' }],
  },
  {
    title: 'pioneerdesk',
    description:
      'Pi native help desk with grounded cited answers on KYC, migration, wallet and lockups in English, Yoruba and Nigerian Pidgin, plus scam message spotting.',
    proof: '67 tests passing · Pi Next submitted · live site · Mainnet review',
    repo: 'https://github.com/Sharif899/pioneerdesk',
    links: [{ label: 'Live site', href: 'https://pioneerdesk-phi.vercel.app/' }],
  },
  {
    title: 'The Last Light in Balogun',
    description:
      'Original AI animation film submitted to Flick AI Film Festival. Live film page and YouTube version published, status notice expected 5 Jan 2027. Payout route is not proved yet and is not claimed.',
    proof: 'Flick submitted 27 Dec 2026 · 40.1 seconds · AI Animation',
    repo: 'https://flick.art/film/the-last-light-in-balogun-476fad',
    links: [{ label: 'YouTube', href: 'https://youtu.be/6nRJqDRo4vU' }],
  },
  {
    title: 'Starforge on Meshy',
    description:
      'Starforge entry approved on Meshy. The approved version is left untouched, because editing returns it to review. Voting runs 24 Jan to 13 Feb 2027 and winners are expected 5 Mar 2027.',
    proof: 'Meshy approved 28 Dec 2026 · voting 24 Jan to 13 Feb 2027',
    repo: 'https://github.com/Sharif899/starforge',
    links: [{ label: 'Gameplay', href: 'https://youtu.be/DKfLcRbm9rQ' }],
  },
  {
    title: 'Runway AI Festival',
    description:
      'Entered for the Runway AI Festival 2027 film track with an original film in preparation. The film is 3 to 10 minutes of AI generated video, judged on composition, narrative, originality and AI techniques. Nothing is submitted yet.',
    proof: 'Approved to enter 29 Dec 2026 · deadline 5 Apr 2027 · film in preparation, not submitted',
    repo: 'https://aif.runway.com/terms-film',
    links: [],
  },
]

export const githubProof = [
  { project: 'EvalForge', proof: '300 live tasks · 9 suites · 500 merged · 309 tests', href: 'https://evalforgeservice.onrender.com' },
  { project: 'WarningProof', proof: 'Live text, audio and photo checks · 16 tests · CI green', href: 'https://warningproof.vercel.app' },
  { project: 'TraceProof', proof: '103 tests · Pages live · tau false alarms 20 of 1,183', href: 'https://sharif899.github.io/traceproof/' },
  { project: 'mlevaluationtoolkit', proof: '6,091 lines · 373 tests · CI and Pages live', href: 'https://github.com/Sharif899/mlevaluationtoolkit' },
  { project: 'ShieldProof', proof: '5,901 production lines · 77 tests · repository', href: 'https://github.com/Sharif899/ShieldProof' },
  { project: 'StockVault', proof: '22,438 production lines · 307 tests · repository', href: 'https://github.com/Sharif899/stockvault' },
  { project: 'LedgerOps', proof: 'Private repository · 57,883 lines · 599 tests · no public code link', href: 'https://github.com/Sharif899' },
  { project: 'WorldwideGigs', proof: '339 listings · 128 Nigeria eligible · 28 tests', href: 'https://worldwidegigs.vercel.app' },
  { project: 'Height Ventures', proof: 'Live full stack shop · owner admin · security audit', href: 'https://heightventures.vercel.app/' },
  { project: 'OsogboRent', proof: 'Live at osogborent.com · 15 properties checked 1 Jan 2027', href: 'https://osogborent.com' },
  { project: 'PsyLens', proof: '45 tests · model inference not run yet', href: 'https://github.com/Sharif899/PsyLens' },
  { project: 'ClaimProof', proof: '13 tests', href: 'https://sharif899.github.io/claimproof/' },
  { project: 'TempTrail', proof: '20 tests', href: 'https://sharif899.github.io/temptrail/' },
  { project: 'shipgate', proof: '41 tests · Codegeist submitted', href: 'https://github.com/Sharif899/shipgate' },
]

export interface ContributorProof {
  repo: string
  repoHref: string
  people: { name: string; href: string; work: string }[]
}

export const contributorProof: ContributorProof[] = [
  {
    repo: 'evalforgeservice',
    repoHref: 'https://github.com/Sharif899/evalforgeservice',
    people: [
      { name: 'Ashish Yadav (Ashish5180), SDE Intern at ASOASIS Tech', href: 'https://github.com/Ashish5180', work: 'blind review client example merged with 38 new tests' },
      { name: 'Rajveer Shekhawat (rajvveer)', href: 'https://github.com/rajvveer', work: 'merged contribution' },
      { name: 'JELLY (chenxiaokeng666-prog)', href: 'https://github.com/chenxiaokeng666-prog', work: 'merged contribution' },
    ],
  },
  {
    repo: 'worldwidegigs',
    repoHref: 'https://github.com/Sharif899/worldwidegigs',
    people: [
      { name: 'Mahdere (Mahdere2)', href: 'https://github.com/Mahdere2', work: 'clear filters for empty search, merged after local tests passed' },
      { name: 'Rajveer Shekhawat (rajvveer)', href: 'https://github.com/rajvveer', work: 'merged contribution' },
    ],
  },
  {
    repo: 'veilgrade',
    repoHref: 'https://github.com/Sharif899/veilgrade',
    people: [
      { name: 'Divyansh Gupta (Divyanshgupta2580)', href: 'https://github.com/Divyanshgupta2580', work: 'merged contribution' },
      { name: 'MakaBaka67', href: 'https://github.com/MakaBaka67', work: 'public receipt example and regression test merged in pull request 4, 23 tests passing' },
    ],
  },
  {
    repo: 'voicehelpdesk',
    repoHref: 'https://github.com/Sharif899/voicehelpdesk',
    people: [
      { name: 'Hassantech hub (Hassantech-hub)', href: 'https://github.com/Hassantech-hub', work: 'pull request 2 merged after review, 31 tests passing verified live' },
    ],
  },
  {
    repo: 'shipgate',
    repoHref: 'https://github.com/Sharif899/shipgate',
    people: [
      { name: 'Rishi Raj Gupta (Rishi-raj-2128)', href: 'https://github.com/Rishi-raj-2128', work: 'accessible spinner label merged' },
    ],
  },
]

export interface MoreWorkItem {
  title: string
  description: string
  proof: string
  repo: string
  live?: string
}

export const moreWork: MoreWorkItem[] = [
  {
    title: 'dispatchplatform',
    description:
      'Dispatch and fleet tracking for a freight operator: GPS ingestion, automatic load matching, driver and vehicle management, billing and an admin dashboard, with tests and CI throughout.',
    proof: '407 tests · 99.17% coverage · auto matching 95.6% · GPS p95 1.623 ms',
    repo: 'https://github.com/Sharif899/dispatchplatform',
  },
  {
    title: 'sparkmlflowevalpipeline',
    description:
      'Pure-Python scoring (rubrics, factual checks, calibration, kappa), a PySpark job for distributed scoring, and MLflow run tracking and comparison.',
    proof: '87 tests · CI green · model-a mean 3.885 vs model-b 3.52',
    repo: 'https://github.com/Sharif899/sparkmlflowevalpipeline',
  },
  {
    title: 'sqlevalanalytics',
    description:
      'PostgreSQL-first analytics for AI evaluation operations: annotator agreement, review turnaround, reject rates, calibration, duplicates and workload, over ten queries a QA lead actually runs.',
    proof: '34 tests · agreement 80.0% · κ 0.643',
    repo: 'https://github.com/Sharif899/sqlevalanalytics',
  },
  {
    title: 'dockerevalservice',
    description:
      'The evaluation API, containerised: deterministic rubric scoring and pairwise comparison over PostgreSQL, with migrations, a multi-stage image and compose for the whole stack.',
    proof: 'CI green · FastAPI + PostgreSQL · Docker',
    repo: 'https://github.com/Sharif899/dockerevalservice',
  },
  {
    title: 'productionevalplatform',
    description:
      'A multitenant AI evaluation platform: versioned suites, async runs, blind human review, release gates and an audit log.',
    proof: '58 tests · CI green · multitenant',
    repo: 'https://github.com/Sharif899/productionevalplatform',
  }
]

export interface Belief {
  index: string
  title: string
  body: string
  showsUpLabel: string
  showsUpHref: string
}

export const beliefs: Belief[] = [
  {
    index: '01',
    title: 'If two annotators disagree, the rubric is broken',
    body: 'Disagreement is not noise to average away. It is the rubric telling you the task is unclear, the categories overlap, or the instructions contradict each other. I measure agreement (Cohen’s kappa) on every evaluation I run, and I treat a low kappa as a finding about the task design. Fix the rubric, then re-score. Do not average two wrong answers and call the middle right.',
    showsUpLabel: 'Kappa and IoU agreement, measured in annotationqatoolkit',
    showsUpHref: 'https://github.com/Sharif899/annotationqatoolkit',
  },
  {
    index: '02',
    title: 'A leaderboard measures the benchmark, not the model',
    body: 'A model can top a public leaderboard and still be talked into harmful compliance in three turns. I score against a rubric I can defend, then I attack the model (roleplay, authority framing, escalation, encoding) and I quote the attack success rate as it is. In the example run for the red teaming toolkit it is 50%. A safety number you can trust has to survive being ugly.',
    showsUpLabel: 'Ten attack techniques and ASR scoring in aisafetyredteaming',
    showsUpHref: 'https://github.com/Sharif899/aisafetyredteaming',
  },
  {
    index: '03',
    title: 'A confidence number that is not calibrated is a guess',
    body: 'A model that says it is 90% sure and is right 60% of the time is not confident. It is loud. I measure expected calibration error and Brier score, and I scale the confidence before I quote it. And I say plainly when the scaling was fitted on the same data it is measured on, because that flatters the result and most people will not tell you.',
    showsUpLabel: 'ECE, Brier score and temperature scaling in mlevaluationtoolkit',
    showsUpHref: 'https://github.com/Sharif899/mlevaluationtoolkit',
  },
  {
    index: '04',
    title: 'A verdict you cannot explain is not a verdict',
    body: '“The model felt wrong” is not an evaluation. Every response I score is judged on named criteria (factual accuracy, reasoning, instruction adherence, helpfulness, safety), each with a rationale and a quote from the response itself. If I cannot show my working, I do not ship the score.',
    showsUpLabel: 'Rubric scoring with evidence quotes in llmevaltoolkit',
    showsUpHref: 'https://github.com/Sharif899/llmevaltoolkit',
  },
]

export const beliefsCoda =
  'One more thing, less a belief than a rule: nothing leaves the room. The data you evaluate on is usually the most sensitive thing a company holds: real prompts, real failures, real customers. My tools run offline, with no API key and no network call. The method is public and the code is on GitHub. The data stays where it is.'

export interface Story {
  index: string
  title: string
  paragraphs: string[]
  source: string
}

export const stories: Story[] = [
  {
    index: '01',
    title: 'The duplicate that cost a company its customers’ trust',
    paragraphs: [
      'At Seamfix, the same person kept coming back as two customers. A retried request, a mistyped document number, a second application. Each one created a new record. Each new record meant a support ticket, a confused agent, and a customer asked to prove who they were twice.',
      'The fix was not a better form. It was a rule: a document number belongs to one application, and a retried request returns the application that already exists instead of making a second one. Duplicate records fell 75%. API response time fell 39% on systems handling 20,000+ requests a day.',
      'The KYC service on this page is the same decision, rebuilt in the open: a state machine with an audit log, duplicate detection that answers with the existing application, and idempotency keys so a retry can never create a second customer.',
    ],
    source: 'Seamfix Nigeria, 2020–present · figures from the CV',
  },
  {
    index: '02',
    title: 'The ugly number I published anyway',
    paragraphs: [
      'The first time I ran the red teaming toolkit end to end, the mock model complied with half of 180 attacks. Fifty per cent. I could have made the mock safer (softened its responses, tuned it until the number looked respectable) and nobody reading the README would have known.',
      'I left it. A toolkit that only reports good numbers is a press release, not a test. The point of the tool is to show you the number you would rather not see, because that is the only number worth acting on.',
      'Consistency: 0.0%. The model contradicts itself on the same request. That is in the README too.',
    ],
    source: 'aisafetyredteaming, example run · 180 attacks, ASR 50.0%',
  },
]

export interface Engagement {
  title: string
  scope: string
  proof: string
}

export const engagements: Engagement[] = [
  {
    title: 'LLM evaluation & benchmarking',
    scope:
      'Rubric design, evaluation datasets, pairwise RLHF comparison, factual-accuracy checks, red teaming and calibration, for teams that need to know, with numbers, whether their model is ready.',
    proof: '12,000+ responses scored · 75,000+ test cases supported · 99% quality rating',
  },
  {
    title: 'Annotation QA & data quality',
    scope:
      'QA frameworks and reviewer calibration for image, video and text labelling: checks, agreement measurement and reviewer feedback loops that raise the data instead of just counting it.',
    proof: '3,000+ contributor submissions audited · promoted to QA Reviewer in one year',
  },
  {
    title: 'KYC & onboarding systems',
    scope:
      'Identity verification and digital onboarding in Java and Spring Boot: document validation, duplicate detection, idempotent requests, audit-logged workflows and Postgres-backed storage.',
    proof: '6 years at Seamfix · duplicate records −75% · API time −39%',
  },
  {
    title: 'Full stack product builds',
    scope:
      'Production web products in Next.js, TypeScript and Supabase, from a live property marketplace to the evaluation tools on this page.',
    proof: 'OsogboRent live at osogborent.com · flagship builds live and submitted in 2026',
  },
]

export interface ExperienceRole {
  role: string
  org: string
  meta: string
  dates: string
  outcomes: string[]
}

export const experience: ExperienceRole[] = [
  {
    role: 'AI Trainer & Annotation QA Reviewer',
    org: 'iMerit',
    meta: 'Remote · Freelance',
    dates: '2019–Present',
    outcomes: [
      'Evaluated 12,000+ LLM responses across 8+ projects at a 99% quality rating.',
      'Audited 3,000+ contributor submissions.',
      'Promoted from AI Annotator to QA Reviewer after one year.',
    ],
  },
  {
    role: 'AI Evaluation Engineer',
    org: 'Databricks',
    meta: 'Remote · Part-time',
    dates: 'Jul 2020–Present',
    outcomes: [
      'Designed evaluation datasets and scoring frameworks supporting 75,000+ LLM test cases.',
      'Built Python evaluation pipelines for 20+ ML models with SQL, Apache Spark and MLflow.',
      'Cut evaluation turnaround by about 25% and manual evaluation effort by about 30%.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    org: 'Seamfix Nigeria',
    meta: 'Lagos · Full-time',
    dates: '2020–Present · promoted 2022',
    outcomes: [
      'Identity verification, KYC and digital onboarding in Java, Spring Boot, Python and PostgreSQL.',
      'Reduced duplicate records by 75% and API response time by 39% on systems handling 20,000+ requests a day.',
      'Mentored 80+ interns.',
    ],
  },
  {
    role: 'AI Training Expert',
    org: 'micro1, Runway Annotations Project',
    meta: 'Remote · Project-based',
    dates: 'Project-based',
    outcomes: [
      'Image and video annotation and computer-vision labelling.',
      'AI data QA with CVAT, Labelbox, SuperAnnotate and Roboflow.',
    ],
  },
]

export interface Capability {
  name: string
  why: string
}

export interface CapabilityGroup {
  category: string
  items: Capability[]
}

export const capabilities: CapabilityGroup[] = [
  {
    category: 'AI evaluation & training data',
    items: [
      { name: 'LLM evaluation', why: 'the day job: scoring responses against a rubric, with the working shown.' },
      { name: 'RLHF', why: 'pairwise comparison is how a preference becomes a number.' },
      { name: 'Rubric design', why: 'a rubric is a contract: if it cannot be explained, it cannot be defended.' },
      { name: 'Annotation QA', why: 'labels are the training data. Bad labels are a bad model, later.' },
      { name: 'Cohen’s kappa', why: 'the one number that says whether your annotators agree or are guessing together.' },
      { name: 'Hallucination detection', why: 'factual checks against a reference. Not a second opinion from the same model.' },
      { name: 'Red-teaming', why: 'benchmarks flatter models. Adversaries do not.' },
      { name: 'Calibration', why: 'confidence you can quote has to be measured first.' },
    ],
  },
  {
    category: 'Languages',
    items: [
      { name: 'Python', why: 'the scoring itself is stdlib-only Python. A scoring harness should have no moving parts.' },
      { name: 'Java', why: 'what Seamfix runs in production. Boring, typed, auditable.' },
      { name: 'TypeScript', why: 'the product work: OsogboRent and this site.' },
      { name: 'SQL', why: 'evaluation at Databricks scale runs on SQL and Spark, not spreadsheets.' },
    ],
  },
  {
    category: 'Data & ML',
    items: [
      { name: 'pandas', why: 'every report in the toolkits starts as a DataFrame.' },
      { name: 'NumPy', why: 'the arithmetic under the metrics.' },
      { name: 'scikit-learn', why: 'the reference implementation I check my own metrics against.' },
      { name: 'Apache Spark', why: 'evaluation pipelines for 20+ models at Databricks, and the Spark + MLflow pipeline I shipped in 2026.' },
      { name: 'MLflow', why: 'runs, parameters and metrics logged where anyone can find them.' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Spring Boot', why: 'the KYC service: state machines, idempotency keys, audit logs.' },
      { name: 'PostgreSQL', why: 'the KYC service’s production store, via Supabase.' },
      { name: 'Supabase', why: 'auth, storage and Postgres for OsogboRent.' },
      { name: 'Docker', why: 'the KYC service and the evaluation API ship containerised. Everything else runs as plain Python, because it does not need a container.' },
    ],
  },
  {
    category: 'Web',
    items: [
      { name: 'Next.js', why: 'this site and OsogboRent.' },
      { name: 'React', why: 'the UI layer for both.' },
      { name: 'Tailwind CSS', why: 'utility CSS: fast to write, easy to delete.' },
      { name: 'Node.js', why: 'the runtime behind the product work.' },
    ],
  },
]

export const education = [
  {
    degree: 'PhD, Data Science',
    school: 'Obafemi Awolowo University',
    year: '2023–2025',
    detail:
      'Dissertation on machine learning classification, with a contribution on feature selection for classification.',
  },
  {
    degree: 'MSc, Data Science and Artificial Intelligence',
    school: 'Ladoke Akintola University of Technology',
    year: '2014–2016',
    detail: '',
  },
  {
    degree: 'BSc, Computer Science',
    school: 'Obafemi Awolowo University',
    year: '2006–2011',
    detail: '',
  },
]

export const certifications = [
  {
    name: 'ISTQB Certified Tester – AI Testing (CT-AI v2.0)',
    issuer: 'ISTQB',
    year: 'Jan 2026',
  },
  {
    name: 'Google Cloud Professional Machine Learning Engineer',
    issuer: 'Google Cloud',
    year: 'Jul 2025',
  },
  {
    name: 'AWS Certified Machine Learning Engineer – Associate',
    issuer: 'Amazon Web Services',
    year: 'Feb 2025',
  },
]

export const tryHackMeProof = {
  title: 'TryHackMe security practice',
  href: 'https://tryhackme.com/p/sherifolabode',
  summary:
    'Profile checked 24 Dec 2026. Rank 0x6 Voyager, Top 20 percent, Bronze league, 352 questions answered, capability score 34, 21 rooms completed, First Four, Webbed and Bronze League badges earned. Current streak 0, highest streak 2. No path certificate yet.',
  facts: [
    '0x6 Voyager',
    'Top 20 percent',
    '352 questions answered',
    '21 rooms completed',
    'First Four, Webbed and Bronze League badges',
  ],
}

export interface WritingItem {
  title: string
  description: string
  href: string
}

export const writing: WritingItem[] = [
  {
    title: 'How I score an LLM response',
    description:
      'The rubric, the pairwise comparison and the agreement check behind llmevaltoolkit, and the limits of deterministic scoring, stated plainly.',
    href: 'https://github.com/Sharif899/llmevaltoolkit#readme',
  },
  {
    title: 'How I test a model that wants to comply',
    description:
      'Ten attack techniques, refusal classification and what an attack success rate of 50% actually means, from aisafetyredteaming.',
    href: 'https://github.com/Sharif899/aisafetyredteaming#readme',
  },
  {
    title: 'How I measure annotation quality',
    description:
      'Ten named QA checks and IoU-based agreement: what a κ of 0.886 tells you about a labelling team, from annotationqatoolkit.',
    href: 'https://github.com/Sharif899/annotationqatoolkit#readme',
  },
  {
    title: 'How I calibrate a classifier',
    description:
      'Expected calibration error, Brier score and temperature scaling, with the caveat that fitting on the data you measure flatters the result, from mlevaluationtoolkit.',
    href: 'https://github.com/Sharif899/mlevaluationtoolkit#readme',
  },
]
