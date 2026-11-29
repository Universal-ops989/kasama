import {
  Building2,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  Compass,
  Database,
  Eye,
  FileText,
  FolderOpen,
  Handshake,
  Headset,
  HeartHandshake,
  Inbox,
  Leaf,
  ListChecks,
  MessagesSquare,
  Puzzle,
  Search,
  Sprout,
  TrendingUp,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import { images, type SiteImage } from "@/lib/images";

/* ── The Power of Differences ──────────────────────────────────────────────── */

export type Analogy = {
  key: "food" | "nature" | "construction";
  number: string;
  label: string;
  icon: LucideIcon;
  title: string;
  body: string[];
  lesson: string;
  /** The lead photo (also used on the Philosophy page). */
  image: SiteImage;
  /** Five supporting photos shown around the lead photo on the homepage. */
  gallery: SiteImage[];
  /** Longer content for the Philosophy page. */
  deep: { title: string; paragraphs: string[]; takeaways: string[] };
};

export const analogies: Analogy[] = [
  {
    key: "food",
    number: "01",
    label: "Food",
    icon: UtensilsCrossed,
    title: "Different ingredients create balance.",
    body: [
      "A delicious dish is never one flavor repeated. Sweetness, saltiness, spice and sourness each play a part, and together they create a balanced experience.",
      "No single ingredient has to provide everything. The magic is in the right combination.",
    ],
    lesson: "Different people bring different strengths. Combined the right way, they create something special.",
    image: images.foodSpices,
    gallery: [images.foodBowl, images.foodCuttingBoard, images.foodMarket, images.foodSharedPlates, images.foodCookingTogether],
    deep: {
      title: "A great dish is a negotiation between differences.",
      paragraphs: [
        "Think about your favorite meal. Its flavor doesn't come from one perfect ingredient. Salt sharpens sweetness, acidity lifts richness, and spice adds energy. Each one does a job the others can't.",
        "A cook doesn't ask garlic to behave like honey. They understand what each ingredient brings and decide how much of it, and when, will make the whole dish better.",
        "That is how we think about teams. A detail-oriented organizer, a warm communicator and a patient researcher are very different people. Put them together around a shared goal and the result is balanced, complete and far stronger than any one of them alone.",
      ],
      takeaways: [
        "Strengths are most valuable in the right combination.",
        "Nobody needs to be everything at once.",
        "Balance comes from understanding what each person brings.",
      ],
    },
  },
  {
    key: "nature",
    number: "02",
    label: "Nature",
    icon: Leaf,
    title: "Different elements create harmony.",
    body: [
      "Nature is beautiful because of its diversity. Different patterns, shapes, colors, textures, plants and landscapes come together in harmony.",
      "Differences are not necessarily weaknesses. Often, they are the very source of beauty and balance.",
    ],
    lesson:
      "Different personalities, skills, experiences and perspectives can complement one another.",
    image: images.natureLandscape,
    gallery: [images.natureFlowers, images.natureForest, images.natureWaterfall, images.natureTree, images.natureRiverValley],
    deep: {
      title: "Harmony isn't sameness. It's difference in balance.",
      paragraphs: [
        "A meadow is beautiful because it's not one plant. A landscape is moving because cliffs, grass, mist and sky are all different, and all belong.",
        "In nature, variety is a strength. Ecosystems that hold many kinds of life adapt better and recover faster than those that rely on just one.",
        "People are the same. A team that includes different backgrounds, cultures, time zones and ways of thinking sees more possibilities, catches more problems, and serves clients with more care.",
      ],
      takeaways: [
        "Difference is a source of resilience, not a weakness.",
        "Every perspective adds something the others can't see.",
        "Harmony comes from belonging, not from uniformity.",
      ],
    },
  },
  {
    key: "construction",
    number: "03",
    label: "Construction",
    icon: Building2,
    title: "Different skills create something greater.",
    body: [
      "A skyscraper cannot be built by one person doing everything. It takes architects, engineers, construction workers, designers, project managers and many other specialists.",
      "Each person has a different responsibility. Each contribution fills a particular gap.",
    ],
    lesson: "Together, they create something much greater than any individual could accomplish alone.",
    image: images.constructionSkyscrapers,
    gallery: [
      images.constructionTeam,
      images.constructionBlueprint,
      images.constructionRebarCrew,
      images.constructionSiteTeam,
      images.constructionElectrician,
    ],
    deep: {
      title: "Nothing great is built by one pair of hands.",
      paragraphs: [
        "Before a skyscraper rises, an architect imagines it, engineers make it possible, and project managers make it happen on time. Then hundreds of skilled workers each lay a part of it that no one else could.",
        "No one on that site is less important. Remove the electrician and the building is dark. Remove the planner and nothing arrives when it should. Every role fills a gap.",
        "That is the heart of how we work. A business owner brings the vision and the opportunity. A virtual assistant brings time, care and capability. Clear responsibilities connect the two, and something gets built that neither could manage alone.",
      ],
      takeaways: [
        "Every role fills a gap that matters.",
        "Clear responsibilities turn individuals into a team.",
        "The result belongs to everyone who built it.",
      ],
    },
  },
];

/* ── Why we believe in collaboration ───────────────────────────────────────── */

export const collaborationPrinciples: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Different Perspectives",
    body: "Each person sees the world a little differently. Together we notice more, and decide better.",
    icon: Eye,
  },
  {
    title: "Complementary Abilities",
    body: "Where one person's strengths end, another's begin. The gaps are where collaboration happens.",
    icon: Puzzle,
  },
  {
    title: "Mutual Support",
    body: "We show up for each other: clients, collaborators and our team, because everyone's success is linked.",
    icon: HeartHandshake,
  },
  {
    title: "Shared Success",
    body: "When the work goes well, everyone grows. That's the only kind of success we're interested in.",
    icon: TrendingUp,
  },
];

