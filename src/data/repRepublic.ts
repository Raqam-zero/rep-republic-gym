export interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const ASSETS = {
  ceoAvatar: {
    src: "/images/img-01.jpg",
    width: 736,
    height: 780,
    alt: "Alicia J., CEO and ACE-CPT at Rep Republic",
  },
  heroBg: {
    src: "/images/img-02.png",
    width: 1690,
    height: 1028,
    alt: "Fit athlete with short blonde hair at a pull-up bar in Rep Republic gym",
  },
  marquee1: {
    src: "/images/img-03.png",
    width: 1712,
    height: 1324,
    alt: "Two athletes sprinting during a high-energy conditioning session",
  },
  marquee2: {
    src: "/images/img-04.webp",
    width: 2048,
    height: 1365,
    alt: "Boxer in red gloves working the heavy bag in a training session",
  },
  marquee3: {
    src: "/images/img-05.webp",
    width: 1262,
    height: 905,
    alt: "Sunlit Rep Republic gym floor and training studio",
  },
  breakFighter: {
    src: "/images/img-06.webp",
    width: 2048,
    height: 1366,
    alt: "Fighter with wraps in a knee-strike stance against an orange backdrop",
  },
  breakBoxer: {
    src: "/images/img-04.webp",
    width: 2048,
    height: 1365,
    alt: "Boxer in red gloves in a training session with heavy bags",
  },
  breakSled: {
    src: "/images/img-17.webp",
    width: 2048,
    height: 1186,
    alt: "Athlete performing a sled push workout in a dimly lit gym",
  },
  breakHuddle: {
    src: "/images/img-22.webp",
    width: 2048,
    height: 1365,
    alt: "Smiling group of Rep Republic members reaching hands together around the R mark",
  },
  videos: {
    experience: "/videos/video-01.webm",
    faq: "/videos/video-02.mp4",
    preFooter: "/videos/video-03.webm",
  },
} as const;

export interface StatMarqueeItem {
  type: "stat" | "photo";
  value?: string;
  label?: string;
  image?: MediaAsset;
}

export const STATS_MARQUEE_ITEMS: StatMarqueeItem[] = [
  { type: "stat", value: "45+", label: "Certified Coaches" },
  { type: "photo", image: ASSETS.marquee1 },
  { type: "stat", value: "645+", label: "Members Trained" },
  { type: "photo", image: ASSETS.marquee2 },
  { type: "stat", value: "7+", label: "Registered Gyms" },
  { type: "photo", image: ASSETS.marquee3 },
];

