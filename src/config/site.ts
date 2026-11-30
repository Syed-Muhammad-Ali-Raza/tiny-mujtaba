import type { IconName } from "@/components/icon";

/**
 * EDIT THIS FILE ONLY.
 * Everything a parent needs to change lives here, with no component edits required.
 *
 * Child safety: use a nickname only. Never add a full name, date of birth,
 * home address, school, or precise location of the child here or in photos.
 */

export type Highlight = {
  label: string;
  value: number;
  suffix?: string;
  decimals?: number;
  hint: string;
};

export type FeaturedPost = {
  id: string;
  image: string;
  alt: string;
  caption: string;
  likes: string;
  href: string;
  tone: "pink" | "blue" | "yellow";
};

export type Milestone = {
  month: string;
  title: string;
  description: string;
  icon: IconName;
};

export type AudienceStat = {
  label: string;
  value: number;
  display: string;
};

export type ContentCategory = {
  title: string;
  description: string;
  icon: IconName;
};

export type CollaborationType = {
  title: string;
  description: string;
  icon: IconName;
};

export type CaseStudy = {
  brand: string;
  image: string;
  alt: string;
  category: string;
  summary: string;
  result: string;
  metric: string;
  href: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  icon: IconName;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  affiliateUrl: string;
};

export type PrivacySection = {
  heading: string;
  body: string;
};

/** Site identity, nickname only, please. */
export const site = {
  nickname: "Tiny Mujtaba",
  handle: "@tiny.mujtaba",
  instagramUrl: "https://www.instagram.com/tiny.mujtaba/",
  businessEmail: "hello@tinymujtaba.example",
  siteUrl: "https://tiny-mujtaba.vercel.app",
  tagline: "Tiny milestones, big smiles, and playful brand stories made with love.",
  description:
    "A cheerful baby lifestyle account where brands discover wholesome content, happy families, and meaningful collaborations.",
  ogImageAlt: "Pastel card with the Tiny Mujtaba baby influencer brand",
  copyrightYear: 2026,
  lastUpdated: "2026-11-30",
  mediaKitPdf: "/media-kit.pdf",
  disclosureNote:
    "Some links on this site are affiliate links. As an Amazon Associate we earn from qualifying purchases. Sponsored collaborations are always clearly disclosed.",
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Media Kit", href: "/media-kit" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "Favorites", href: "/favorites" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  { label: "FAQ", href: "/faq" },
  { label: "Privacy", href: "/privacy" },
  { label: "Disclosure", href: "/disclosure" },
] as const;

/** Replace these with the real numbers from Instagram Insights. */
export const highlights: Highlight[] = [
  { label: "Followers", value: 128000, hint: "and growing every week", suffix: "+" },
  { label: "Avg. likes", value: 8400, hint: "per feed post", suffix: "+" },
  { label: "Avg. reel views", value: 96000, hint: "per reel", suffix: "+" },
  { label: "Engagement rate", value: 7.4, hint: "above niche average", decimals: 1, suffix: "%" },
];

/**
 * Editorial photos live in /public/images. Replace them with your own
 * Instagram images when you are ready. Keep `alt` descriptive and avoid personal details.
 */
export const featuredPosts: FeaturedPost[] = [
  {
    id: "post-1",
    image: "/images/posts/post-1.jpg",
    alt: "Baby hand holding a soft toy on a blanket",
    caption: "A morning full of tiny discoveries",
    likes: "9.2k",
    href: site.instagramUrl,
    tone: "pink",
  },
  {
    id: "post-2",
    image: "/images/posts/post-2.jpg",
    alt: "Close-up of a baby's feet resting on soft fabric",
    caption: "The wiggle that made everyone smile",
    likes: "112k",
    href: site.instagramUrl,
    tone: "blue",
  },
  {
    id: "post-3",
    image: "/images/posts/post-3.jpg",
    alt: "A small baby outfit hanging in soft daylight",
    caption: "First look: the softest little set",
    likes: "7.8k",
    href: site.instagramUrl,
    tone: "yellow",
  },
  {
    id: "post-4",
    image: "/images/posts/post-4.jpg",
    alt: "Parent cuddling a baby outdoors",
    caption: "Sunday cuddles and big yawns",
    likes: "10.4k",
    href: site.instagramUrl,
    tone: "blue",
  },
  {
    id: "post-5",
    image: "/images/posts/post-5.jpg",
    alt: "Baby playing with a simple wooden toy",
    caption: "One more tooth, one more reason to celebrate",
    likes: "12.1k",
    href: site.instagramUrl,
    tone: "pink",
  },
  {
    id: "post-6",
    image: "/images/posts/post-6.jpg",
    alt: "Baby clothes neatly packed in a gift box",
    caption: "A little giveaway for our biggest smiles",
    likes: "8.6k",
    href: site.instagramUrl,
    tone: "yellow",
  },
];

