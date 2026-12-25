export const LAUNCHPAD = {
  name: "AIVIZED AI Launchpad 2027",
  shortName: "AI Launchpad 2027",
  year: "2027",
  tagline: "From Learning AI to Building Real Businesses.",
  cardTagline: "Learn. Build. Validate.",
  url: "https://launchpad.aivized.com",
  adminEmail: "aivized.com@gmail.com",
  participantPrefix: "AVZ-LP27",
  maxParticipants: 200,
} as const;

export const LEARNING_LEVELS = [
  { value: "beginner", label: "Beginner — new to AI" },
  { value: "intermediate", label: "Intermediate — building with AI" },
  { value: "advanced", label: "Advanced — shipping AI projects" },
  { value: "professional", label: "Working professional — exploring products" },
] as const;

export const PRIMARY_SKILLS = [
  { value: "ai-ml", label: "AI / Machine Learning" },
  { value: "web", label: "Web Development" },
  { value: "mobile", label: "Mobile / App Development" },
  { value: "data", label: "Data & Analytics" },
  { value: "automation", label: "Automation / No-Code" },
  { value: "design", label: "Design / Product" },
  { value: "business", label: "Business / Marketing" },
  { value: "exploring", label: "Other / Still exploring" },
] as const;

export const OPEN_INNOVATION_VALUE = "open-innovation";

export const INDUSTRIES = [
  { value: "healthcare-wellness", label: "Healthcare & Wellness" },
  { value: "real-estate-property", label: "Real Estate & Property" },
  { value: "education-edtech", label: "Education & EdTech" },
  { value: "ecommerce-retail", label: "E-commerce & Retail" },
  { value: "sales-marketing", label: "Sales & Marketing" },
  { value: "finance-business-ops", label: "Finance & Business Operations" },
  { value: "hr-recruitment", label: "HR & Recruitment" },
  { value: OPEN_INNOVATION_VALUE, label: "Open Innovation" },
] as const;

export const REFERRAL_SOURCES = [
  { value: "linkedin", label: "LinkedIn" },
  { value: "instagram", label: "Instagram" },
  { value: "whatsapp", label: "WhatsApp community" },
  { value: "friend", label: "Friend or colleague" },
  { value: "aivized", label: "AIVIZED website" },
  { value: "other", label: "Other" },
] as const;

export const TEAM_LIMITS = {
  minSize: 2,
  maxSize: 4,
  maxTeammates: 3,
} as const;

export const HERO_TRUST_POINTS = [
  "Free to join",
  "2-week roadmap",
  "Solo or team (2–4)",
  "Digital participant card",
] as const;

export const HERO_STEPS = [
  { number: "01", title: "Learn the product mindset" },
  { number: "02", title: "Build with AI" },
  { number: "03", title: "Validate with real users" },
  { number: "04", title: "Launch & present" },
] as const;

export const BENEFITS = [
  {
    icon: "compass",
    title: "Product direction",
    description: "Turn a vague idea into a focused problem worth solving.",
  },
  {
    icon: "code",
    title: "Build support",
    description: "Choose practical AI tools and ship a working prototype.",
  },
  {
    icon: "target",
    title: "User validation",
    description: "Test with real users and separate signal from noise.",
  },
  {
    icon: "presentation",
    title: "Pitch & next steps",
    description: "Package your work into a clear product story.",
  },
  {
    icon: "badge",
    title: "Participant card",
    description: "Get a shareable PNG + PDF card with a verified link.",
  },
  {
    icon: "users",
    title: "Community",
    description: "Learn alongside students and developers building with AI.",
  },
] as const;

export const STAGES = [
  {
    number: "01",
    title: "Learn",
    heading: "Adopt a product mindset",
    description: "Start with a real problem, a specific user, and a clear reason to build.",
    output: "A focused problem statement and product brief.",
  },
  {
    number: "02",
    title: "Build",
    heading: "Turn the idea into a working prototype",
    description: "Scope small, choose practical AI tools, and ship a prototype users can try.",
    output: "A working AI product prototype.",
  },
  {
    number: "03",
    title: "Validate",
    heading: "Put it in front of real users",
    description: "Test with real users and learn what they value and what confuses them.",
    output: "Validation notes and a sharper product decision.",
  },
  {
    number: "04",
    title: "Launch",
    heading: "Present, improve, and launch",
    description: "Package your story clearly and plan your next step.",
    output: "A product pitch and an action plan for the next iteration.",
  },
] as const;

