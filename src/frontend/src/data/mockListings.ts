import type { Listing } from "../types";

export const mockListings: Listing[] = [
  {
    id: 1,
    title: "Intro to Algorithms Textbook",
    image_url:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
      "https://images.unsplash.com/photo-1589998059171-988d887df646?w=800&q=80",
      "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=800&q=80",
    ],
    price: 25,
    description:
      "CLRS 3rd Edition, minimal highlights. Perfect for DSA prep. All chapters intact, binding tight.",
    branch_tag: "CSE",
    seller_verified: true,
    condition_badge: "Sparkling",
    seller_name: "Janhan Marrin",
    seller_avatar: "https://i.pravatar.cc/150?img=11",
    seller_rating: 4.9,
    category: "Textbooks",
    created_at: "2026-05-08",
    seller_reviews: [
      {
        reviewer: "Priya K.",
        rating: 5,
        comment: "Super fast delivery, book was pristine!",
        avatar: "https://i.pravatar.cc/150?img=20",
      },
      {
        reviewer: "Arjun S.",
        rating: 5,
        comment: "Exactly as described. Recommended seller.",
        avatar: "https://i.pravatar.cc/150?img=21",
      },
    ],
  },
  {
    id: 2,
    title: "Dell XPS 13 Laptop",
    image_url:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
      "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80",
    ],
    price: 650,
    description:
      "Core i7 12th Gen, 16GB RAM, 512GB SSD. Minor chassis scratch. Battery holds 6hrs.",
    branch_tag: "ENTC",
    seller_verified: true,
    condition_badge: "Well-Loved",
    seller_name: "Danny Ranth",
    seller_avatar: "https://i.pravatar.cc/150?img=32",
    seller_rating: 4.7,
    category: "Electronics",
    created_at: "2026-05-09",
    seller_reviews: [
      {
        reviewer: "Kavin T.",
        rating: 4,
        comment: "Great deal, laptop works perfectly!",
        avatar: "https://i.pravatar.cc/150?img=22",
      },
      {
        reviewer: "Riya M.",
        rating: 5,
        comment: "Honest description, smooth transaction.",
        avatar: "https://i.pravatar.cc/150?img=23",
      },
    ],
  },
  {
    id: 3,
    title: "Engineering Drawing Kit",
    image_url:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
      "https://images.unsplash.com/photo-1464618663641-bbdd760ae84a?w=800&q=80",
    ],
    price: 15,
    description:
      "Full drafting set — T-square, compass, set squares. Used for 2 semesters.",
    branch_tag: "ENTC",
    seller_verified: false,
    condition_badge: "Battle-Scarred",
    seller_name: "Rom B. Rah",
    seller_avatar: "https://i.pravatar.cc/150?img=45",
    seller_rating: 4.9,
    category: "Lab Gear",
    created_at: "2026-05-07",
    seller_reviews: [
      {
        reviewer: "Shan K.",
        rating: 5,
        comment: "All tools present, good for the price.",
        avatar: "https://i.pravatar.cc/150?img=24",
      },
    ],
  },
  {
    id: 4,
    title: "Raspberry Pi 4 Model B (4GB)",
    image_url:
      "https://images.unsplash.com/photo-1601524909162-ae8725290836?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1601524909162-ae8725290836?w=800&q=80",
      "https://images.unsplash.com/photo-1618410320928-25228d811631?w=800&q=80",
    ],
    price: 45,
    description:
      "Comes with official power supply and 32GB SD card preloaded with Raspbian.",
    branch_tag: "ENTC",
    seller_verified: true,
    condition_badge: "Sparkling",
    seller_name: "Coriial Santh",
    seller_avatar: "https://i.pravatar.cc/150?img=55",
    seller_rating: 4.0,
    category: "Electronics",
    created_at: "2026-05-10",
    seller_reviews: [
      {
        reviewer: "Dev P.",
        rating: 4,
        comment: "Works perfectly out of the box!",
        avatar: "https://i.pravatar.cc/150?img=25",
      },
      {
        reviewer: "Aisha R.",
        rating: 4,
        comment: "Good condition, as described.",
        avatar: "https://i.pravatar.cc/150?img=26",
      },
    ],
  },
  {
    id: 5,
    title: "Machine Learning — Tom Mitchell",
    image_url:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
      "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=80",
    ],
    price: 30,
    description:
      "Classic ML textbook. Annotated first 5 chapters with pencil. Great for AI&ML core.",
    branch_tag: "AI&ML",
    seller_verified: true,
    condition_badge: "Well-Loved",
    seller_name: "Preethi Nair",
    seller_avatar: "https://i.pravatar.cc/150?img=47",
    seller_rating: 4.8,
    category: "Textbooks",
    created_at: "2026-05-06",
    seller_reviews: [
      {
        reviewer: "Mihir D.",
        rating: 5,
        comment: "Annotations are actually helpful!",
        avatar: "https://i.pravatar.cc/150?img=27",
      },
    ],
  },
  {
    id: 6,
    title: "TensorFlow Deep Learning Notebook",
    image_url:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
    ],
    price: 12,
    description:
      "Spiral notebook filled with TF2.0 code examples and architecture diagrams.",
    branch_tag: "AI&ML",
    seller_verified: false,
    condition_badge: "Well-Loved",
    seller_name: "Lena Voss",
    seller_avatar: "https://i.pravatar.cc/150?img=49",
    seller_rating: 3.8,
    category: "Notes",
    created_at: "2026-05-05",
    seller_reviews: [
      {
        reviewer: "Omar H.",
        rating: 4,
        comment: "Good reference material.",
        avatar: "https://i.pravatar.cc/150?img=28",
      },
    ],
  },
  {
    id: 7,
    title: "Sony WH-1000XM5 Headphones",
    image_url:
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    ],
    price: 180,
    description:
      "Industry-leading ANC. Minor ear-pad wear. Comes with original case and USB-C cable.",
    branch_tag: "CSE",
    seller_verified: true,
    condition_badge: "Well-Loved",
    seller_name: "Tariq Al-Hassan",
    seller_avatar: "https://i.pravatar.cc/150?img=60",
    seller_rating: 4.6,
    category: "Electronics",
    created_at: "2026-05-11",
    seller_reviews: [
      {
        reviewer: "Sana B.",
        rating: 5,
        comment: "Noise cancellation still amazing!",
        avatar: "https://i.pravatar.cc/150?img=29",
      },
      {
        reviewer: "Jai K.",
        rating: 4,
        comment: "Works great, packaging was neat.",
        avatar: "https://i.pravatar.cc/150?img=30",
      },
    ],
  },
  {
    id: 8,
    title: "Operating Systems: 3 Easy Pieces",
    image_url:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
      "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=800&q=80",
    ],
    price: 18,
    description:
      "OSTEP physical print. Near mint condition. Zero highlights, no writing inside.",
    branch_tag: "CSE",
    seller_verified: true,
    condition_badge: "Sparkling",
    seller_name: "Nadia Osei",
    seller_avatar: "https://i.pravatar.cc/150?img=41",
    seller_rating: 5.0,
    category: "Textbooks",
    created_at: "2026-05-10",
    seller_reviews: [
      {
        reviewer: "Ethan W.",
        rating: 5,
        comment: "Exactly as advertised — pristine!",
        avatar: "https://i.pravatar.cc/150?img=31",
      },
    ],
  },
  {
    id: 9,
    title: "Arduino Mega 2560 Starter Kit",
    image_url:
      "https://images.unsplash.com/photo-1581092921461-39b9d08a9b21?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092921461-39b9d08a9b21?w=800&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    ],
    price: 35,
    description:
      "Full kit with breadboard, jumpers, sensors, LEDs. Used for Embedded Systems lab.",
    branch_tag: "ENTC",
    seller_verified: false,
    condition_badge: "Battle-Scarred",
    seller_name: "Felix Brauer",
    seller_avatar: "https://i.pravatar.cc/150?img=52",
    seller_rating: 3.5,
    category: "Lab Gear",
    created_at: "2026-05-04",
    seller_reviews: [
      {
        reviewer: "Olu A.",
        rating: 3,
        comment: "A few jumpers missing but board works fine.",
        avatar: "https://i.pravatar.cc/150?img=33",
      },
    ],
  },
  {
    id: 10,
    title: "Python Data Science Handbook",
    image_url:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80",
    ],
    price: 22,
    description:
      "Jake VanderPlas edition. Covers NumPy, Pandas, Matplotlib, Scikit-Learn.",
    branch_tag: "AI&ML",
    seller_verified: true,
    condition_badge: "Sparkling",
    seller_name: "Keiko Tanaka",
    seller_avatar: "https://i.pravatar.cc/150?img=44",
    seller_rating: 4.9,
    category: "Textbooks",
    created_at: "2026-05-09",
    seller_reviews: [
      {
        reviewer: "Nia F.",
        rating: 5,
        comment: "Perfect condition, great seller!",
        avatar: "https://i.pravatar.cc/150?img=34",
      },
    ],
  },
  {
    id: 11,
    title: "Network+ Certification Guide",
    image_url:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    ],
    price: 20,
    description:
      "CompTIA Network+ N10-008 study guide. Practice exams included.",
    branch_tag: "IT",
    seller_verified: true,
    condition_badge: "Well-Loved",
    seller_name: "Marcus Bell",
    seller_avatar: "https://i.pravatar.cc/150?img=59",
    seller_rating: 4.3,
    category: "Textbooks",
    created_at: "2026-05-08",
    seller_reviews: [
      {
        reviewer: "Sofia C.",
        rating: 4,
        comment: "Helped me pass on first attempt!",
        avatar: "https://i.pravatar.cc/150?img=35",
      },
    ],
  },
  {
    id: 12,
    title: "USB-C Hub 7-in-1",
    image_url:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&q=80",
    ],
    price: 28,
    description:
      "HDMI 4K, 3×USB-A, SD card, PD 100W. Works flawlessly on MacBook and Windows.",
    branch_tag: "IT",
    seller_verified: false,
    condition_badge: "Sparkling",
    seller_name: "Ayasha Patel",
    seller_avatar: "https://i.pravatar.cc/150?img=48",
    seller_rating: 4.2,
    category: "Electronics",
    created_at: "2026-05-11",
    seller_reviews: [
      {
        reviewer: "Bran L.",
        rating: 4,
        comment: "HDMI works great, good build quality.",
        avatar: "https://i.pravatar.cc/150?img=36",
      },
    ],
  },
  {
    id: 13,
    title: "Digital Logic Design — Morris Mano",
    image_url:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80",
    ],
    price: 14,
    description:
      "5th edition. Some chapter markings in pen. Solid coverage of combinational circuits.",
    branch_tag: "ENTC",
    seller_verified: true,
    condition_badge: "Battle-Scarred",
    seller_name: "Ifeoma Eze",
    seller_avatar: "https://i.pravatar.cc/150?img=57",
    seller_rating: 4.1,
    category: "Textbooks",
    created_at: "2026-05-03",
    seller_reviews: [
      {
        reviewer: "Kwame O.",
        rating: 4,
        comment: "Content is all there, good deal.",
        avatar: "https://i.pravatar.cc/150?img=37",
      },
    ],
  },
  {
    id: 14,
    title: "Cloud Computing: AWS Essentials",
    image_url:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    ],
    price: 32,
    description:
      "AWS Certified Solutions Architect prep book. Clean copy, 2024 edition.",
    branch_tag: "IT",
    seller_verified: true,
    condition_badge: "Sparkling",
    seller_name: "Hana Mwangi",
    seller_avatar: "https://i.pravatar.cc/150?img=46",
    seller_rating: 4.7,
    category: "Textbooks",
    created_at: "2026-05-10",
    seller_reviews: [
      {
        reviewer: "Leo T.",
        rating: 5,
        comment: "Exactly what I needed. Fast meetup!",
        avatar: "https://i.pravatar.cc/150?img=38",
      },
    ],
  },
  {
    id: 15,
    title: "NLP: Speech and Language Processing",
    image_url:
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80",
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80",
    ],
    price: 38,
    description:
      "Jurafsky & Martin 3rd Ed. Draft print. Used for NLP elective — full semester notes inside.",
    branch_tag: "AI&ML",
    seller_verified: false,
    condition_badge: "Well-Loved",
    seller_name: "Zara Okafor",
    seller_avatar: "https://i.pravatar.cc/150?img=53",
    seller_rating: 4.4,
    category: "Textbooks",
    created_at: "2026-05-07",
    seller_reviews: [
      {
        reviewer: "Rohan M.",
        rating: 4,
        comment: "Notes inside are a bonus resource!",
        avatar: "https://i.pravatar.cc/150?img=39",
      },
    ],
  },
];