/** Monthly milestones, using month and year only, never a date of birth. */
export const milestones: Milestone[] = [
  {
    month: "January",
    title: "A fresh start",
    description: "Our little corner of the internet turned one month old. Thank you for every hello!",
    icon: "sprout",
  },
  {
    month: "March",
    title: "First brand hello",
    description: "Our first sponsored story went live and the community loved every second.",
    icon: "mail",
  },
  {
    month: "May",
    title: "10k smiles",
    description: "Ten thousand of you joined the journey. We celebrated with a giant sticker party.",
    icon: "party",
  },
  {
    month: "July",
    title: "Reels took off",
    description: "A playful reel reached 100k views and introduced us to so many new families.",
    icon: "sparkle",
  },
  {
    month: "September",
    title: "Favorite finds launched",
    description: "We started sharing the baby products we genuinely reach for every single day.",
    icon: "blocks",
  },
  {
    month: "November",
    title: "100k strong",
    description: "A community built on kindness, giggles, and really good naptime recommendations.",
    icon: "heart",
  },
];

/** Audience demographics, broad regions only, never the child's location. */
export const audienceStats = {
  ageRange: [
    { label: "25 to 34", value: 46, display: "46%" },
    { label: "35 to 44", value: 38, display: "38%" },
    { label: "45 to 54", value: 11, display: "11%" },
    { label: "55+", value: 5, display: "5%" },
  ] as AudienceStat[],
  genderSplit: [
    { label: "Women", value: 78, display: "78%" },
    { label: "Men", value: 20, display: "20%" },
    { label: "Other / undisclosed", value: 2, display: "2%" },
  ] as AudienceStat[],
  topLocations: [
    { label: "United States", value: 42, display: "42%" },
    { label: "United Kingdom", value: 18, display: "18%" },
    { label: "Canada", value: 12, display: "12%" },
    { label: "Australia", value: 9, display: "9%" },
    { label: "Other regions", value: 19, display: "19%" },
  ] as AudienceStat[],
};

export const contentCategories: ContentCategory[] = [
  { title: "Everyday moments", description: "Real, cozy, relatable daily routines.", icon: "sun" },
  { title: "Playtime", description: "Playful reels and gentle, screen-free ideas.", icon: "puzzle" },
  { title: "Baby gear", description: "Honest reviews of the things we actually use.", icon: "milk" },
  { title: "Milestones", description: "Small wins worth celebrating out loud.", icon: "party" },
  { title: "Style and nursery", description: "Soft textures, pastel palettes, tiny outfits.", icon: "shirt" },
  { title: "Parenting notes", description: "Encouraging, judgment-free notes from the parent.", icon: "heart" },
];

export const collaborationTypes: CollaborationType[] = [
  { title: "Sponsored posts", description: "A single feed post with a warm, natural story.", icon: "camera" },
  { title: "Reels", description: "Short-form video that fits the account's playful rhythm.", icon: "clapperboard" },
  { title: "Unboxings", description: "First impressions captured in a genuinely excited way.", icon: "gift" },
  { title: "Product reviews", description: "Honest, parent-to-parent feedback your audience trusts.", icon: "star" },
  { title: "Giveaways", description: "Community-loving collaborations with clear, simple rules.", icon: "party" },
  { title: "Affiliate partnerships", description: "Long-term links to products we already recommend.", icon: "handshake" },
];

export const brandLogos = [
  "Bunny & Co.",
  "Little Lamb",
  "Mellow Baby",
  "Cloud Nine",
  "Tiny Threads",
  "Snuggle Studio",
] as const;

