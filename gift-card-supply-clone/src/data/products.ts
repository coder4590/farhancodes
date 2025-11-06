export type GiftCardCategory =
  | "Gaming"
  | "Streaming"
  | "Retail"
  | "Mobile"
  | "Software"
  | "Food & Delivery";

export interface GiftCardTier {
  id: string;
  label: string;
  value: number;
  price: number;
  isPopular?: boolean;
  savingsLabel?: string;
  sku: string;
}

export interface GiftCardFaq {
  question: string;
  answer: string[];
}

export interface GiftCardProduct {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  longDescription: string[];
  category: GiftCardCategory;
  region: string;
  deliveryEstimate: string;
  availability: string;
  supportInfo: string;
  heroTagline: string;
  trustBadges: string[];
  rating: number;
  reviewCount: number;
  tiers: GiftCardTier[];
  highlights: string[];
  howToRedeem: string[];
  helpfulHints: string[];
  faqs: GiftCardFaq[];
  cardBackground: string;
  accentColor: string;
  brandGlyph: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

export const giftCardProducts: GiftCardProduct[] = [
  {
    id: "amazon-us",
    slug: "amazon-us-gift-card",
    name: "Amazon Gift Card (US)",
    subtitle: "Instant Email Delivery",
    shortDescription:
      "Send or redeem Amazon US digital gift cards instantly for millions of products with 24/7 automated delivery.",
    longDescription: [
      "Unlock the full Amazon catalog in seconds with instant digital delivery straight to your inbox.",
      "Choose from flexible denominations and let recipients redeem their balance toward devices, essentials, and more on Amazon.com.",
    ],
    category: "Retail",
    region: "United States",
    deliveryEstimate: "Delivered within 5 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Live email support 7 days a week",
    heroTagline: "Get the most trusted Amazon codes with automatic delivery and verified sourcing.",
    trustBadges: ["Instant digital delivery", "Verified Amazon codes", "No expiration"],
    rating: 4.9,
    reviewCount: 2489,
    tiers: [
      {
        id: "amazon-us-10",
        label: "$10",
        value: 10,
        price: 10.49,
        sku: "AMZ-US-10",
      },
      {
        id: "amazon-us-25",
        label: "$25",
        value: 25,
        price: 25.69,
        sku: "AMZ-US-25",
        isPopular: true,
      },
      {
        id: "amazon-us-50",
        label: "$50",
        value: 50,
        price: 50.99,
        sku: "AMZ-US-50",
      },
      {
        id: "amazon-us-100",
        label: "$100",
        value: 100,
        price: 100.49,
        sku: "AMZ-US-100",
        savingsLabel: "Save 2%",
      },
    ],
    highlights: [
      "Spend on millions of items at Amazon.com",
      "Trusted US region codes",
      "Email delivery 24/7",
      "Redeemable toward Prime memberships",
    ],
    howToRedeem: [
      "Sign in to your Amazon.com account",
      "Go to 'Gift Cards' and choose 'Redeem a Gift Card'",
      "Enter the 14-character claim code",
      "Your balance is applied instantly",
    ],
    helpfulHints: [
      "These codes work on Amazon.com (United States) accounts only.",
      "Amazon balances never expire and compound across cards.",
      "Subject to Amazon's terms of service for digital codes.",
    ],
    faqs: [
      {
        question: "Can I schedule delivery for later?",
        answer: [
          "Absolutely. Place your order as usual and forward the code whenever you are ready.",
        ],
      },
      {
        question: "Are there activation fees?",
        answer: ["No fees. You pay the amount shown and redeem the full face value."],
      },
    ],
    cardBackground:
      "linear-gradient(135deg, #232f3e 0%, #131921 55%, #febd69 100%)",
    accentColor: "#febd69",
    brandGlyph: "Amazon",
    seo: {
      title: "Amazon US Gift Card Instant Delivery | MyGiftCardSupply Clone",
      description:
        "Buy Amazon US digital gift cards with instant email delivery. Trusted codes, flexible amounts, and 24/7 support.",
      keywords: [
        "Amazon gift card",
        "Amazon code instant",
        "Amazon digital gift card",
        "Amazon US gift certificate",
      ],
    },
  },
  {
    id: "itunes-us",
    slug: "apple-itunes-us-gift-card",
    name: "Apple iTunes Gift Card (US)",
    subtitle: "Apple Services Balance",
    shortDescription:
      "Top up your Apple ID for apps, music, iCloud storage, and subscriptions with instant email delivery.",
    longDescription: [
      "Redeem instantly on the App Store, Apple Music, TV+, Arcade, and iCloud storage plans.",
      "Codes are guaranteed for the US region and activate on Apple accounts in seconds.",
    ],
    category: "Mobile",
    region: "United States",
    deliveryEstimate: "Delivered within 2 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Team verifies each code before delivery",
    heroTagline: "Secure Apple credit without leaving your couch.",
    trustBadges: ["Instant email", "US verified", "Works for Apple One"],
    rating: 4.9,
    reviewCount: 1824,
    tiers: [
      {
        id: "itunes-us-15",
        label: "$15",
        value: 15,
        price: 15.79,
        sku: "APPL-US-15",
      },
      {
        id: "itunes-us-25",
        label: "$25",
        value: 25,
        price: 25.99,
        sku: "APPL-US-25",
        isPopular: true,
      },
      {
        id: "itunes-us-50",
        label: "$50",
        value: 50,
        price: 50.99,
        sku: "APPL-US-50",
      },
      {
        id: "itunes-us-100",
        label: "$100",
        value: 100,
        price: 100.99,
        sku: "APPL-US-100",
        savingsLabel: "Bonus credit",
      },
    ],
    highlights: [
      "Instantly redeem on iOS, macOS, or tvOS",
      "Works for music, apps, games, and subscriptions",
      "Support helps with region or redemption questions",
      "No expiration dates",
    ],
    howToRedeem: [
      "Open the App Store, iTunes, or Settings app",
      "Tap your profile, then 'Redeem Gift Card or Code'",
      "Enter the 16-digit code or scan the QR",
      "Your Apple ID balance updates immediately",
    ],
    helpfulHints: [
      "Works with US accounts only.",
      "Can be used toward Apple One bundle plans.",
      "Combine multiple codes for larger balances.",
    ],
    faqs: [
      {
        question: "Can I gift this to someone else?",
        answer: [
          "Yes—forward the email or print the code. The recipient redeems on their iPhone or Mac.",
        ],
      },
      {
        question: "Does the balance expire?",
        answer: ["Apple ID balances never expire once redeemed."],
      },
    ],
    cardBackground:
      "linear-gradient(135deg, #fa7268 0%, #f74882 40%, #af52de 100%)",
    accentColor: "#ffffff",
    brandGlyph: "",
    seo: {
      title: "Apple iTunes US Gift Card Online | Instant Delivery",
      description:
        "Buy Apple iTunes US digital gift cards in seconds and top up apps, games, and subscriptions instantly.",
      keywords: ["iTunes gift card", "Apple ID credit", "Apple US code"],
    },
  },
  {
    id: "playstation-plus",
    slug: "playstation-plus-membership",
    name: "PlayStation Store Gift Card",
    subtitle: "Works for PS4 & PS5",
    shortDescription:
      "Reload your PlayStation balance for games, DLCs, and subscriptions with official US digital codes.",
    longDescription: [
      "Secure PlayStation Store credit to unlock games, DLCs, and add-ons instantly.",
      "Perfect for gifting or topping up your wallet for the latest releases.",
    ],
    category: "Gaming",
    region: "United States",
    deliveryEstimate: "Delivered within 90 seconds",
    availability: "In Stock • Digital Code",
    supportInfo: "Includes redemption walkthrough if you need it",
    heroTagline: "Fuel your next gaming session with instant PS Store balance.",
    trustBadges: ["Official US codes", "Use on PS4 & PS5", "Instant email"],
    rating: 4.8,
    reviewCount: 1362,
    tiers: [
      {
        id: "ps-10",
        label: "$10",
        value: 10,
        price: 10.99,
        sku: "PSN-US-10",
      },
      {
        id: "ps-25",
        label: "$25",
        value: 25,
        price: 26.19,
        sku: "PSN-US-25",
      },
      {
        id: "ps-50",
        label: "$50",
        value: 50,
        price: 52.49,
        sku: "PSN-US-50",
        isPopular: true,
      },
      {
        id: "ps-100",
        label: "$100",
        value: 100,
        price: 103.49,
        sku: "PSN-US-100",
        savingsLabel: "Player favorite",
      },
    ],
    highlights: [
      "Buy games, movies, and add-ons instantly",
      "Works for PlayStation Plus subscriptions",
      "Compatible with PS4, PS5, and web store",
      "No service fees",
    ],
    howToRedeem: [
      "On your console, open the PlayStation Store",
      "Scroll to the ellipsis and choose 'Redeem Codes'",
      "Enter the 12-digit voucher",
      "Funds are applied to your wallet",
    ],
    helpfulHints: [
      "US codes redeem on US PlayStation Network accounts.",
      "You can stack codes to extend subscriptions.",
      "Balance can fund pre-orders instantly.",
    ],
    faqs: [
      {
        question: "Can I gift PS Plus to a friend?",
        answer: ["Yes. Purchase a code and forward the email to your friend—they redeem on their own account."],
      },
      {
        question: "Will the code expire?",
        answer: ["PlayStation Store codes do not expire once activated."],
      },
    ],
    cardBackground:
      "linear-gradient(150deg, #003087 0%, #0a4dba 60%, #33a1ff 100%)",
    accentColor: "#ffc83d",
    brandGlyph: "PS",
    seo: {
      title: "PlayStation Store Digital Codes | Instant Wallet Top-Up",
      description:
        "Buy PlayStation Store gift cards with instant email delivery. Works for PS4, PS5, and PS Plus memberships.",
      keywords: ["PlayStation gift card", "PS Store code", "PS Plus digital"],
    },
  },
  {
    id: "xbox-live",
    slug: "xbox-live-gift-card",
    name: "Xbox Live Gift Card",
    subtitle: "Microsoft Digital Code",
    shortDescription:
      "Redeem Xbox gift cards to buy games, add-ons, and subscriptions across console and PC in seconds.",
    longDescription: [
      "Instantly add funds to your Xbox or Microsoft account to unlock games, DLC, and more.",
      "Codes are region-matched, guaranteed working, and supported 24/7.",
    ],
    category: "Gaming",
    region: "United States",
    deliveryEstimate: "Delivered within 3 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Guided setup for Xbox, Windows, or web",
    heroTagline: "Upgrade your Xbox experience without waiting for store hours.",
    trustBadges: ["Genuine Microsoft codes", "Works on console & PC", "Fast delivery"],
    rating: 4.9,
    reviewCount: 1196,
    tiers: [
      {
        id: "xbox-15",
        label: "$15",
        value: 15,
        price: 15.99,
        sku: "XBX-US-15",
      },
      {
        id: "xbox-25",
        label: "$25",
        value: 25,
        price: 26.49,
        sku: "XBX-US-25",
        isPopular: true,
      },
      {
        id: "xbox-50",
        label: "$50",
        value: 50,
        price: 52.29,
        sku: "XBX-US-50",
      },
      {
        id: "xbox-100",
        label: "$100",
        value: 100,
        price: 103.99,
        sku: "XBX-US-100",
        savingsLabel: "Bonus reward points",
      },
    ],
    highlights: [
      "Buy Xbox and Microsoft Store content instantly",
      "Works for Game Pass and Ultimate upgrades",
      "Redeemable on console, PC, or web",
      "No hidden fees or taxes",
    ],
    howToRedeem: [
      "Press the Xbox button to open the guide",
      "Select Store > Redeem",
      "Enter your 25-character code",
      "Funds appear on your account immediately",
    ],
    helpfulHints: [
      "Use on US region accounts only.",
      "Game Pass Ultimate can be extended by stacking codes.",
      "Works seamlessly with Microsoft Store on Windows.",
    ],
    faqs: [
      {
        question: "Does this code work for Game Pass?",
        answer: ["Yes—add funds to cover your Game Pass subscription renewal or buy add-ons."],
      },
      {
        question: "Can I combine with other cards?",
        answer: ["Absolutely. Your Xbox wallet balance stacks without limits."],
      },
    ],
    cardBackground:
      "linear-gradient(145deg, #107c10 0%, #1abc1a 55%, #7cfc7c 100%)",
    accentColor: "#ffffff",
    brandGlyph: "XBOX",
    seo: {
      title: "Xbox Live Digital Gift Cards | MyGiftCardSupply Clone",
      description:
        "Purchase Xbox Live digital codes online with rapid email delivery and secure checkout.",
      keywords: ["Xbox gift card", "Xbox code instant", "Microsoft wallet"],
    },
  },
  {
    id: "nintendo-eshop",
    slug: "nintendo-eshop-card",
    name: "Nintendo eShop Gift Card",
    subtitle: "Switch • Wii U • 3DS",
    shortDescription:
      "Load your Nintendo eShop wallet for Switch, 3DS, or Wii U with verified US region codes.",
    longDescription: [
      "Download first-party Nintendo classics or indie hits fast with instant eShop credit.",
      "Perfect for gifting to Switch owners and Nintendo fans worldwide.",
    ],
    category: "Gaming",
    region: "United States",
    deliveryEstimate: "Delivered within 60 seconds",
    availability: "In Stock • Digital Code",
    supportInfo: "Friendly help if you need it",
    heroTagline: "Jump into new adventures on Nintendo eShop instantly.",
    trustBadges: ["Official Nintendo codes", "Switch compatible", "Email in minutes"],
    rating: 4.9,
    reviewCount: 984,
    tiers: [
      {
        id: "nintendo-10",
        label: "$10",
        value: 10,
        price: 10.99,
        sku: "NTDO-US-10",
      },
      {
        id: "nintendo-20",
        label: "$20",
        value: 20,
        price: 21.29,
        sku: "NTDO-US-20",
        isPopular: true,
      },
      {
        id: "nintendo-35",
        label: "$35",
        value: 35,
        price: 36.49,
        sku: "NTDO-US-35",
      },
      {
        id: "nintendo-50",
        label: "$50",
        value: 50,
        price: 51.99,
        sku: "NTDO-US-50",
        savingsLabel: "Fan favorite",
      },
    ],
    highlights: [
      "Redeem on Nintendo Switch, 3DS, or Wii U",
      "Instant delivery for last-minute gifts",
      "Works with US region accounts",
      "No taxes or service fees",
    ],
    howToRedeem: [
      "On your Switch, open the Nintendo eShop",
      "Select 'Enter Code' on the left sidebar",
      "Input the 16-character voucher",
      "Funds are added immediately",
    ],
    helpfulHints: [
      "You can redeem via the Nintendo website if traveling.",
      "Digital codes can be gifted—just forward the email.",
      "Balance can be used for Nintendo Switch Online.",
    ],
    faqs: [
      {
        question: "Is this region locked?",
        answer: ["Yes, these codes are for US-region Nintendo accounts."],
      },
      {
        question: "Can I split the balance across devices?",
        answer: ["Once redeemed, the balance follows your Nintendo profile everywhere."],
      },
    ],
    cardBackground:
      "linear-gradient(160deg, #e60012 0%, #ff3535 55%, #ff8a80 100%)",
    accentColor: "#ffffff",
    brandGlyph: "Nintendo",
    seo: {
      title: "Nintendo eShop Digital Codes | Instant Switch Credit",
      description:
        "Buy Nintendo eShop gift cards online and receive instant email delivery for Switch and Nintendo accounts.",
      keywords: ["Nintendo gift card", "Switch eShop code", "Nintendo digital"],
    },
  },
  {
    id: "steam-wallet",
    slug: "steam-wallet-code",
    name: "Steam Wallet Code",
    subtitle: "Global PC Gaming",
    shortDescription:
      "Grab Steam Wallet codes to redeem across the entire PC gaming marketplace with lightning-fast delivery.",
    longDescription: [
      "Bring AAA releases, indie hits, and DLCs within reach instantly with verified Steam Wallet codes.",
      "Codes activate worldwide on supported regions and stack for larger balances.",
    ],
    category: "Gaming",
    region: "Global",
    deliveryEstimate: "Delivered within 30 seconds",
    availability: "In Stock • Digital Code",
    supportInfo: "24/7 human support",
    heroTagline: "Upgrade your Steam library without waiting.",
    trustBadges: ["Compatible worldwide", "Instant email", "Official Valve partner"],
    rating: 4.9,
    reviewCount: 2056,
    tiers: [
      {
        id: "steam-10",
        label: "$10",
        value: 10,
        price: 10.99,
        sku: "STM-GLB-10",
      },
      {
        id: "steam-20",
        label: "$20",
        value: 20,
        price: 21.29,
        sku: "STM-GLB-20",
        isPopular: true,
      },
      {
        id: "steam-50",
        label: "$50",
        value: 50,
        price: 52.79,
        sku: "STM-GLB-50",
        savingsLabel: "Top seller",
      },
      {
        id: "steam-100",
        label: "$100",
        value: 100,
        price: 104.99,
        sku: "STM-GLB-100",
      },
    ],
    highlights: [
      "Spend on games, DLCs, and hardware",
      "Works worldwide on compatible regions",
      "Instant digital delivery",
      "Perfect gift for any PC gamer",
    ],
    howToRedeem: [
      "Open Steam on desktop or web",
      "Navigate to 'Games' > 'Redeem a Steam Wallet Code'",
      "Enter the digital code",
      "Balance is applied to your Steam Wallet",
    ],
    helpfulHints: [
      "Steam may apply currency conversion at redemption.",
      "All sales are final once a code is delivered.",
      "Combine codes for large purchases like Steam Deck.",
    ],
    faqs: [
      {
        question: "Do I need a VPN?",
        answer: ["No. Codes are delivered in USD and redeem on any Steam region that supports USD wallets."],
      },
      {
        question: "Can I refund the code?",
        answer: ["Digital codes are non-refundable once delivered, per Valve policy."],
      },
    ],
    cardBackground:
      "linear-gradient(150deg, #102a43 0%, #1c3d5a 50%, #0b7285 100%)",
    accentColor: "#98c1d9",
    brandGlyph: "Steam",
    seo: {
      title: "Steam Wallet Codes Online | Instant Email Delivery",
      description:
        "Buy Steam Wallet codes and top up your gaming balance instantly. Global activation and 24/7 delivery.",
      keywords: ["Steam wallet", "Steam code", "Steam gift card"],
    },
  },
  {
    id: "roblox",
    slug: "roblox-game-card",
    name: "Roblox Game Card",
    subtitle: "Robux & Premium",
    shortDescription:
      "Redeem Roblox digital cards for Robux or Premium membership perks instantly.",
    longDescription: [
      "Give your Roblox player the currency they need for avatar items, experiences, and Premium perks.",
      "Codes are delivered within minutes and include step-by-step redemption instructions.",
    ],
    category: "Gaming",
    region: "Global",
    deliveryEstimate: "Delivered within 1 minute",
    availability: "In Stock • Digital Code",
    supportInfo: "Friendly instructions included",
    heroTagline: "Boost your Robux in a flash.",
    trustBadges: ["Works worldwide", "Perfect for gifting", "Official Roblox partner"],
    rating: 4.8,
    reviewCount: 764,
    tiers: [
      {
        id: "roblox-10",
        label: "$10",
        value: 10,
        price: 10.59,
        sku: "RBX-GLB-10",
      },
      {
        id: "roblox-25",
        label: "$25",
        value: 25,
        price: 25.99,
        sku: "RBX-GLB-25",
        isPopular: true,
      },
      {
        id: "roblox-50",
        label: "$50",
        value: 50,
        price: 51.99,
        sku: "RBX-GLB-50",
      },
    ],
    highlights: [
      "Redeem for Robux or Premium",
      "Instant delivery and instructions",
      "Use on accounts worldwide",
      "Makes gifting easy",
    ],
    howToRedeem: [
      "Log into Robloxs website",
      "Go to 'Redeem Roblox Code' page",
      "Enter the pin and submit",
      "Choose Robux or Premium redemption",
    ],
    helpfulHints: [
      "Roblox may request your billing address for verification.",
      "Premium subscriptions can be stacked by scheduling renewals.",
    ],
    faqs: [
      {
        question: "Can I redeem on mobile?",
        answer: ["Yes—open Roblox.com on a mobile browser and redeem from there."],
      },
      {
        question: "Does this include bonus items?",
        answer: ["Some cards include a virtual item. We will email details if included."],
      },
    ],
    cardBackground:
      "linear-gradient(145deg, #111111 0%, #2d2d2d 50%, #ff3434 100%)",
    accentColor: "#ffffff",
    brandGlyph: "R",
    seo: {
      title: "Roblox Digital Game Cards | Instant Robux Codes",
      description:
        "Buy Roblox digital cards to redeem Robux or Premium in minutes. Instant email delivery guaranteed.",
      keywords: ["Roblox gift card", "Robux code", "Roblox digital"],
    },
  },
  {
    id: "google-play",
    slug: "google-play-gift-code",
    name: "Google Play Gift Card",
    subtitle: "Apps • Games • Movies",
    shortDescription:
      "Reload your Google Play balance for apps, games, movies, and subscriptions instantly with guaranteed US codes.",
    longDescription: [
      "Top up your Google Play wallet for Android apps, games, movies, ebooks, and more.",
      "Codes work with US-region Google accounts and redeem within seconds.",
    ],
    category: "Mobile",
    region: "United States",
    deliveryEstimate: "Delivered within 2 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Support team online daily",
    heroTagline: "Keep your Google Play balance ready for anything.",
    trustBadges: ["Instant delivery", "US verified", "Use across Android"],
    rating: 4.9,
    reviewCount: 1547,
    tiers: [
      {
        id: "google-10",
        label: "$10",
        value: 10,
        price: 10.39,
        sku: "GGL-US-10",
      },
      {
        id: "google-25",
        label: "$25",
        value: 25,
        price: 25.29,
        sku: "GGL-US-25",
        isPopular: true,
      },
      {
        id: "google-50",
        label: "$50",
        value: 50,
        price: 50.59,
        sku: "GGL-US-50",
      },
      {
        id: "google-100",
        label: "$100",
        value: 100,
        price: 99.99,
        sku: "GGL-US-100",
        savingsLabel: "Save 1%",
      },
    ],
    highlights: [
      "Use for apps, movies, books, and subscriptions",
      "No credit card required",
      "Codes never expire",
      "Redeem across Android and Chrome devices",
    ],
    howToRedeem: [
      "Open the Google Play app",
      "Tap your profile > Payments & subscriptions",
      "Choose 'Redeem code'",
      "Paste the code and confirm",
    ],
    helpfulHints: [
      "Works on US Google accounts only.",
      "Can fund Google Play Pass with recurring billing.",
      "Gift the code by forwarding the delivery email.",
    ],
    faqs: [
      {
        question: "Can I redeem internationally?",
        answer: ["You need a US Google account profile. Travel users can create one with a US payment profile."],
      },
      {
        question: "Is tax included?",
        answer: ["Google may apply taxes when you spend the balance, according to local laws."],
      },
    ],
    cardBackground:
      "linear-gradient(140deg, #0f9d58 0%, #4285f4 50%, #f4b400 100%)",
    accentColor: "#ffffff",
    brandGlyph: "Google",
    seo: {
      title: "Google Play Gift Codes | Instant US Delivery",
      description:
        "Buy Google Play gift cards with instant email delivery. Works for Android apps, games, and subscriptions.",
      keywords: ["Google Play gift", "Android code", "Play Store top up"],
    },
  },
  {
    id: "netflix",
    slug: "netflix-gift-card",
    name: "Netflix Gift Card",
    subtitle: "Stream Instantly",
    shortDescription:
      "Cover your Netflix plan or gift a subscription with secure digital delivery in under five minutes.",
    longDescription: [
      "Prepay Netflix streaming for yourself or a friend with flexible denominations.",
      "Instant digital codes arrive securely and keep your plan ad-free.",
    ],
    category: "Streaming",
    region: "United States",
    deliveryEstimate: "Delivered within 4 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Email support every day",
    heroTagline: "Binge-worthy entertainment without credit cards.",
    trustBadges: ["Instant code", "Works for new & existing members", "No fees"],
    rating: 4.8,
    reviewCount: 1110,
    tiers: [
      {
        id: "netflix-30",
        label: "$30",
        value: 30,
        price: 30.79,
        sku: "NFLX-US-30",
      },
      {
        id: "netflix-60",
        label: "$60",
        value: 60,
        price: 61.49,
        sku: "NFLX-US-60",
        isPopular: true,
      },
      {
        id: "netflix-100",
        label: "$100",
        value: 100,
        price: 102.49,
        sku: "NFLX-US-100",
        savingsLabel: "Great for gifting",
      },
    ],
    highlights: [
      "Works for any Netflix streaming plan",
      "Perfect for gifting without sharing payment details",
      "Codes never expire",
      "Applies to US Netflix accounts",
    ],
    howToRedeem: [
      "Visit netflix.com/redeem",
      "Enter the digital code",
      "Sign in or create a Netflix account",
      "The balance automatically applies to your next bill",
    ],
    helpfulHints: [
      "Only valid on US Netflix accounts.",
      "Great for students or shared households.",
    ],
    faqs: [
      {
        question: "Can I combine with my current payment method?",
        answer: ["Yes, the gift balance will be used before your card is charged again."],
      },
      {
        question: "Does it work for ad-free plans?",
        answer: ["Yes—your balance covers any plan cost."],
      },
    ],
    cardBackground:
      "linear-gradient(140deg, #0b0b0b 0%, #1c1c1c 50%, #e50914 100%)",
    accentColor: "#e50914",
    brandGlyph: "N",
    seo: {
      title: "Netflix Digital Gift Cards | Instant Email Delivery",
      description:
        "Buy Netflix gift cards online to prepay your streaming plan. Instant digital delivery and secure checkout.",
      keywords: ["Netflix card", "Netflix code", "Netflix subscription gift"],
    },
  },
  {
    id: "hulu",
    slug: "hulu-gift-card",
    name: "Hulu Gift Card",
    subtitle: "TV & Live Sports",
    shortDescription:
      "Unlock Hulu streaming plans or Live TV bundles with safe digital delivery.",
    longDescription: [
      "Gift an entire season of Hulu favorites or cover your Live TV bundle effortlessly.",
      "Redeem instantly and enjoy Hulu without needing a credit card.",
    ],
    category: "Streaming",
    region: "United States",
    deliveryEstimate: "Delivered within 5 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Friendly support for redemption questions",
    heroTagline: "Stream on Hulu, your way, instantly.",
    trustBadges: ["Works for existing accounts", "Instant delivery", "Flexible plans"],
    rating: 4.7,
    reviewCount: 592,
    tiers: [
      {
        id: "hulu-25",
        label: "$25",
        value: 25,
        price: 25.89,
        sku: "HULU-US-25",
      },
      {
        id: "hulu-50",
        label: "$50",
        value: 50,
        price: 51.29,
        sku: "HULU-US-50",
        isPopular: true,
      },
      {
        id: "hulu-100",
        label: "$100",
        value: 100,
        price: 102.29,
        sku: "HULU-US-100",
      },
    ],
    highlights: [
      "Redeem for Hulu or Hulu + Live TV",
      "No credit card needed",
      "Instant email delivery",
      "Great for sharing your favorite shows",
    ],
    howToRedeem: [
      "Visit hulu.com/start/gifting",
      "Log in or create an account",
      "Enter the code during setup",
      "Balance is applied to your Hulu plan",
    ],
    helpfulHints: [
      "Cards cannot be used with Disney Bundle directly.",
      "Unused balance carries over each billing cycle.",
    ],
    faqs: [
      {
        question: "Does it work with Live TV?",
        answer: ["Yes—gift balance can pay any Hulu plan including Live TV."],
      },
      {
        question: "Can I stack multiple cards?",
        answer: ["Feel free to redeem multiple codes; the balance accumulates."],
      },
    ],
    cardBackground:
      "linear-gradient(150deg, #032d29 0%, #0cb383 60%, #19d28a 100%)",
    accentColor: "#19d28a",
    brandGlyph: "hulu",
    seo: {
      title: "Hulu Gift Cards Online | Fast Digital Codes",
      description:
        "Purchase Hulu gift cards digitally and get instant codes to keep streaming TV and live sports.",
      keywords: ["Hulu gift card", "Hulu code", "Hulu live TV"],
    },
  },
  {
    id: "spotify",
    slug: "spotify-premium-code",
    name: "Spotify Premium Gift Card",
    subtitle: "Music Without Interruptions",
    shortDescription:
      "Keep the music going with Spotify Premium credit and get instant email delivery.",
    longDescription: [
      "Redeem Spotify gift codes to enjoy ad-free music, downloads, and high-quality streaming.",
      "Perfect for gifting or keeping your subscription active while controlling your budget.",
    ],
    category: "Streaming",
    region: "United States",
    deliveryEstimate: "Delivered within 3 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Music experts on standby",
    heroTagline: "Play millions of tracks with zero interruptions.",
    trustBadges: ["Instant code", "Works for Premium", "No fees"],
    rating: 4.8,
    reviewCount: 842,
    tiers: [
      {
        id: "spotify-30",
        label: "$30",
        value: 30,
        price: 30.59,
        sku: "SPTF-US-30",
      },
      {
        id: "spotify-60",
        label: "$60",
        value: 60,
        price: 60.99,
        sku: "SPTF-US-60",
        isPopular: true,
      },
      {
        id: "spotify-99",
        label: "$99",
        value: 99,
        price: 100.49,
        sku: "SPTF-US-99",
      },
    ],
    highlights: [
      "Prepay Spotify Premium",
      "Works for Individual and Duo plans",
      "Instant email delivery",
      "Balance never expires",
    ],
    howToRedeem: [
      "Visit spotify.com/redeem",
      "Log into your account",
      "Enter the digital code",
      "Premium time is added immediately",
    ],
    helpfulHints: [
      "Not valid for student discounted plans.",
      "Balance cannot be applied to family plans purchased through partners.",
    ],
    faqs: [
      {
        question: "Can I gift this internationally?",
        answer: ["Codes are valid for US Spotify accounts only."],
      },
      {
        question: "What happens after the balance ends?",
        answer: ["Your plan reverts to Free unless you add more balance or a payment method."],
      },
    ],
    cardBackground:
      "linear-gradient(145deg, #191414 0%, #1db954 65%, #1ed760 100%)",
    accentColor: "#1ed760",
    brandGlyph: "Spotify",
    seo: {
      title: "Spotify Premium Digital Codes | Instant Delivery",
      description:
        "Buy Spotify Premium gift cards and receive instant codes to keep listening ad-free.",
      keywords: ["Spotify code", "Spotify gift card", "Spotify Premium"],
    },
  },
  {
    id: "uber-eats",
    slug: "uber-eats-gift-card",
    name: "Uber Eats Gift Card",
    subtitle: "Food Delivery Credit",
    shortDescription:
      "Treat friends or yourself to delivery from top restaurants with an instant Uber Eats balance.",
    longDescription: [
      "Keep cravings satisfied with Uber Eats credit you can send in minutes.",
      "Use the balance for food, groceries, and convenience items without leaving home.",
    ],
    category: "Food & Delivery",
    region: "United States",
    deliveryEstimate: "Delivered within 5 minutes",
    availability: "In Stock • Digital Code",
    supportInfo: "Delivery help when you need it",
    heroTagline: "Dinner is on the way, faster than ever.",
    trustBadges: ["Instant code", "Send as a gift", "Works nationwide"],
    rating: 4.7,
    reviewCount: 421,
    tiers: [
      {
        id: "ubereats-25",
        label: "$25",
        value: 25,
        price: 25.39,
        sku: "UBER-US-25",
      },
      {
        id: "ubereats-50",
        label: "$50",
        value: 50,
        price: 50.69,
        sku: "UBER-US-50",
        isPopular: true,
      },
      {
        id: "ubereats-100",
        label: "$100",
        value: 100,
        price: 100.99,
        sku: "UBER-US-100",
        savingsLabel: "Perfect for gifting",
      },
    ],
    highlights: [
      "Works in the Uber Eats app across the US",
      "Use for food, groceries, and convenience",
      "Send instantly to family and friends",
      "No service fees",
    ],
    howToRedeem: [
      "Open the Uber or Uber Eats app",
      "Tap Account > Wallet",
      "Select 'Add payment method' > 'Gift card'",
      "Enter the code to apply credit",
    ],
    helpfulHints: [
      "Works on Uber rides too once added to Wallet.",
      "Balance never expires but is non-refundable.",
    ],
    faqs: [
      {
        question: "Can I split payment with another card?",
        answer: ["Yes—Uber Eats will use your gift balance first, then your backup payment method."],
      },
      {
        question: "Is gratuity included?",
        answer: ["Tips are optional and can be covered by the same balance."],
      },
    ],
    cardBackground:
      "linear-gradient(150deg, #0c0c0c 0%, #2b2b2b 40%, #06c167 100%)",
    accentColor: "#06c167",
    brandGlyph: "Uber",
    seo: {
      title: "Uber Eats Digital Gift Cards | Instant Delivery",
      description:
        "Buy Uber Eats gift cards online and receive fast digital codes for food delivery credit.",
      keywords: ["Uber Eats gift", "Uber Eats code", "Food delivery card"],
    },
  },
  {
    id: "visa-digital",
    slug: "virtual-visa-gift-card",
    name: "Virtual Visa Gift Card",
    subtitle: "Universal Digital Spend",
    shortDescription:
      "Give flexible spending power with a secure virtual Visa card redeemable online anywhere Visa is accepted.",
    longDescription: [
      "Provide instant spending power for shopping, subscriptions, or travel bookings.",
      "Virtual Visa cards are emailed instantly with activation instructions and zero monthly fees.",
    ],
    category: "Retail",
    region: "United States",
    deliveryEstimate: "Delivered within 10 minutes",
    availability: "In Stock • Digital Card",
    supportInfo: "Live activation support",
    heroTagline: "Gift limitless choice with a virtual Visa.",
    trustBadges: ["Secure delivery", "No monthly fees", "Spend anywhere online"],
    rating: 4.6,
    reviewCount: 273,
    tiers: [
      {
        id: "visa-50",
        label: "$50",
        value: 50,
        price: 52.99,
        sku: "VISA-US-50",
      },
      {
        id: "visa-100",
        label: "$100",
        value: 100,
        price: 104.49,
        sku: "VISA-US-100",
        isPopular: true,
      },
      {
        id: "visa-200",
        label: "$200",
        value: 200,
        price: 207.99,
        sku: "VISA-US-200",
      },
      {
        id: "visa-500",
        label: "$500",
        value: 500,
        price: 517.99,
        sku: "VISA-US-500",
        savingsLabel: "Low servicing fee",
      },
    ],
    highlights: [
      "Spend anywhere Visa is accepted online",
      "Secure delivery with activation link",
      "Customize the recipient name",
      "No monthly fees or expiration",
    ],
    howToRedeem: [
      "Follow the secure activation link",
      "Enter the gift code and verification details",
      "Receive your virtual Visa number",
      "Use at checkout with billing address provided",
    ],
    helpfulHints: [
      "Works for US-based online stores.",
      "Use the exact billing address provided upon activation.",
      "Card supports subscriptions and one-time payments.",
    ],
    faqs: [
      {
        question: "Can I use it in-store?",
        answer: ["Virtual cards are optimized for online purchases and some phone orders."],
      },
      {
        question: "Are there fees?",
        answer: ["No monthly fees. The purchase price reflects card issuing costs."],
      },
    ],
    cardBackground:
      "linear-gradient(140deg, #1f2937 0%, #111827 55%, #4b5563 100%)",
    accentColor: "#60a5fa",
    brandGlyph: "Visa",
    seo: {
      title: "Virtual Visa Gift Card | Instant Digital Delivery",
      description:
        "Send a virtual Visa gift card with immediate activation and zero monthly fees. Spend anywhere online.",
      keywords: ["virtual visa", "digital visa gift", "online visa card"],
    },
  },
];

export const featuredProductIds = [
  "amazon-us",
  "playstation-plus",
  "steam-wallet",
  "netflix",
];

export const heroSpotlightIds = ["amazon-us", "playstation-plus", "google-play"];

export const categoryOrder: GiftCardCategory[] = [
  "Retail",
  "Gaming",
  "Streaming",
  "Mobile",
  "Food & Delivery",
  "Software",
];

export const giftCardMap = new Map(
  giftCardProducts.map((product) => [product.slug, product] as const)
);

export function getProductBySlug(slug: string): GiftCardProduct | undefined {
  return giftCardMap.get(slug);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function getCategoryProducts(category: GiftCardCategory) {
  return giftCardProducts.filter((product) => product.category === category);
}

export const supportiveTestimonials = [
  {
    name: "James T.",
    location: "Los Angeles, CA",
    quote:
      "Codes delivered in under a minute! I've switched all my digital gift card orders to this store.",
    productIds: ["steam-wallet", "playstation-plus"],
  },
  {
    name: "Melissa R.",
    location: "Austin, TX",
    quote:
      "Customer support helped me redeem a card at midnight. Outstanding experience from start to finish.",
    productIds: ["amazon-us"],
  },
  {
    name: "Khalid S.",
    location: "Dubai, UAE",
    quote:
      "Needed US codes while traveling—delivery was instant and the instructions were crystal clear.",
    productIds: ["itunes-us", "google-play"],
  },
];

export const trustSignals = [
  {
    title: "Instant Digital Delivery",
    description: "Most codes arrive within 60 seconds—perfect for last-minute gifts.",
    icon: "zap",
  },
  {
    title: "Genuine Codes, Guaranteed",
    description:
      "Every code is sourced directly from authorized distributors and verified before it reaches you.",
    icon: "shield",
  },
  {
    title: "Global Customers",
    description: "Serving over 180 countries with region-specific guidance and support.",
    icon: "globe",
  },
  {
    title: "5-Star Support",
    description: "Experts on duty 7 days a week to help with redemption and account questions.",
    icon: "headset",
  },
];

export const promoHighlights = [
  {
    eyebrow: "Featured Deal",
    title: "Earn bonus credit on Amazon bundles",
    description:
      "Order $100 or more in Amazon cards and automatically unlock an extra $5 courtesy balance.",
    cta: "Shop Amazon offers",
    href: "/products/amazon-us-gift-card",
  },
  {
    eyebrow: "Weekend Spotlight",
    title: "PlayStation wallet refills",
    description:
      "Limited-time pricing on $50 and $100 PlayStation Store cards. Stock up for the next release.",
    cta: "View PS deals",
    href: "/products/playstation-plus-membership",
  },
  {
    eyebrow: "For Foodies",
    title: "Gift dinner in seconds",
    description:
      "Uber Eats cards make surprise nights in effortless. Send one instantly anywhere in the US.",
    cta: "Send food credit",
    href: "/products/uber-eats-gift-card",
  },
];

export const footerLinks = {
  shop: [
    { label: "All Gift Cards", href: "/#catalog" },
    { label: "Gaming", href: "/#gaming" },
    { label: "Entertainment", href: "/#streaming" },
    { label: "Retail", href: "/#retail" },
  ],
  company: [
    { label: "About", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Reviews", href: "#reviews" },
  ],
  support: [
    { label: "Help Center", href: "#support" },
    { label: "Redeem Instructions", href: "#how-to-redeem" },
    { label: "Contact", href: "mailto:support@giftcardsupply.clone" },
  ],
};