export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  description: string;
  meta: string;
  trusted: string;
  theme: "yellow" | "white";
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: "beginner-bootcamp",
    number: "01",
    title: "Beginner Fitness Bootcamp",
    description:
      "Learn proper form, master basics, and build a strong foundation to confidently begin your fitness journey.",
    meta: "4 Weeks · Equipment Provided",
    trusted: "Trusted by 310+ members",
    theme: "yellow",
  },
  {
    id: "strength-conditioning",
    number: "02",
    title: "Strength & Conditioning",
    description:
      "Refine technique, increase strength, and unlock greater power with progressive training built to level you up.",
    meta: "6 Weeks · Equipment Provided",
    trusted: "Trusted by 245+ members",
    theme: "white",
  },
  {
    id: "advanced-training",
    number: "03",
    title: "Advanced Training",
    description:
      "Train like an athlete with focused programming designed to boost speed, strength, and peak performance.",
    meta: "1-on-1 Coaching · Custom Plan",
    trusted: "Trusted by 180+ members",
    theme: "yellow",
  },
  {
    id: "weight-loss",
    number: "04",
    title: "Weight Loss Program",
    description:
      "Burn fat effectively with structured workouts and practical nutrition guidance built for lasting results.",
    meta: "8 Weeks · Nutrition Plan Included",
    trusted: "Trusted by 120+ members",
    theme: "white",
  },
  {
    id: "group-classes",
    number: "05",
    title: "Group Classes",
    description:
      "Join high-energy, coach-led sessions that build strength, endurance, and consistency in a motivating setting.",
    meta: "Daily Classes · All Levels Welcome",
    trusted: "Trusted by 430+ members",
    theme: "yellow",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  variant: "dark" | "yellow";
  iconKey: "assessment" | "goal" | "foundation" | "programming" | "coaching" | "results";
  image: MediaAsset;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Assessment",
    description: "We assess fitness, goals, and movement patterns to set your baseline.",
    variant: "dark",
    iconKey: "assessment",
    image: {
      src: "/images/img-07.jpg",
      width: 1200,
      height: 1500,
      alt: "Athlete running a baseline metabolic assessment on a treadmill",
    },
  },
  {
    number: "02",
    title: "Goal Setting",
    description: "We define clear 30, 60, and 90-day goals with a focused plan.",
    variant: "yellow",
    iconKey: "goal",
    image: {
      src: "/images/img-08.jpg",
      width: 1200,
      height: 731,
      alt: "Coach reviewing 30, 60, and 90-day training milestones with a member",
    },
  },
  {
    number: "03",
    title: "Foundation",
    description: "We teach form, breathing, and core movements for safe training.",
    variant: "dark",
    iconKey: "foundation",
    image: {
      src: "/images/img-09.jpg",
      width: 736,
      height: 920,
      alt: "Coach guiding kettlebell form and posture for safe foundational lifting",
    },
  },
  {
    number: "04",
    title: "Programming",
    description: "We build structured programs with progressive overload for growth.",
    variant: "yellow",
    iconKey: "programming",
    image: {
      src: "/images/img-10.webp",
      width: 2048,
      height: 1316,
      alt: "Coach cueing an overhead barbell squat during structured programming",
    },
  },
  {
    number: "05",
    title: "Coaching",
    description: "We adapt every session in real time to drive better results.",
    variant: "dark",
    iconKey: "coaching",
    image: {
      src: "/images/img-11.jpg",
      width: 681,
      height: 795,
      alt: "Member performing cable flyes with real-time coaching adjustments",
    },
  },
  {
    number: "06",
    title: "Results",
    description: "We track progress, celebrate wins, and raise the next target.",
    variant: "yellow",
    iconKey: "results",
    image: {
      src: "/images/img-12.jpg",
      width: 1200,
      height: 985,
      alt: "Three Rep Republic athletes showcasing strength and conditioning results",
    },
  },
];

export interface GymClub {
  slug: string;
  name: string;
  badge: string;
  badgeIcon: "flagship" | "powerlifting" | "wellness" | "cardio";
  description: string;
  longDescription: string;
  address: string;
  hours: string;
  spotsLeft: string;
  ctaLabel: string;
  image: MediaAsset;
}