export const caseStudies: CaseStudy[] = [
  {
    brand: "Bunny & Co.",
    image: "/images/case-studies/case-1.jpg",
    alt: "Soft plush toys arranged in a cozy nursery",
    category: "Sponsored reel",
    summary: "A gentle unboxing reel that introduced a new comforter to our community.",
    result: "Saved 3.4k times in the first week",
    metric: "2.1x average reach",
    href: site.instagramUrl,
  },
  {
    brand: "Mellow Baby",
    image: "/images/case-studies/case-2.jpg",
    alt: "Baby bottle and feeding essentials on a clean table",
    category: "Product review",
    summary: "A two-part story comparing everyday baby gear with honest parent notes.",
    result: "680 thoughtful comments and DMs",
    metric: "9.8% engagement",
    href: site.instagramUrl,
  },
  {
    brand: "Tiny Threads",
    image: "/images/case-studies/case-3.jpg",
    alt: "Small baby booties resting on a rustic wooden surface",
    category: "Giveaway",
    summary: "A pastel nursery refresh giveaway that brought families together.",
    result: "4.7k entries from engaged parents",
    metric: "41k reel views",
    href: site.instagramUrl,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with Tiny Mujtaba felt less like a campaign and more like a friend sharing something she genuinely loves. The comments were full of real questions.",
    name: "Maya R.",
    role: "Brand Lead, Bunny & Co.",
    icon: "mail",
  },
  {
    quote:
      "The reel was beautiful, on time, and so true to the account. We saw a lift in saves and in people tagging their friends.",
    name: "Daniel K.",
    role: "Founder, Mellow Baby",
    icon: "sparkle",
  },
  {
    quote:
      "Clear communication, thoughtful content, and a community that actually cares. We would collaborate again in a heartbeat.",
    name: "Priya S.",
    role: "Marketing Manager, Tiny Threads",
    icon: "flower",
  },
];

export const productCategories = [
  "All",
  "Sleep",
  "Feeding",
  "Play",
  "On the go",
  "Nursery",
] as const;

export const products: Product[] = [
  {
    id: "product-1",
    name: "Cloud Blanket",
    category: "Sleep",
    description: "Breathable, impossibly soft, and the nap-time favorite in our house.",
    price: "$$",
    image: "/images/products/product-1.jpg",
    alt: "Soft baby blanket folded in gentle daylight",
    affiliateUrl: "#",
  },
  {
    id: "product-2",
    name: "Easy-Grip Bowl Set",
    category: "Feeding",
    description: "Suction base, gentle colors, and fewer flying bowls. A true win.",
    price: "$$",
    image: "/images/products/product-2.jpg",
    alt: "Simple feeding bowl and spoon for a baby",
    affiliateUrl: "#",
  },
  {
    id: "product-3",
    name: "Rainbow Stacker",
    category: "Play",
    description: "Open-ended wooden fun that keeps little hands busy for ages.",
    price: "$",
    image: "/images/products/product-3.jpg",
    alt: "Wooden stacking toy for open-ended play",
    affiliateUrl: "#",
  },
  {
    id: "product-4",
    name: "Everywhere Diaper Bag",
    category: "On the go",
    description: "Roomy, wipeable, and thoughtfully organized for full days out.",
    price: "$$$",
    image: "/images/products/product-4.jpg",
    alt: "Diaper bag backpack ready for a day out",
    affiliateUrl: "#",
  },
  {
    id: "product-5",
    name: "Nightlight and Sound Machine",
    category: "Nursery",
    description: "A warm glow and gentle sounds that make bedtime calmer.",
    price: "$$",
    image: "/images/products/product-5.jpg",
    alt: "Soft night light glowing in a nursery",
    affiliateUrl: "#",
  },
  {
    id: "product-6",
    name: "Silicone Bib Trio",
    category: "Feeding",
    description: "Catch-all pockets, easy wipe clean, and adorable little patterns.",
    price: "$",
    image: "/images/products/product-6.jpg",
    alt: "Silicone baby bib with a catch-all pocket",
    affiliateUrl: "#",
  },
  {
    id: "product-7",
    name: "Soft Blocks Set",
    category: "Play",
    description: "Quiet stacking, gentle textures, and endless tiny towers.",
    price: "$$",
    image: "/images/products/product-7.jpg",
    alt: "Wooden building blocks scattered on the floor",
    affiliateUrl: "#",
  },
  {
    id: "product-8",
    name: "Snuggle Sleep Sack",
    category: "Sleep",
    description: "Cozy, safe, and simple to layer for changing nights.",
    price: "$$",
    image: "/images/products/product-8.jpg",
    alt: "Baby sleeping comfortably in a white sleep sack",
    affiliateUrl: "#",
  },
];

export const collaborationOptions = [
  "Sponsored post",
  "Reel",
  "Unboxing",
  "Product review",
  "Giveaway",
  "Affiliate partnership",
  "Something else",
] as const;