/* ── Services ──────────────────────────────────────────────────────────────── */

export const homeServices: { title: string; body: string; icon: LucideIcon }[] = [
  { title: "Administrative Assistance", body: "Everyday admin handled reliably, so nothing slips through the cracks.", icon: ClipboardList },
  { title: "Email Management", body: "Inbox triage, organized folders, drafted replies and follow-ups.", icon: Inbox },
  { title: "Data Entry", body: "Accurate, careful entry and clean-up across spreadsheets and systems.", icon: Database },
  { title: "Online Research", body: "Leads, suppliers, competitors and facts, summarized clearly.", icon: Search },
  { title: "Calendar Management", body: "A calendar that reflects your priorities, kept tidy and conflict-free.", icon: CalendarDays },
  { title: "Appointment Scheduling", body: "Booking, confirming and rescheduling with clients and partners.", icon: CalendarClock },
  { title: "Customer Communication", body: "Friendly, timely replies to customer emails and messages.", icon: MessagesSquare },
  { title: "CRM Management", body: "Contacts, pipelines and notes kept current in the tools you use.", icon: Handshake },
  { title: "Document Organization", body: "Files named, sorted and findable, with templates when helpful.", icon: FolderOpen },
  { title: "General Business Support", body: "The flexible extra pair of hands for whatever comes up.", icon: ListChecks },
];

export type ServiceCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  tasks: string[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "administrative-support",
    title: "Administrative Support",
    icon: ClipboardList,
    summary:
      "The day-to-day tasks that keep a business running but quietly take hours away from the work only you can do.",
    tasks: [
      "Prepare and format documents, letters, forms and simple reports",
      "Maintain task lists, trackers and recurring checklists",
      "Organize receipts and prepare records for your bookkeeper",
      "Manage online subscriptions, renewals and account details you share",
      "Coordinate simple travel bookings and itineraries",
    ],
  },
  {
    id: "communication-support",
    title: "Communication Support",
    icon: Inbox,
    summary: "A calmer inbox and faster replies, written in a tone that represents your business well.",
    tasks: [
      "Sort, label and prioritize your inbox each day",
      "Draft replies for your approval, or send routine ones on your behalf",
      "Follow up on unanswered emails and outstanding requests",
      "Set up templates for questions you answer often",
      "Summarize important threads so you can decide quickly",
    ],
  },
  {
    id: "research-data",
    title: "Research and Data Management",
    icon: Database,
    summary: "Careful research and clean data, so your decisions rest on accurate information.",
    tasks: [
      "Research suppliers, tools, competitors and market information",
      "Build and verify lead or prospect lists from public sources",
      "Enter, clean and de-duplicate data in spreadsheets and databases",
      "Keep CRM records, contacts and pipeline stages up to date",
      "Turn research into short, readable summaries",
    ],
  },
  {
    id: "scheduling-organization",
    title: "Scheduling and Organization",
    icon: CalendarDays,
    summary: "Your time protected and your files in order, so every week starts organized.",
    tasks: [
      "Manage your calendar and resolve conflicts across time zones",
      "Book, confirm and reschedule appointments and meetings",
      "Send reminders and prepare simple meeting agendas",
      "Organize shared drives with clear folders and naming",
      "Maintain document templates and filing systems",
    ],
  },
  {
    id: "customer-support",
    title: "Customer Support",
    icon: Headset,
    summary: "Friendly, consistent responses that make customers feel looked after.",
    tasks: [
      "Answer customer emails and messages using your guidelines",
      "Respond to common questions with approved answers",
      "Track orders, bookings or requests and keep customers updated",
      "Log feedback and flag issues that need your attention",
      "Monitor shared inboxes and help-desk queues",
    ],
  },
  {
    id: "general-assistance",
    title: "General Virtual Assistance",
    icon: Compass,
    summary: "Flexible support for the tasks that don't fit neatly into a category but still need doing.",
    tasks: [
      "Handle one-off projects and recurring tasks",
      "Assist with simple online listings, forms and uploads",
      "Proofread and tidy written content",
      "Coordinate with your other vendors and contractors",
      "Help document processes so tasks are easy to delegate",
    ],
  },
];

