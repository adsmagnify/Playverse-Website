export const siteMeta = {
  name: "Asaiverse",
  title: "Asaiverse | Gaming, Esports & Digital Culture Festival",
  description:
    "Asaiverse is a premier gaming, esports, technology, and digital culture festival by ASAI — where competition, creativity, technology, and entertainment converge.",
  email: "Contact@asaiverse.com",
  logo: "/asaiverse-logo.svg",
  favicon: "/asaiverse-favicon.svg",
  tagline: "esports | creators | cosplay",
  phone: "+91 98711 65194",
  phoneHref: "+919871165194",
  socials: {
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    discord: "https://discord.com/",
    twitter: "https://x.com/",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Zones", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Contact", href: "/contact" },
];

export const aboutContent = {
  heroDescription:
    "A premier gaming, esports, technology, and digital culture festival created by ASAI.",
  intro:
    "Asaiverse is a premier gaming, esports, technology, and digital culture festival designed to bring together gamers, creators, innovators, brands, and fans in one immersive experience. Created by ASAI, Asaiverse serves as a dynamic platform where competition, creativity, technology, and entertainment converge to celebrate the future of interactive culture.",
  body:
    "More than just an event, Asaiverse is a community-driven ecosystem that showcases the evolving world of gaming and digital experiences. From high-stakes esports tournaments and creator meet-and-greets to cutting-edge technology exhibitions, cosplay showcases, indie game demonstrations, live performances, and fan engagement activities, Asaiverse offers something for every enthusiast.",
  closing:
    "Built around the belief that gaming is one of the most influential cultural forces of the modern era, Asaiverse aims to connect passionate communities, empower emerging talent, and provide brands with meaningful opportunities to engage with the next generation of consumers. With dedicated zones for esports, creators, technology, cosplay, indie gaming, food, and live entertainment, Asaiverse transforms a traditional event into a vibrant festival where competition meets innovation and communities come together to create unforgettable experiences.",
  vision:
    "To become India's most iconic gaming and digital culture festival, connecting millions through gaming, technology, creativity, and entertainment.",
  mission:
    "To create a world-class platform that empowers gamers, creators, developers, brands, and communities while driving the growth of the gaming and digital entertainment ecosystem.",
};

export const marqueeItems = [
  "BGMI",
  "VALORANT",
  "FREE FIRE",
  "COSPLAY",
  "CREATORS",
  "TECH EXPO",
  "INDIE GAMES",
  "FOOD FEST",
  "LIVE CONCERT",
  "FAN HUNT",
  "MAIN STAGE",
  "MERCH MARKET",
];

export const stats = [
  { label: "Festival Zones", value: "9", suffix: "" },
  { label: "Integrated Experiences", value: "6", suffix: "" },
  { label: "Esports Titles", value: "3", suffix: "" },
  { label: "Main Stage", value: "1", suffix: "" },
];

export const disciplines = [
  {
    id: "esports",
    title: "Esports Zones",
    tag: "BGMI · Valorant · Free Fire",
    copy: "Professional tournaments, community competitions, live broadcasts, and fan challenges across India's biggest mobile and PC titles.",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "culture",
    title: "Creator & Cosplay",
    tag: "Creators · Cosplay",
    copy: "Meet influencers, showcase costumes, join competitions, and connect with the communities that shape gaming culture.",
    image: "/cosplay-zone.png",
  },
  {
    id: "tech",
    title: "Tech & Indie",
    tag: "Hardware · Startups · Indie",
    copy: "Explore gaming hardware, AI and immersive tech, startup innovations, and unreleased indie titles from emerging studios.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: "entertainment",
    title: "Food & Live Entertainment",
    tag: "Food Fest · Concerts",
    copy: "Multi-cuisine food stalls, community seating, rock performances, celebrity appearances, and grand closing ceremonies.",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
  },
];

export type Experience = {
  slug: string;
  title: string;
  category: string;
  location: string;
  season: string;
  summary: string;
  description: string;
  image: string;
  featured?: boolean;
  attractions?: string[];
};