export const budgetRanges = [
  "Under $500",
  "$500 to $1,000",
  "$1,000 to $2,500",
  "$2,500 to $5,000",
  "$5,000+",
  "Let's discuss",
] as const;

export const privacySections: PrivacySection[] = [
  {
    heading: "What we collect",
    body: "When you use the contact form, we receive the brand name, contact details, collaboration type, budget range, and message you choose to send. We do not use advertising trackers.",
  },
  {
    heading: "How we use it",
    body: "We use your message only to reply to your inquiry and discuss a possible collaboration. We do not sell contact details, and we never share them with brands or advertisers.",
  },
  {
    heading: "Children's privacy",
    body: "This site is for adults, especially parents and brands. We do not knowingly collect personal information from children, and we never publish a child's full name, date of birth, address, school, or precise location.",
  },
  {
    heading: "Your choices",
    body: "You can ask us to delete the details you sent through the contact form at any time by emailing the business address in the footer. You can also disable cookies in your browser.",
  },
  {
    heading: "Updates",
    body: "We may update this page as the site grows. The version date below tells you when it was last reviewed.",
  },
];

export const disclosureSections: PrivacySection[] = [
  {
    heading: "Sponsored content",
    body: "When a brand sends a product, pays for a post, or invites us to a partnership, the content is labeled clearly as sponsored, paid partnership, or gifted. Our opinions remain our own, and we only work with products we feel comfortable sharing with our community.",
  },
  {
    heading: "Affiliate links",
    body: "Some links on the Favorites page are affiliate links. If you make a purchase through one of them, we may earn a small commission at no extra cost to you. As an Amazon Associate we earn from qualifying purchases.",
  },
  {
    heading: "Honest recommendations",
    body: "Products listed as favorites are items we genuinely use or have researched carefully. A commission never changes how we describe a product, and we will say so when we have not personally used something.",
  },
  {
    heading: "Photos and child safety",
    body: "Photos are chosen with care. We avoid showing identifying details such as a full name, birth date, home address, school, or precise location. Brands should never ask for those details, and we will decline requests that put a child's privacy at risk.",
  },
];

export const legalReviewedOn = "November 2026";

/** Search console verification tokens. Paste the code value only, not the whole meta tag. */
export const verification = {
  google: "",
  bing: "",
  yandex: "",
} as const;

/** Answer-engine friendly questions. These are shown on /faq and added to FAQPage schema. */
export const faqs: { question: string; answer: string }[] = [
  {
    question: `What is ${site.nickname}?`,
    answer: `${site.nickname} is a parent-made baby lifestyle account sharing cozy everyday moments, playful milestones, and baby products the family genuinely uses. It is designed for parents and for brands looking for warm, honest family content.`,
  },
  {
    question: "How can a brand collaborate with this account?",
    answer: "Visit the Contact page and send a short note with your brand name, the format you have in mind, your budget range, and your timeline. We read every message ourselves and reply within 1 to 2 business days with next steps.",
  },
  {
    question: "What collaboration formats are available?",
    answer: "We create sponsored posts, reels, unboxings, product reviews, giveaways, and long-term affiliate partnerships. Each format is shaped around the account's gentle voice and the brand's goals.",
  },
  {
    question: "Where can I see audience and engagement numbers?",
    answer: "The Media Kit page shows follower counts, average likes, average reel views, engagement rate, and broad audience demographics. All numbers come from Instagram Insights and are kept general to protect privacy.",
  },
  {
    question: "Does the account share identifying details about the child?",
    answer: "No. We use a nickname only and never publish a full name, birth date, home address, school, or precise location. Brands are asked not to request those details, and we decline requests that put a child's privacy at risk.",
  },
  {
    question: "Are sponsored posts and affiliate links disclosed?",
    answer: "Yes. Sponsored, paid, and gifted collaborations are clearly labeled, and affiliate links are disclosed on the Favorites page and in the footer. The Disclosure page explains our full policy.",
  },
];

/** Visible, step-by-step collaboration process. Also used for HowTo structured data. */
export const collaborationSteps: { title: string; description: string }[] = [
  { title: "Send a brief", description: "Share your brand, goals, preferred format, budget range, and timing through the Contact page." },
  { title: "Get a tailored proposal", description: "We reply within 1 to 2 business days with an honest proposal, clear pricing, and a simple timeline." },
  { title: "Create together", description: "We shape the content around your brand goals and the account's playful, parent-to-parent voice." },
  { title: "Review and publish", description: "You review the draft, we make agreed changes, and the post goes live with clear disclosure." },
];