export const GYM_CLUBS: GymClub[] = [
  {
    slug: "downtown-hub",
    name: "Downtown Hub",
    badge: "Flagship",
    badgeIcon: "flagship",
    description:
      "State-of-the-art equipment, a full training court, sauna, and a dedicated recovery zone. Our biggest and most complete facility, built for serious members.",
    longDescription:
      "Our biggest, most complete facility. State-of-the-art equipment, a full training court, dedicated recovery zone, sauna, and a coaching team that actually knows your name. Built for members who take their training seriously.",
    address: "110 Rep Republic Blvd, Downtown",
    hours: "Mon – Sun · 5:30am – 10pm",
    spotsLeft: "12 Spots Left",
    ctaLabel: "Train Here",
    image: {
      src: "/images/img-13.webp",
      width: 1276,
      height: 990,
      alt: "Downtown Hub flagship gym interior with wood slat ceiling and floor-to-ceiling windows",
    },
  },
  {
    slug: "westside-arena",
    name: "Westside Arena",
    badge: "Powerlifting",
    badgeIcon: "powerlifting",
    description:
      "Competition-grade platforms, specialty bars, and heavy iron. Purpose-built for powerlifters and strength athletes who want to train in a serious, no-nonsense environment.",
    longDescription:
      "Competition-grade platforms, specialty bars, and heavy iron. No cardio bunnies, no mirrors for selfies. If you're chasing a PR or preparing for a meet, this is the only place you need to be.",
    address: "42 Westside Drive",
    hours: "Mon – Sun · 6:00am – 9:00pm",
    spotsLeft: "4 Spots Left",
    ctaLabel: "Lift Here",
    image: {
      src: "/images/img-14.webp",
      width: 2048,
      height: 1365,
      alt: "Westside Arena industrial powerlifting floor with racks and heavy iron",
    },
  },
  {
    slug: "eastside-studio",
    name: "Eastside Studio",
    badge: "Wellness",
    badgeIcon: "wellness",
    description:
      "Functional training rigs, yoga studios, and daily group fitness classes. A welcoming, high-energy space designed for members who love to move and sweat together.",
    longDescription:
      "Move. Recover. Repeat. Functional training rigs, yoga studios, and daily group fitness classes. Infrared sauna and recovery suites built in. For members who understand that rest is part of the work.",
    address: "18 Eastside Lane",
    hours: "Mon – Sun · 6:00am – 9:00pm",
    spotsLeft: "5 Spots Left",
    ctaLabel: "Join a Class",
    image: {
      src: "/images/img-15.webp",
      width: 2048,
      height: 1448,
      alt: "Eastside Studio wellness and infrared recovery space",
    },
  },
  {
    slug: "northgate-sport-center",
    name: "Northgate Sport Center",
    badge: "Cardio",
    badgeIcon: "cardio",
    description:
      "A full indoor track, a wide cardio floor, and dedicated conditioning space. Perfect for members focused on endurance, speed, and athletic performance.",
    longDescription:
      "Built to Go the Distance. A full indoor track, a wide cardio floor, and dedicated conditioning space. Endurance athletes, sprinters, and anyone who wants to move fast — this one's yours.",
    address: "77 Northgate Avenue",
    hours: "Mon – Sun · 5:30am – 10:00pm",
    spotsLeft: "5 Spots Left",
    ctaLabel: "Start Here",
    image: {
      src: "/images/img-16.webp",
      width: 1712,
      height: 1324,
      alt: "Northgate Sport Center indoor conditioning and cardio floor",
    },
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  city: string;
  tag: string;
  image: MediaAsset;
  align: "left" | "right" | "center";
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "\"From my first session to my first pull-up, every milestone felt like a massive celebration.\"",
    author: "Brittany H.",
    city: "Austin, TX",
    tag: "Beginner Bootcamp • 4 weeks",
    image: {
      src: "/images/img-18.webp",
      width: 1146,
      height: 920,
      alt: "Member boxing during a beginner bootcamp session",
    },
    align: "left",
  },
  {
    id: "t2",
    quote:
      "\"The coaches push you just. I never knew fitness could be this enjoyable.\"",
    author: "Marcus",
    city: "Chicago, IL",
    tag: "Strength & Conditioning",
    image: ASSETS.breakFighter,
    align: "right",
  },
  {
    id: "t3",
    quote:
      "\"This gym changed my life, I lost 30 lbs and gained confidence I didn't know I had.\"",
    author: "Steve J.",
    city: "Houston, TX",
    tag: "Weight Loss Program • 8 weeks",
    image: {
      src: "/images/img-19.jpg",
      width: 500,
      height: 625,
      alt: "Member smiling after a weight loss training session",
    },
    align: "center",
  },
  {
    id: "t4",
    quote:
      "\"The coaches' energy turned my fear of the gym into a full-on obsession with lifting.\"",
    author: "Travis R.",
    city: "Los Angeles, CA",
    tag: "Advanced Training • 1-on-1 Coaching",
    image: {
      src: "/images/img-20.jpg",
      width: 1199,
      height: 1809,
      alt: "Athlete lifting during 1-on-1 advanced training",
    },
    align: "left",
  },
  {
    id: "t5",
    quote:
      "\"From my first session to my first pull-up, every milestone felt like a massive celebration.\"",
    author: "Brittany H.",
    city: "Austin, TX",
    tag: "Strength & Conditioning • 12 weeks",
    image: {
      src: "/images/img-21.jpg",
      width: 1920,
      height: 1280,
      alt: "Member training strength and conditioning at Rep Republic",
    },
    align: "right",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Do I need any fitness experience to join?",
    answer:
      "Not at all! We welcome complete beginners. Our Beginner Fitness Bootcamp is designed for people with zero experience. Your coach guides you through everything from day one.",
  },
  {
    id: "faq-2",
    question: "What should I bring to my first session?",
    answer:
      "Just comfortable workout clothes, athletic shoes, a water bottle, and a towel. We provide all equipment needed during training.",
  },
  {
    id: "faq-3",
    question: "Are programs safe for kids and teens?",
    answer:
      "Absolutely. Our Kids & Teens Camp is led by certified youth coaches trained in age-appropriate programming. All sessions are fully supervised.",
  },
  {
    id: "faq-4",
    question: "Can I book personal training sessions?",
    answer:
      "Yes! We offer 1-on-1 personal training as part of our Advanced Performance program or as standalone sessions. Get in touch to book yours.",
  },
  {
    id: "faq-5",
    question: "How do I become a member of the club?",
    answer:
      "Simply head to our Contact page, fill out the form, and one of our team members will reach out within 24 hours to get you set up. You can also walk into any of our locations during opening hours and we'll get you started on the spot.",
  },
  {
    id: "faq-6",
    question: "Can I do Group Classes and personal training at the same time?",
    answer:
      "Absolutely, and we encourage it. Many of our members combine 2 to 3 Group Classes per week with 1 personal training session for an incredibly well-rounded approach to their fitness.",
  },
  {
    id: "faq-7",
    question: "Is there a joining fee or initiation cost?",
    answer:
      "We keep it simple, no hidden fees, no surprises. There's a one-time enrollment fee of $49 which covers your initial fitness assessment, goal-setting session, and your Rep Republic welcome kit.",
  },
  {
    id: "faq-8",
    question: "Do you offer month-to-month or only annual contracts?",
    answer:
      "We offer both. Our month-to-month membership gives you full flexibility, while our annual plan saves you up to 20%.",
  },
];