export const experiences: Experience[] = [
  {
    slug: "bgmi-zone",
    title: "BGMI Zone",
    category: "Esports",
    location: "Festival Arena",
    season: "Asaiverse Festival",
    summary:
      "India's most popular mobile esports battleground — tournaments, fan challenges, and live broadcasts.",
    description:
      "The BGMI Zone serves as the battleground for one of India's most popular mobile esports titles. Featuring professional tournaments, community competitions, fan challenges, and live match broadcasts, this zone attracts both competitive players and spectators. Attendees can witness high-level gameplay, interact with teams, and participate in open tournaments.",
    image: "/BGMI_image.png",
    featured: true,
    attractions: [
      "Professional esports tournaments",
      "Community competitions",
      "Team meet-and-greets",
      "Live commentary and analysis",
      "Fan challenges and giveaways",
    ],
  },
  {
    slug: "valorant-zone",
    title: "Valorant Zone",
    category: "Esports",
    location: "Tactical Arena",
    season: "Asaiverse Festival",
    summary:
      "Tactical shooter arena with competitive matches, creator showdowns, and immersive spectator experiences.",
    description:
      "Dedicated to tactical shooter enthusiasts, the Valorant Zone hosts competitive matches, creator showdowns, and community tournaments. Designed to replicate the excitement of a professional esports arena, the zone offers an immersive experience for players and fans alike.",
    image:
    "/valorant_image.png",  
    // "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1800&q=80",
    featured: true,
    attractions: [
      "Competitive Valorant tournaments",
      "Creator and influencer matches",
      "Team showcases",
      "Tactical gaming workshops",
      "Live spectator arena",
    ],
  },
  {
    slug: "free-fire-zone",
    title: "Free Fire Zone",
    category: "Esports",
    location: "Mobile Arena",
    season: "Asaiverse Festival",
    summary:
      "Fast-paced battle royale tournaments, skill challenges, and community meetups.",
    description:
      "The Free Fire Zone celebrates one of the world's most widely played mobile battle royale games. Players can compete in fast-paced tournaments, participate in skill challenges, and connect with fellow members of the Free Fire community.",
    image: "/free-fire-zone.jpg",
    featured: true,
    attractions: [
      "Battle Royale tournaments",
      "Open participation competitions",
      "Skill-based challenges",
      "Community meetups",
      "Merchandise and rewards",
    ],
  },
  {
    slug: "tech-exhibition-zone",
    title: "Tech Exhibition Zone",
    category: "Technology",
    location: "Innovation Pavilion",
    season: "Asaiverse Festival",
    summary:
      "Gaming hardware, AI, immersive tech, and startup innovations shaping digital experiences.",
    description:
      "The Tech Exhibition Zone showcases innovations shaping the future of gaming and digital experiences. Technology brands, startups, hardware manufacturers, and software companies present their latest products, solutions, and innovations.",
    image:
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1800&q=80",
    featured: true,
    attractions: [
      "Gaming hardware displays",
      "Emerging technology showcases",
      "AI and immersive technology experiences",
      "Startup innovation pavilion",
      "Product demonstrations",
    ],
  },
  {
    slug: "cosplay-zone",
    title: "Cosplay Zone",
    category: "Cosplay",
    location: "Creator Stage",
    season: "Asaiverse Festival",
    summary:
      "Costume competitions, character showcases, judging panels, and fan photo sessions.",
    description:
      "The Cosplay Zone celebrates creativity and fandom culture. Cosplayers, artists, and enthusiasts can showcase their costumes, participate in competitions, and engage with fans through photo sessions and stage appearances.",
    image: "/cosplay-zone.png",
    featured: true,
    attractions: [
      "Cosplay competitions",
      "Character showcases",
      "Professional judging panels",
      "Fan interaction sessions",
      "Photography opportunities",
    ],
  },
  {
    slug: "creators-zone",
    title: "Creators Zone",
    category: "Creators",
    location: "Community Hub",
    season: "Asaiverse Festival",
    summary:
      "Meet gaming influencers, streamers, and creators through live sessions and fan activities.",
    description:
      "The Creators Zone brings together gaming influencers, streamers, content creators, and their communities. Fans can meet their favorite creators, participate in interactive activities, and enjoy exclusive content experiences.",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1800&q=80",
    featured: true,
    attractions: [
      "Creator meet-and-greets",
      "Fan interaction sessions",
      "Live content creation",
      "Creator challenges",
      "Community activities",
    ],
  },
  {
    slug: "food-festival-zone",
    title: "Food Festival Zone",
    category: "Food & Culture",
    location: "Social Hub",
    season: "Asaiverse Festival",
    summary:
      "Multi-cuisine stalls, regional specialties, and a social relaxation hub within the festival.",
    description:
      "The Food Festival Zone offers a diverse culinary experience featuring regional specialties, international cuisine, quick-service outlets, and experiential food stalls. It serves as a social and relaxation hub within the festival.",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1800&q=80",
    attractions: [
      "Multi-cuisine food stalls",
      "Regional food experiences",
      "Beverage stations",
      "Food competitions",
      "Community seating areas",
    ],
  },
  {
    slug: "rock-concert-zone",
    title: "Rock Concert & Entertainment Zone",
    category: "Entertainment",
    location: "Main Stage",
    season: "Asaiverse Festival",
    summary:
      "Live rock performances, music concerts, celebrity appearances, and closing ceremonies.",
    description:
      "Asaiverse extends beyond gaming with live entertainment designed to energize audiences and create memorable experiences. The entertainment zone hosts musical performances, cultural acts, celebrity appearances, and evening headline shows.",
    image:
      // "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1800&q=80",
      "/rock-concert.jpg",
    attractions: [
      "Live rock performances",
      "Music concerts",
      "Celebrity appearances",
      "Cultural performances",
      "Grand closing ceremonies",
    ],
  },
  {
    slug: "indie-gaming-zone",
    title: "Indie Gaming Zone",
    category: "Indie Games",
    location: "Developer Pavilion",
    season: "Asaiverse Festival",
    summary:
      "Unreleased indie titles, developer interactions, and the next generation of gaming talent.",
    description:
      "The Indie Gaming Zone provides a platform for independent developers and emerging studios to showcase innovative games and creative projects. Visitors can experience unreleased titles, interact directly with developers, and discover the next generation of gaming talent.",
    image:
      "https://images.unsplash.com/photo-1511882150382-421056c89033?auto=format&fit=crop&w=1800&q=80",
    attractions: [
      "Indie game showcases",
      "Playtesting opportunities",
      "Developer interactions",
      "Startup gaming studios",
      "Innovation awards",
    ],
  },
];