/* ── How collaboration works ───────────────────────────────────────────────── */

export const workflowSteps: { title: string; short: string; detail: string }[] = [
  {
    title: "A business needs support",
    short: "Work that needs support",
    detail:
      "It starts with you. You have tasks that take time away from growing your business: an overflowing inbox, scheduling, research, data or customer messages.",
  },
  {
    title: "We understand the requirements",
    short: "Understanding the need",
    detail:
      "We talk with you to understand the tasks, tools, expectations, working hours and level of support you need before suggesting anything.",
  },
  {
    title: "We identify a suitable assistant",
    short: "Finding the right fit",
    detail:
      "We match your needs with a collaborator whose skills, availability, communication style and time zone suit the work.",
  },
  {
    title: "Responsibilities are clearly assigned",
    short: "Clear responsibilities",
    detail:
      "Everyone agrees on what will be done, how, by when and how you'll communicate. Clarity at the start prevents confusion later.",
  },
  {
    title: "Work is completed and reviewed",
    short: "Completed and reviewed",
    detail:
      "The assistant completes the work and it's reviewed against what was agreed. Feedback is welcome and acted on.",
  },
  {
    title: "Payment follows the agreement",
    short: "Transparent payment",
    detail:
      "Payment follows the arrangement agreed in advance: clear, documented and without surprises, for both the business and the collaborator.",
  },
  {
    title: "Long-term collaboration grows",
    short: "Long-term relationships",
    detail:
      "When it works well, it becomes a lasting relationship built on trust. Assistants learn your business, and support becomes easier over time.",
  },
];

/* ── Core values ───────────────────────────────────────────────────────────── */

export const coreValues: { name: string; line: string; body: string }[] = [
  {
    name: "Trust",
    line: "The foundation of everything.",
    body: "We keep our word, protect what is shared with us and are honest about what we can and can't do. Every relationship we build starts here.",
  },
  {
    name: "Collaboration",
    line: "Working together and supporting each other.",
    body: "Clients, collaborators and our team are partners, not transactions.",
  },
  {
    name: "Communication",
    line: "Understanding, transparency and accountability.",
    body: "Clear expectations, regular updates and honest feedback, in both directions.",
  },
  {
    name: "Complementary Strengths",
    line: "Filling each other's gaps.",
    body: "We match people to work where their strengths make the biggest difference.",
  },
  {
    name: "Shared Growth",
    line: "Creating opportunities together.",
    body: "When businesses grow, opportunities grow for the people who support them.",
  },
];

export const sixPrinciples = [
  { name: "Trust", body: "Our most important foundation. Without it, nothing else holds." },
  { name: "Collaboration", body: "Working side by side, sharing knowledge, supporting each other." },
  { name: "Complementary Strengths", body: "Filling each other's gaps instead of competing over the same space." },
  { name: "Communication", body: "Being clear, honest and responsive, especially when it's difficult." },
  { name: "Shared Opportunities", body: "Opening doors for people who are ready to walk through them." },
  { name: "Mutual Growth", body: "Long-term relationships where everyone becomes stronger over time." },
];

export const growthIcon = Sprout;
export const legalIcon = FileText;