// chat state: listing IDs where the current user has initiated a chat with the seller
export const chatState: Record<number, boolean> = {
  2: true,
  7: true,
  11: true,
};

export const topSellers = [
  {
    name: "Janhan Marrin",
    avatar: "https://i.pravatar.cc/150?img=11",
    verified: true,
    rating: 4.9,
  },
  {
    name: "Danny Ranth",
    avatar: "https://i.pravatar.cc/150?img=32",
    verified: true,
    rating: 4.7,
  },
  {
    name: "Rom B. Rah",
    avatar: "https://i.pravatar.cc/150?img=45",
    verified: true,
    rating: 4.9,
  },
];

export const categories = [
  "Textbooks",
  "Electronics",
  "Lab Gear",
  "Forms",
  "Notes",
  "Etc...",
];

export const recentActivity = [
  {
    id: 1,
    action: "Lately listed item",
    time: "May 11, ago",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=80&q=60",
  },
  {
    id: 2,
    action: "Recent purchased",
    time: "May 11, ago",
    image:
      "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=80&q=60",
  },
  {
    id: 3,
    action: "Recent purchased",
    time: "May 11, ago",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=80&q=60",
  },
];

// Pre-filled form mock data for Quick Sell AI simulation
export const quickSellMockData = {
  isbn: "978-0-262-04630-5",
  title: "Introduction to Algorithms (CLRS)",
  description:
    "Third edition of the classic algorithms textbook by Cormen, Leiserson, Rivest, Stein.",
  price: 25,
  branch_tag: "CSE" as const,
  condition_badge: "Sparkling" as const,
};