export const integratedExperiences = [
  {
    title: "Fan Hunt Program",
    copy: "Interactive challenges and missions encouraging attendees to explore every zone while earning rewards, collectibles, and exclusive experiences.",
  },
  {
    title: "Creator Challenges",
    copy: "Competitive and entertainment-focused activities involving creators, professional players, and community participants.",
  },
  {
    title: "Community Tournaments",
    copy: "Open-access competitions allowing visitors to compete and win prizes throughout the event.",
  },
  {
    title: "Brand Experience Activations",
    copy: "Interactive booths and experiential marketing installations from leading gaming, technology, lifestyle, and consumer brands.",
  },
  {
    title: "Merchandise Marketplace",
    copy: "Official merchandise, gaming collectibles, creator merchandise, cosplay accessories, and exclusive Asaiverse products.",
  },
  {
    title: "Main Stage Arena",
    copy: "The central hub for major announcements, award ceremonies, esports finals, creator appearances, and entertainment performances.",
  },
];

export const principlesIntro =
  "Together, these zones and experiences transform Asaiverse into a complete gaming and digital culture festival where competition, creativity, technology, and entertainment exist within a single connected universe.";

export const principles = [
  {
    title: "Our Vision",
    copy: aboutContent.vision,
  },
  {
    title: "Our Mission",
    copy: aboutContent.mission,
  },
  {
    title: "Community First",
    copy: "A community-driven ecosystem that connects passionate gamers, creators, innovators, brands, and fans in one immersive festival experience.",
  },
  {
    title: "One Connected Universe",
    copy: "Dedicated zones for esports, creators, technology, cosplay, indie gaming, food, and live entertainment — all woven into a single festival world.",
  },
];