export interface BlogPost {
  number: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  excerpt: string;
  body: string[];
  image: MediaAsset;
  homeCardHeight?: number;
}

export const HOME_BLOGS: BlogPost[] = [
  {
    number: "005",
    slug: "group-vs-personal-training",
    title: "Group vs Personal Training",
    category: "Training",
    year: "© 2026",
    excerpt:
      "How to decide between the electric energy of coach-led group classes and the laser precision of 1-on-1 personal training — or combine both.",
    body: [
      "Choosing how you train matters just as much as showing up. Group classes thrive on shared momentum: when everyone on the floor pushes through the final interval together, your perceived effort drops and consistency climbs.",
      "Personal training strips away guesswork. Every rep, rest interval, and progression block is calibrated to your anatomy, injury history, and 90-day target.",
      "Most Rep Republic members find their sweet spot in a hybrid cadence: two to three high-output group sessions each week paired with one 1-on-1 coaching session to dial in barbell mechanics and progressive overload.",
    ],
    image: {
      src: "/images/img-23.webp",
      width: 2048,
      height: 1365,
      alt: "Group of athletes huddling before a training session",
    },
    homeCardHeight: 238,
  },
  {
    number: "006",
    slug: "protein-for-muscle-growth",
    title: "Protein for muscle Growth",
    category: "Nutrition",
    year: "© 2026",
    excerpt:
      "Practical daily protein targets, meal timing, and recovery habits that turn heavy training sessions into lasting lean muscle.",
    body: [
      "Heavy training is the spark, not the construction crew. Without adequate amino acids in circulation, your muscles cannot remodel stronger than before.",
      "Aim for 0.7 to 1.0 grams of protein per pound of target bodyweight, distributed across 3 to 4 meals so each serving crosses the leucine threshold for muscle protein synthesis.",
      "Keep it sustainable: lean meats, eggs, Greek yogurt, tofu, and a clean post-session shake make hitting your numbers effortless even on your busiest days.",
    ],
    image: {
      src: "/images/img-24.jpg",
      width: 1920,
      height: 1280,
      alt: "Strength athlete squatting a heavy barbell in a dimly lit gym",
    },
    homeCardHeight: 298,
  },
  {
    number: "007",
    slug: "strength-vs-cardio",
    title: "Strength vs Cardio",
    category: "Training",
    year: "© 2026",
    excerpt:
      "Why the strongest athletes never treat lifting and conditioning as opposites — and how to sequence both in the same week.",
    body: [
      "Strength builds the engine block; aerobic and anaerobic conditioning expand the fuel tank. Neglecting either leaves performance and longevity on the table.",
      "If your primary goal is strength, lead with compound lifts while your nervous system is fresh and place Zone 2 or sled conditioning at the end of the session or on alternate days.",
      "At Rep Republic, our Strength & Conditioning track pairs progressive barbell blocks with structured metabolic finishers so you move faster, recover quicker, and lift heavier.",
    ],
    image: {
      src: "/images/img-25.jpg",
      width: 1920,
      height: 1080,
      alt: "Athletes training high-intensity conditioning under warm red studio lights",
    },
    homeCardHeight: 382,
  },
  {
    number: "008",
    slug: "how-to-start-gymming",
    title: "How to start Gym?",
    category: "Training",
    year: "© 2026",
    excerpt:
      "A zero-intimidation roadmap for your first 30 days on the floor: baseline assessment, core movement patterns, and sustainable habits.",
    body: [
      "Walking onto a training floor for the first time can feel overwhelming — which is why we built our Floor to Form onboarding around clarity, not chaos.",
      "Start with three 45-minute sessions per week focusing on six foundational patterns: squat, hinge, push, pull, carry, and core bracing. Master tempo and breathing before chasing heavy plates.",
      "Every Rep Republic beginner starts with a 1-on-1 movement assessment and a clear 30, 60, and 90-day roadmap so you always know what comes next.",
    ],
    image: {
      src: "/images/img-26.webp",
      width: 2048,
      height: 1462,
      alt: "Athlete performing an overhead barbell lift under the gym clock",
    },
    homeCardHeight: 462,
  },
];