export const ROADMAP = [
  {
    week: "Week 1",
    phase: "Discover + Build",
    title: "From real problem to working prototype.",
    focus: "Find a real problem, then build the smallest end-to-end AI product a user can try.",
    activities: [
      "Map your audience and the workaround they use today",
      "Write a one-sentence hypothesis and define the smallest useful feature set",
      "Choose a practical stack and build the core workflow end to end",
      "Prepare a simple test path for real users",
    ],
    outcome: "A clear problem statement, a one-page product brief, and a prototype ready for feedback.",
  },
  {
    week: "Week 2",
    phase: "Validate + Present",
    title: "Validate, refine, and present.",
    focus: "Put the prototype in front of real users and turn what you learn into a clear next step.",
    activities: [
      "Run short conversations with potential users",
      "Watch how people actually use the prototype",
      "Separate real signal from polite feedback and feature requests",
      "Refine the strongest use case into a concise pitch and walkthrough",
    ],
    outcome: "A validation summary, a clear build-or-change decision, a concise pitch, and a next-step plan.",
  },
] as const;

export const AUDIENCES = [
  {
    icon: "graduation",
    title: "Students exploring AI",
    description: "Learning AI and ready to apply it to a real product.",
  },
  {
    icon: "code",
    title: "Developers stuck in tutorial mode",
    description: "Ready to finish something with a real user and purpose.",
  },
  {
    icon: "lightbulb",
    title: "Early founders with a rough idea",
    description: "Have a problem or idea and want structure to shape and test it.",
  },
  {
    icon: "rocket",
    title: "Career switchers & product builders",
    description: "Want practical evidence of what they can build with AI.",
  },
] as const;

export const RULES = [
  {
    title: "Register once, accurately",
    description: "Use real details. Register once as a solo builder or one team with a single owner.",
  },
  {
    title: "Build original work",
    description: "Share ideas, but build and present your own work. Cite sources and respect licenses.",
  },
  {
    title: "Respect the community",
    description: "Give constructive feedback. No harassment, discrimination, or spam.",
  },
  {
    title: "Protect people and their data",
    description: "Ask consent before user testing. Never share personal information without permission.",
  },
  {
    title: "Be honest about what you built",
    description: "Present prototypes as prototypes. Don't exaggerate users, revenue, or capabilities.",
  },
  {
    title: "Know the limits of this program",
    description:
      "Independent and free. Not an official GIAIC program; no guarantee of jobs, investment, or revenue.",
  },
] as const;

export const FAQS = [
  {
    question: "Is the AI Launchpad free?",
    answer: "Yes. It is a free community initiative with no registration fee and no payment card details.",
  },
  {
    question: "Is there a participant limit?",
    answer: `Yes. The ${LAUNCHPAD.year} Launchpad is limited to ${LAUNCHPAD.maxParticipants} members so every participant gets a focused experience. Team seats count toward the limit, and registration closes once all spots are filled.`,
  },
  {
    question: "Who can join?",
    answer:
      "Students and developers ready to build with AI. Beginners are welcome; no finished idea or prior AI experience is required.",
  },
  {
    question: "Which industries can I build for?",
    answer:
      "Choose Healthcare & Wellness, Real Estate & Property, Education & EdTech, E-commerce & Retail, Sales & Marketing, Finance & Business Operations, HR & Recruitment, or Open Innovation. Open Innovation lets you describe your own real-world problem and criteria.",
  },
  {
    question: "Can I register solo or as a team?",
    answer:
      "Either. Teams have 2–4 members total, including one team owner who registers for the team and receives the card.",
  },
  {
    question: "How long is the program?",
    answer:
      "Two weeks across four stages: Learn, Build, Validate, and Launch. Session dates and resources are shared after registration.",
  },
  {
    question: "What do I receive when I register?",
    answer:
      "A digital participant card (PNG + PDF) with a unique ID and verified share link, shown on screen and emailed after registration. Team cards are issued to the team owner.",
  },
  {
    question: "Will AIVIZED build my product for me?",
    answer: "No. You build your product; the program provides structure, guidance, resources, and community.",
  },
  {
    question: "Who owns my project?",
    answer:
      "You retain ownership of the original work and ideas you create. AIVIZED does not claim ownership by default.",
  },
  {
    question: "Is this an official GIAIC program?",
    answer:
      "No. It is an independent initiative organised by AIVIZED and is not affiliated with or endorsed by GIAIC.",
  },
  {
    question: "Does registration guarantee a job or investment?",
    answer: "No. Registration does not guarantee investment, a job, revenue, or a partnership.",
  },
] as const;

export const PROGRAM_FAQ_JSONLD = FAQS.map(({ question, answer }) => ({ question, answer }));