export const faqs = [
  {
    q: "What is Asaiverse?",
    a: "Asaiverse is a premier gaming, esports, technology, and digital culture festival created by ASAI. It brings together competitive gaming, creator culture, technology exhibitions, cosplay, indie games, food, and live entertainment in one connected experience.",
  },
  {
    q: "What zones can I explore?",
    a: "Nine dedicated zones: BGMI, Valorant, Free Fire, Tech Exhibition, Cosplay, Creators, Food Festival, Rock Concert & Entertainment, and Indie Gaming — plus festival-wide experiences like Fan Hunt, Main Stage, and the Merchandise Marketplace.",
  },
  {
    q: "How do I register as a player?",
    a: "Head to Registration and choose Player. Select BGMI, Valorant, or Free Fire, submit your squad details, and complete payment to confirm your slot.",
  },
  {
    q: "Can cosplayers and sponsors register online?",
    a: "Cosplayers register directly from the Registration page. Brands and sponsors can explore partnership tiers on the Sponsors page.",
  },
  {
    q: "Who created Asaiverse?",
    a: "Asaiverse is created by ASAI as a world-class platform to empower gamers, creators, developers, brands, and communities across India's gaming and digital entertainment ecosystem.",
  },
];

export const heroRecord = {
  line: "First world record",
  lineEnd: "attempt for",
  accent: "esports",
};

export const heroImage =
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=2400&q=80";

export const aboutHeroImage =
  "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=2400&q=80";

export const eventsHeroImage =
  "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=2400&q=80";

export const contactHeroImage =
  "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=2400&q=80";

export const registrationHeroImage =
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=2400&q=80";

export const registrationCategories = [
  {
    id: "visitor",
    title: "Visitor",
    tag: "Fans · Spectators",
    copy: "General festival entry for spectators and guests exploring the experience.",
    href: "/registration/visitor",
    accent: "cyan",
  },
  {
    id: "cosplayer",
    title: "Cosplayer",
    tag: "Stage · Parade · Showcase",
    copy: "Register your character, costume details, and stage requirements in one form.",
    href: "/registration/cosplayer",
    accent: "magenta",
  },
  {
    id: "players",
    title: "Player",
    tag: "BGMI · Valorant · Free Fire",
    copy: "Register for tournament brackets — select your title, submit squad details, and complete payment.",
    href: "/registration/players",
    accent: "lime",
  },
] as const;

export const sponsorSection = {
  badge: "Partners & Brands",
  title: "Sponsor the",
  titleAccent: "festival",
  copy: "Connect with India's next generation of gamers, creators, and fans. Title sponsorship, zone activations, booths, and brand integrations available.",
  tiers: [
    "Title Sponsor",
    "Zone Partner",
    "Category Partner",
    "Exhibition Partner",
  ],
  href: "/sponsors",
};

/* ---------- Sponsors page (source: Asaiverse title sponsorship proposal) ---------- */

// Packed esports arena: crowd facing the stage and big screens (supplied by the client).
export const sponsorsHeroImage = "/sponsors-hero.webp";

export const sponsorContact = {
  label: "Sponsorship desk",
  email: "Gaurav@asaiverse.com",
  phones: [
    { display: "+91 76663 25635", href: "+917666325635" },
    { display: "+91 98113 41770", href: "+919811341770" },
  ],
};

type Accent = "cyan" | "magenta" | "lime";

export type SponsorTier = {
  id: string;
  name: string;
  price: string;
  unit: string;
  tagline: string;
  copy: string;
  accent: Accent;
  includes?: string[];
  chips?: string[];
  options?: { label: string; price: string }[];
};