export const ALL_BLOGS: BlogPost[] = [
  {
    number: "001",
    slug: "iron-form",
    title: "Iron Form",
    category: "Training",
    year: "© 2026",
    excerpt: "Why immaculate mechanics unlock heavier lifts, healthier joints, and faster progress.",
    body: [
      "Form is not about perfectionism — it is about leverage, tension, and longevity. When your brace is locked and your bar path is stacked, every pound goes straight into the target musculature.",
      "Film one working set per week, slow down your eccentric tempo, and listen to your coach's cues before adding another plate.",
    ],
    image: ASSETS.marquee2,
  },
  {
    number: "002",
    slug: "fuel-the-machine",
    title: "Fuel The Machine",
    category: "Nutrition",
    year: "© 2026",
    excerpt: "Pre-workout carbohydrates, hydration, and electrolytes for peak output.",
    body: [
      "Under-fueling before a high-output session is the fastest way to stall your strength numbers. Pair easily digestible carbs with sodium and water 60 minutes before stepping on the floor.",
    ],
    image: ASSETS.breakFighter,
  },
  {
    number: "003",
    slug: "built-by-rep-fam",
    title: "Built by Rep Fam",
    category: "Community",
    year: "© 2025",
    excerpt: "Inside the culture that turns solo workouts into lifelong accountability.",
    body: [
      "Equipment is everywhere. A room full of people who notice when you show up and celebrate your first pull-up is rare. That is the Rep Republic difference.",
    ],
    image: ASSETS.breakHuddle,
  },
  {
    number: "004",
    slug: "recovery-is-training",
    title: "Recovery Is Training",
    category: "Wellness",
    year: "© 2025",
    excerpt: "Sleep, infrared sauna, and mobility work as non-negotiable performance multipliers.",
    body: [
      "You don't grow during the workout — you grow while recovering from it. Seven to eight hours of quality sleep, deliberate down-regulation, and sauna sessions keep your nervous system primed.",
    ],
    image: GYM_CLUBS[2].image,
  },
  ...HOME_BLOGS,
  {
    number: "009",
    slug: "show-up-and-stay",
    title: "Show Up And Stay",
    category: "Mindset",
    year: "© 2026",
    excerpt: "The psychology of discipline when motivation fades.",
    body: [
      "Motivation gets you through week one. Systems, coaching accountability, and a training environment you genuinely look forward to carry you through year five.",
    ],
    image: ASSETS.breakSled,
  },
];