export const sponsorship = {
  hero: {
    badge: "Sponsorship open · Edition 1",
    description:
      "Asaiverse Edition 1 · Delhi NCR · 27–28 February 2027. Title, zone, category and exhibition partnerships are now open.",
  },
  marquee: [
    "TITLE SPONSOR",
    "ZONE PARTNER",
    "CATEGORY PARTNER",
    "EXHIBITION PARTNER",
    "15,000+ PLAYERS",
    "9 ZONES",
    "LIVE ON YOUTUBE",
    "DELHI NCR",
  ],
  glance: {
    copy: "An ambitious large-scale participation initiative, designed to create a moment that could make history in the Indian gaming ecosystem. Thousands of gamers, two days, one dedicated physical esports platform.",
    stats: [
      { value: "15", suffix: "K+", label: "Target esports players" },
      { value: "5", suffix: "K+", label: "Registrations already received" },
      { value: "30", suffix: "K", label: "Stretch footfall target (approx.)" },
      { value: "9", suffix: "", label: "Themed zones" },
    ],
    record:
      "Proposed world record attempt: 15,000 esports players under one roof. A signature moment for the inaugural Title Sponsor.",
    note: "Proposed attempt only. Record category, format, approval and verification are not yet confirmed. Registrations are not confirmed attendance.",
  },
  market: {
    stats: [
      {
        value: "555M",
        label: "Indians playing",
        copy: "Around 555 million Indians played mobile games in 2025.",
      },
      {
        value: "17%",
        label: "Projected CAGR",
        copy: "Video games market growth, CY2025 to CY2030.",
      },
      {
        value: "$3.2B",
        label: "Market by 2030",
        copy: "Projected size of India's video games market.",
      },
    ],
    source:
      "Source: Lumikai, State of India Interactive Media Report 2025. Estimates; video games market excludes real-money gaming.",
  },
  reach: [
    {
      title: "See",
      copy: "Your product and brand in every zone, on every screen.",
    },
    {
      title: "Experience",
      copy: "Hands-on demos, challenges and sampling inside the festival.",
    },
    {
      title: "Remember",
      copy: "A wider, enhanced reach among the youth, long after the event.",
    },
  ],
  audiences: [
    {
      title: "Esports players",
      tag: "Compete and play",
      copy: "Competitive gamers, teams, college gaming clubs and community participants.",
      fit: "Devices, connectivity, peripherals and performance challenges.",
    },
    {
      title: "Festival visitors",
      tag: "Explore and enjoy",
      copy: "Gaming fans, college students, creators, cosplayers, music and food enthusiasts.",
      fit: "Sampling, fashion, technology and lifestyle activations.",
    },
  ],
  states: [
    "Delhi",
    "Haryana",
    "Punjab",
    "Himachal Pradesh",
    "Rajasthan",
    "Uttar Pradesh",
    "Uttarakhand",
  ],
  tiers: [
    {
      id: "title",
      name: "Title Sponsor",
      price: "₹2 Cr",
      unit: "+ GST",
      tagline: "The face of the festival.",
      copy: "Be the brand behind the world record attempt. The Title Sponsor leads Edition 1, with presence in all nine zones, the main stage and every stream.",
      accent: "lime",
      includes: [
        "Festival naming rights",
        "Presence in all nine zones and the main stage",
        "Product placement and live demos",
        "Streams, content and creators",
        "State-wise data and leads",
        "A verified impact report",
      ],
    },
    {
      id: "zone",
      name: "Zone Partner",
      price: "₹30 Lakh",
      unit: "each + GST",
      tagline: "Own a zone outright.",
      copy: "Owns one of the nine zones: theme, design, branding and activations. One brand per zone, presented under the Title Sponsor.",
      accent: "cyan",
    },
    {
      id: "category",
      name: "Category Partner",
      price: "₹10 Lakh",
      unit: "each + GST",
      tagline: "Exclusive in your category.",
      copy: "One exclusive partner per category:",
      accent: "magenta",
      chips: [
        "Internet",
        "Smartphone",
        "Energy Drink",
        "Snack Bars",
        "Quick Commerce",
        "Gaming Technology",
        "Food Delivery",
        "Digital Payment",
        "Hydration",
        "Mobility",
        "Audio & Wearables",
      ],
    },
    {
      id: "exhibition",
      name: "Exhibition Partner",
      price: "From ₹1 Lakh",
      unit: "+ GST",
      tagline: "A stall on the festival floor.",
      copy: "Showcase products directly to players and visitors.",
      accent: "cyan",
      options: [
        { label: "Tech Exhibition stall", price: "₹3 Lakh" },
        { label: "Brand stall", price: "₹1.5 Lakh / ₹1 Lakh" },
      ],
    },
  ] satisfies SponsorTier[],
  tiersNote:
    "Indicative asks, all plus GST. Final inclusions are confirmed in each partnership agreement.",
  deliverables: [
    {
      title: "Brand visibility",
      items: [
        "Festival naming: “[Your Brand] presents Asaiverse”",
        "Logo on main stage, backdrops and entry",
        "Branding across all nine zones",
        "Signage and wayfinding presence",
      ],
    },
    {
      title: "Tournaments",
      items: [
        "Presenting partner of qualifiers and finals",
        "Brand-named trophy and awards slot",
        "Branded registration page and forms",
        "Winner and team interactions",
      ],
    },
    {
      title: "Live streaming",
      items: [
        "Overlays and sponsor segments on all streams",
        "Caster mentions",
        "Branded highlights and recaps",
        "Reach across Asaiverse channels",
      ],
    },
    {
      title: "On-ground activation",
      items: [
        "Branded demo area and product placement",
        "Interactive challenge and Fan Hunt mission",
        "Sampling or giveaway counters",
        "Creator meet-and-greet tie-in",
      ],
    },
    {
      title: "Digital and content",
      items: [
        "Campaign across Asaiverse social",
        "Creator content featuring your brand",
        "Pre-event teasers and registration drives",
        "Post-event content package",
      ],
    },
    {
      title: "Data and reporting",
      items: [
        "State-wise registration data, consented",
        "Qualified leads",
        "QR footfall and zone engagement",
        "Post-event impact report",
      ],
    },
  ],
  deliverablesNote:
    "Proposed rights and partnership scope are finalised through a focused discussion, aligned with the programme vision and mutually agreed objectives.",
  activations: [
    {
      title: "Smartphones and tech",
      copy: "Hands-on gaming demos, product comparisons and trial registrations.",
    },
    {
      title: "Telecom",
      copy: "Connectivity experience, latency challenge and opt-in offers.",
    },
    {
      title: "FMCG and beverages",
      copy: "Product sampling, challenges and redemption tracking.",
    },
    {
      title: "Lifestyle and fashion",
      copy: "Creator-led merchandise, styling and fan challenges.",
    },
    {
      title: "Fintech and payments",
      copy: "Age-eligible onboarding or payment offers, subject to compliance.",
    },
    {
      title: "Automotive and mobility",
      copy: "Simulators, product displays and qualified interest capture.",
    },
  ],
  live: {
    titles: ["BGMI", "Free Fire", "Valorant"],
    copy: "Every BGMI, Free Fire and Valorant match, from qualifiers to finals, goes out live to audiences across India, with your brand on screen.",
    note: "Sponsor overlays and co-streaming are subject to publisher and platform permissions.",
  },
  measurement: [
    {
      phase: "Before",
      title: "Build the audience",
      items: [
        "Registration campaign live",
        "Teasers and creator content",
        "Online qualifiers streamed",
        "Pre-event audience data",
      ],
    },
    {
      phase: "During",
      title: "Capture every moment",
      items: [
        "QR entry and zone scans",
        "Live streams, viewers and mentions",
        "Activation and demo counts",
        "Social buzz tracked daily",
      ],
    },
    {
      phase: "After",
      title: "Prove the return",
      items: [
        "Impact report with your numbers",
        "Consented, qualified leads",
        "Content library for your channels",
        "Learnings for the next edition",
      ],
    },
  ],
  season: [
    { when: "27–28 Feb 2027", city: "Delhi NCR", region: "North India · Launchpad" },
    { when: "~May 2027", city: "Mumbai", region: "West India" },
    { when: "~Aug 2027", city: "Bengaluru", region: "South India" },
    { when: "~Nov 2027", city: "Kolkata", region: "East & Northeast" },
  ],
  seasonNote:
    "Later cities and dates are indicative and depend on venue availability. The full four-city Season is a separate Title partnership.",
  steps: ["Brief call", "Rights confirmed", "Agreement", "Activation plan"],
  organiser:
    "Organised by ASAI: 25+ years of event experience across exhibitions, consumer festivals and government events, including Auto Expo and PETFED.",
};

export const playerGames = [
  {
    id: "bgmi",
    title: "BGMI",
    format: "Squad · Mobile",
    fee: 400,
  },
  {
    id: "valorant",
    title: "Valorant",
    format: "5v5 · PC",
    fee: 400,
  },
  {
    id: "freefire",
    title: "Free Fire",
    format: "Squad · Mobile",
    fee: 400,
  },
] as const;

export const tickerMatches = [
  { label: "LIVE", value: "BGMI Finals" },
  { label: "NEXT", value: "Valorant Zone" },
  { label: "DROP", value: "Cosplay Stage" },
  { label: "HUB", value: "Creators Zone" },
  { label: "STAGE", value: "Main Arena" },
];