export const SUBPAGE_ASSETS = {
  aboutHero: {
    src: "/images/sub-01.webp",
    width: 1600,
    height: 960,
    alt: "Two Rep Republic athletes sprinting across a vibrant red-orange backdrop",
  },
  clubsHeroLeft: {
    src: "/images/sub-17.webp",
    width: 1260,
    height: 1600,
    alt: "Athlete performing an overhead barbell squat in Rep Republic training hall",
  },
  clubsHeroRight: {
    src: "/images/sub-18.jpg",
    width: 1200,
    height: 1500,
    alt: "Rep Republic architectural club lounge with warm illuminated ceiling panels",
  },
  clubsBreak: {
    src: "/images/sub-19.webp",
    width: 1316,
    height: 920,
    alt: "Athletes training inside Rep Republic facility",
  },
  blogHero: {
    src: "/images/sub-24.webp",
    width: 1600,
    height: 1094,
    alt: "Athlete focused between sets in a dimly lit Rep Republic gym",
  },
  blogArticleBreak: {
    src: "/images/sub-22.webp",
    width: 1418,
    height: 1600,
    alt: "Barbell strength training in Rep Republic studio",
  },
  contactHero: {
    src: "/images/sub-23.webp",
    width: 1600,
    height: 926,
    alt: "Coach cheering on an athlete holding an overhead barbell",
  },
  aboutMidBreak: {
    src: "/images/sub-07.webp",
    width: 1600,
    height: 939,
    alt: "Bodybuilder resting on a gym bench with a dumbbell nearby",
  },
  aboutBottomBreak: {
    src: "/images/sub-16.jpg",
    width: 1600,
    height: 1067,
    alt: "Male boxer in red gloves training with a heavy punching bag",
  },
  contactBottomBreak: {
    src: "/images/sub-24.webp",
    width: 1600,
    height: 1094,
    alt: "Smiling group of Rep Republic members stacking hands in unity",
  },
} as const;

export const COACHES = [
  {
    name: "Sierra Collins",
    specialty: "Programs Coordinator",
    image: {
      src: "/images/sub-02.jpg",
      width: 536,
      height: 823,
      alt: "Sierra Collins — Programs Coordinator",
    },
  },
  {
    name: "Priya Nair",
    specialty: "Yoga & Recovery",
    image: {
      src: "/images/sub-03.jpg",
      width: 864,
      height: 1080,
      alt: "Priya Nair — Yoga & Recovery Coach",
    },
  },
  {
    name: "Derek Hall",
    specialty: "HIIT & Conditioning",
    image: {
      src: "/images/sub-04.jpg",
      width: 736,
      height: 1051,
      alt: "Derek Hall — HIIT & Conditioning Coach",
    },
  },
  {
    name: "Riley Holt",
    specialty: "NASM Youth",
    image: {
      src: "/images/sub-05.jpg",
      width: 932,
      height: 1237,
      alt: "Riley Holt — NASM Youth Coach",
    },
  },
  {
    name: "Jake Morrison",
    specialty: "Strength & Powerlifting",
    image: {
      src: "/images/sub-06.jpg",
      width: 956,
      height: 1208,
      alt: "Jake Morrison — Strength & Powerlifting Coach",
    },
  },
];

export const MOMENTS_GALLERY: (MediaAsset & { rotate: string })[] = [
  { src: "/images/sub-08.jpg", width: 736, height: 1051, alt: "Athlete overhead stretch in Rep Republic studio", rotate: "-3deg" },
  { src: "/images/sub-09.jpg", width: 1200, height: 1479, alt: "Battle ropes conditioning workout", rotate: "2deg" },
  { src: "/images/sub-10.jpg", width: 736, height: 1067, alt: "Boxer warming up on the floor", rotate: "-2deg" },
  { src: "/images/sub-11.jpg", width: 736, height: 920, alt: "Sled push conditioning sprint", rotate: "3deg" },
  { src: "/images/sub-12.jpg", width: 736, height: 1104, alt: "Dumbbell goblet squat in sunlit studio", rotate: "-2.5deg" },
  { src: "/images/sub-13.webp", width: 1067, height: 1600, alt: "Heavy bag boxing rounds", rotate: "2deg" },
  { src: "/images/sub-14.jpg", width: 736, height: 920, alt: "Partner mobility and warm-up session", rotate: "-2deg" },
  { src: "/images/sub-15.jpg", width: 1920, height: 1282, alt: "Post-workout community stretch in golden light", rotate: "2.5deg" },
  { src: "/images/sub-07.webp", width: 1600, height: 939, alt: "Turf sled drive conditioning", rotate: "-1.5deg" },
];
