export const ASSETS = {
  heroSkincare: '/src/assets/images/hero_skincare_1797839307249.jpg',
  cleanser: '/src/assets/images/product_cleanser_1797839309042.jpg',
  moisturizer: '/src/assets/images/product_moisturizer_1797839308469.jpg',
  serum: '/src/assets/images/product_serum_1797839308459.jpg',
  spf: '/src/assets/images/product_spf_1797839309092.jpg',
  youngSkin: '/src/assets/images/collection_young_skin_1797839309594.jpg',
  timeless:
    'https://lh3.googleusercontent.com/aida/ALJJyrCe6W6MAz06xoiSLxRLUK__h0LJiwMofGH-iMa2DN9PGv3vNByWKlJy_FejiRG13Mnq7wfWFV5q21fDslMVvK2mcJZl9qh6SnCuWSFtQD_92fpxonXXfnX657MMjFc4fgGJIvpnW-fpeVgxdD1sf2fgziErT8AIAMadDfPDKyFss8SKnCWv6XwPolv0gSvFHmTt7GTMGtr7MgNjpwhraWB15gxBAVZImWtLp0K3gULEanQHNy60J3UaQdkpCrS_',
} as const;

export type PageRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'young-skin'
  | 'timeless'
  | 'ingredients'
  | 'quiz'
  | 'routine-builder'
  | 'bag'
  | 'about';

export type ProductCategory =
  | 'Cleansers'
  | 'Serums'
  | 'Moisturizers'
  | 'Sunscreen'
  | 'Face Masks'
  | 'Lip & Eye'
  | 'Skincare Sets';

export type SkinType = 'Dry' | 'Oily' | 'Combination' | 'Normal' | 'Sensitive' | 'Mature';
export type SkinConcern =
  | 'Dryness & Dehydration'
  | 'Dullness'
  | 'Barrier Support'
  | 'Daily Sun Protection';
export type RoutineGoal = 'Hydration' | 'Glow & Radiance' | 'Barrier Comfort';
export type RoutineSize = 'Simple' | 'Balanced';

export interface ProductReview {
  quote: string;
  author: string;
  meta: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: ProductCategory;
  collection: 'Young Skin' | 'Glowé Timeless' | 'Everyday Essentials';
  tag: string;
  stepLabel: string;
  sizeLabel: string;
  price: number;
  shortDesc: string;
  description: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  suitableSkinTypes: SkinType[];
  concerns: SkinConcern[];
  howToUse: string;
  keyIngredients: string;
  isBestSeller?: boolean;
  isNew?: boolean;
  isTimeless?: boolean;
  reviews: ProductReview[];
  faqs: ProductFaq[];
}

export const SHOP_CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Cleansers',
  'Serums',
  'Moisturizers',
  'Sunscreen',
  'Face Masks',
  'Lip & Eye',
  'Skincare Sets',
];

export const HOME_CATEGORIES: Array<{ name: ProductCategory; description: string }> = [
  { name: 'Cleansers', description: 'Gentle, non-stripping daily washes' },
  { name: 'Moisturizers', description: 'Breathable hydration and barrier comfort' },
  { name: 'Serums', description: 'Concentrated radiance and moisture support' },
  { name: 'Sunscreen', description: 'Invisible broad-spectrum daily SPF' },
  { name: 'Face Masks', description: 'Calm weekly hydration resets' },
  { name: 'Lip & Eye', description: 'Soft conditioning care for delicate skin' },
];

export const SKIN_CONCERNS: Array<'All Concerns' | SkinConcern> = [
  'All Concerns',
  'Dryness & Dehydration',
  'Dullness',
  'Barrier Support',
  'Daily Sun Protection',
];

export const SKIN_TYPE_FILTERS: Array<'All Skin Types' | SkinType> = [
  'All Skin Types',
  'Dry',
  'Oily',
  'Combination',
  'Normal',
  'Sensitive',
  'Mature',
];

export const PRODUCTS: Product[] = [
  {
    id: 'gentle-cleanser',
    name: 'Glowé Gentle Cleanser',
    shortName: 'Gentle Daily Cleanser',
    category: 'Cleansers',
    collection: 'Everyday Essentials',
    tag: 'Best Seller',
    stepLabel: 'Step 1 · Cleanse',
    sizeLabel: '150 ml',
    price: 22,
    shortDesc: 'Non-stripping cream wash for everyday cleansing.',
    description:
      'A pH-balanced, fragrance-free cream cleanser that lifts away daily buildup and sunscreen while leaving skin calm, soft, and balanced.',
    image: ASSETS.cleanser,
    imageAlt: 'Glowé Gentle Cleanser frosted sage pump bottle on soft linen',
    benefits: [
      'Removes SPF and daily impurities gently',
      'Leaves skin soft with zero tight feeling',
      'pH-balanced and sulfate-free formula',
      'Calms with Panthenol and Oat extract',
    ],
    suitableSkinTypes: ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'],
    concerns: ['Barrier Support', 'Dryness & Dehydration'],
    howToUse:
      'Massage one to two pumps onto damp skin in gentle circular motions for 30 seconds, morning and evening. Rinse thoroughly with lukewarm water.',
    keyIngredients:
      'Panthenol (Pro-Vitamin B5), Colloidal Oat Extract, Glycerin, and Ceramide NP. Fragrance-free.',
    isBestSeller: true,
    reviews: [
      {
        quote: 'The cleanser has become my everyday essential.',
        author: 'Maya T.',
        meta: 'Verified Buyer · Combination Skin',
      },
      {
        quote: 'My face finally feels clean without feeling tight or dry afterward.',
        author: 'Hannah L.',
        meta: 'Verified Buyer · Sensitive Skin',
      },
    ],
    faqs: [
      {
        question: 'Does it remove daily sunscreen and light makeup?',
        answer: 'Yes. It lifts mineral and chemical SPF effortlessly. For heavy waterproof makeup, cleanse twice.',
      },
      {
        question: 'Is it gentle enough for morning and evening?',
        answer: 'Yes. It was formulated specifically for twice-daily use without disrupting your skin barrier.',
      },
    ],
  },
  {
    id: 'dew-drop-moisturizer',
    name: 'Glowé Dew Drop Moisturizer',
    shortName: 'Dew Drop Moisturizer',
    category: 'Moisturizers',
    collection: 'Everyday Essentials',
    tag: 'Best Seller',
    stepLabel: 'Step 3 · Moisturize',
    sizeLabel: '50 ml',
    price: 28,
    shortDesc: 'Lightweight daily hydration for soft skin.',
    description:
      'Lightweight daily hydration for soft, comfortable-looking skin. Formulated with humectants and skin-identical lipids for a fresh, breathable finish.',
    image: ASSETS.moisturizer,
    imageAlt: 'Glowé Dew Drop Moisturizer matte cream ceramic jar on linen',
    benefits: [
      'Hydrates skin all day',
      'Supports the skin barrier',
      'Lightweight, non-greasy texture',
      'Suitable for everyday use',
    ],
    suitableSkinTypes: ['Dry', 'Normal', 'Combination', 'Sensitive'],
    concerns: ['Dryness & Dehydration', 'Barrier Support'],
    howToUse:
      'Apply an appropriate amount to clean skin after serum, morning and evening. Follow with Daily Shield SPF in the morning.',
    keyIngredients:
      'Hyaluronic Acid, Plant-Derived Squalane, Ceramide NP, Panthenol (Pro-Vitamin B5), and Oat Kernel Extract. Fragrance-free.',
    isBestSeller: true,
    reviews: [
      {
        quote: 'The moisturizer feels comfortable and lightweight.',
        author: 'Chloe K.',
        meta: 'Verified Buyer · Dry Skin',
      },
      {
        quote: 'Layers effortlessly under sunscreen with zero pilling.',
        author: 'Maya T.',
        meta: 'Verified Buyer · Combination Skin',
      },
    ],
    faqs: [
      {
        question: 'Can I use it morning and night?',
        answer: 'Yes. Its breathable texture works well under SPF during the day and locks in serum hydration at night.',
      },
      {
        question: 'Is it safe for sensitive skin?',
        answer: 'Yes. Dew Drop Moisturizer is formulated without added fragrance, essential oils, or drying alcohols.',
      },
    ],
  },
  {
    id: 'glass-skin-serum',
    name: 'Glowé Glass Skin Serum',
    shortName: 'Glass Skin Serum',
    category: 'Serums',
    collection: 'Young Skin',
    tag: 'Best Seller',
    stepLabel: 'Step 2 · Hydrate',
    sizeLabel: '30 ml',
    price: 34,
    shortDesc: 'Hydration-focused serum for a fresh glow.',
    description:
      'A weightless, fast-absorbing hydration serum powered by multi-weight Hyaluronic Acid and Niacinamide to replenish moisture and brighten dullness.',
    image: ASSETS.serum,
    imageAlt: 'Glowé Glass Skin Serum frosted dropper bottle with pale green serum',
    benefits: [
      'Plumps with multi-weight Hyaluronic Acid',
      'Brightens the look of dull skin',
      'Balances uneven tone with Niacinamide',
      'Absorbs cleanly without stickiness',
    ],
    suitableSkinTypes: ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'],
    concerns: ['Dryness & Dehydration', 'Dullness'],
    howToUse:
      'Press two to three drops onto slightly damp skin after cleansing, morning and evening. Follow with moisturizer.',
    keyIngredients:
      'Multi-Weight Hyaluronic Acid, 4% Niacinamide, Beta-Glucan, and Green Tea Extract. Fragrance-free.',
    isBestSeller: true,
    reviews: [
      {
        quote: 'Gives a calm, healthy sheen without feeling sticky at all.',
        author: 'Nadia P.',
        meta: 'Verified Buyer · Normal Skin',
      },
      {
        quote: 'I pair this with Dew Drop Moisturizer every morning and my skin looks rested.',
        author: 'Sofia M.',
        meta: 'Verified Buyer · Dry Skin',
      },
    ],
    faqs: [
      {
        question: 'Can I layer it with Vitamin C or retinol?',
        answer: 'Yes. Hyaluronic Acid and Niacinamide layer peacefully alongside most active treatments.',
      },
      {
        question: 'Will it clog pores on oily skin?',
        answer: 'No. It is water-based, non-comedogenic, and absorbs rapidly.',
      },
    ],
  },
  {
    id: 'daily-shield-spf',
    name: 'Glowé Daily Shield SPF',
    shortName: 'Daily Shield SPF 50',
    category: 'Sunscreen',
    collection: 'Everyday Essentials',
    tag: 'Daily Essential',
    stepLabel: 'Step 4 · Protect',
    sizeLabel: '50 ml',
    price: 26,
    shortDesc: 'Broad-spectrum SPF 50 with zero white cast.',
    description:
      'An airy, hydrating broad-spectrum SPF 50 sunscreen that glides on invisibly with a soft natural finish—no chalky residue and no stinging eyes.',
    image: ASSETS.spf,
    imageAlt: 'Glowé Daily Shield SPF sleek matte ivory and sage sunscreen tube',
    benefits: [
      'Broad-spectrum UVA/UVB SPF 50 protection',
      'Zero white cast across skin tones',
      'Wears seamlessly under makeup',
      'Hydrating Niacinamide & Vitamin E blend',
    ],
    suitableSkinTypes: ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive', 'Mature'],
    concerns: ['Daily Sun Protection', 'Dullness'],
    howToUse:
      'Apply generously as the final step of your morning routine 15 minutes before sun exposure. Reapply every 2 hours outdoors.',
    keyIngredients:
      'Broad-Spectrum UV Filters, Niacinamide, Vitamin E, Aloe Leaf Juice, and Glycerin.',
    isBestSeller: true,
    reviews: [
      {
        quote: 'Finally a sunscreen I actually look forward to wearing every single morning.',
        author: 'Priya S.',
        meta: 'Verified Buyer · Combination Skin',
      },
      {
        quote: 'No cast, no sting, and keeps my skin comfortable through winter.',
        author: 'Grace W.',
        meta: 'Verified Buyer · Sensitive Skin',
      },
    ],
    faqs: [
      {
        question: 'Does it leave a greasy finish?',
        answer: 'No. It sets to a balanced, natural skin-like finish suitable for both oily and dry skin.',
      },
      {
        question: 'Do I still need moisturizer underneath?',
        answer: 'Normal and oily skin can wear it solo; dry or mature skin may enjoy layering a moisturizer beneath.',
      },
    ],
  },
  {
    id: 'timeless-comfort-cleanser',
    name: 'Timeless Comfort Cleanser',
    shortName: 'Comfort Milk Cleanser',
    category: 'Cleansers',
    collection: 'Glowé Timeless',
    tag: 'Glowé Timeless',
    stepLabel: 'Step 1 · Cleanse',
    sizeLabel: '150 ml',
    price: 26,
    shortDesc: 'Silky milk cleanser for mature, dry skin.',
    description:
      'A velvety, lipid-rich milk cleanser created for mature and dry skin. Gently dissolves impurities while cushioning skin with plant squalane.',
    image: ASSETS.cleanser,
    imageAlt: 'Timeless Comfort Cleanser frosted bottle on linen',
    benefits: [
      'Cushiony milky texture prevents dryness',
      'Enriched with sugarcane plant squalane',
      'Supports delicate lipid barriers',
      'Rinses clean without greasy residue',
    ],
    suitableSkinTypes: ['Dry', 'Mature', 'Sensitive', 'Normal'],
    concerns: ['Dryness & Dehydration', 'Barrier Support'],
    howToUse:
      'Warm one to two pumps between palms and sweep over dry or damp skin. Rinse gently with tepid water or wipe with a soft damp cloth.',
    keyIngredients: 'Plant Squalane, Meadowfoam Seed Oil, Ceramide AP, and Chamomile Extract.',
    isTimeless: true,
    reviews: [
      {
        quote: 'I love how simple the routine is, and this cleanser leaves my skin supple right away.',
        author: 'Elena R.',
        meta: 'Verified Buyer · Glowé Timeless',
      },
    ],
    faqs: [
      {
        question: 'Can it be used on reactive or mature skin?',
        answer: 'Yes. It is fragrance-free, soap-free, and designed specifically to preserve delicate skin moisture.',
      },
    ],
  },
  {
    id: 'timeless-rich-cream',
    name: 'Timeless Rich Cream',
    shortName: 'Timeless Rich Cream',
    category: 'Moisturizers',
    collection: 'Glowé Timeless',
    tag: 'Glowé Timeless',
    stepLabel: 'Step 3 · Moisturize',
    sizeLabel: '50 ml',
    price: 38,
    shortDesc: 'Deep ceramide nourishment for barrier comfort.',
    description:
      'A deeply comforting, whipped botanical cream formulated with a triple-ceramide complex and squalane to nourish mature, dry, or wind-stressed skin.',
    image: ASSETS.moisturizer,
    imageAlt: 'Timeless Rich Cream matte ceramic jar on pale sage linen',
    benefits: [
      'Triple-ceramide complex cushions dryness',
      'Long-lasting overnight moisture seal',
      'Promotes supple, firmer-looking skin',
      'Fragrance-free comforting finish',
    ],
    suitableSkinTypes: ['Dry', 'Mature', 'Sensitive'],
    concerns: ['Dryness & Dehydration', 'Barrier Support'],
    howToUse:
      'Smooth a pearl-sized amount onto face and neck morning and night after your serum. Ideal as an overnight comfort layer.',
    keyIngredients: 'Triple Ceramides (NP, AP, EOP), Plant Squalane, Shea Butter, and Peptides.',
    isTimeless: true,
    reviews: [
      {
        quote: 'Woke up with calm, hydrated skin even during the driest winter week.',
        author: 'Margaret D.',
        meta: 'Verified Buyer · Mature Skin',
      },
    ],
    faqs: [
      {
        question: 'Is this too heavy for daytime wear?',
        answer: 'It absorbs into a satin finish that pairs smoothly under Daily Shield SPF on dry or mature skin.',
      },
    ],
  },
  {
    id: 'renewal-hydration-serum',
    name: 'Renewal Hydration Serum',
    shortName: 'Renewal Hydration Serum',
    category: 'Serums',
    collection: 'Glowé Timeless',
    tag: 'New Arrival',
    stepLabel: 'Step 2 · Treat',
    sizeLabel: '30 ml',
    price: 42,
    shortDesc: 'Peptide and hyaluronic blend for supple skin.',
    description:
      'A silky revitalizing serum pairing gentle Vitamin C derivative, peptides, and hyaluronic acid to support luminous bounce and smoother-looking texture.',
    image: ASSETS.serum,
    imageAlt: 'Renewal Hydration Serum frosted glass dropper bottle',
    benefits: [
      'Gentle Vitamin C brightens dull tone',
      'Supporting peptides promote supple skin',
      'Deep multi-layer hydration boost',
      'Non-irritating for daily AM/PM care',
    ],
    suitableSkinTypes: ['Dry', 'Normal', 'Mature', 'Combination', 'Sensitive'],
    concerns: ['Dullness', 'Dryness & Dehydration', 'Barrier Support'],
    howToUse:
      'Apply three drops to clean, damp skin morning and evening before moisturizer.',
    keyIngredients: 'Sodium Ascorbyl Phosphate (Vitamin C), Tripeptide Complex, Hyaluronic Acid, and Panthenol.',
    isNew: true,
    isTimeless: true,
    reviews: [
      {
        quote: 'Noticeably smoother texture and glow without any tingling or irritation.',
        author: 'Claire B.',
        meta: 'Verified Buyer · Mature Skin',
      },
    ],
    faqs: [
      {
        question: 'Is the Vitamin C gentle enough for sensitive skin?',
        answer: 'Yes. We use a stabilized, low-irritation Vitamin C derivative balanced with soothing panthenol.',
      },
    ],
  },
  {
    id: 'everyday-glow-set',
    name: 'The Everyday Glow Set',
    shortName: 'Everyday Glow Set',
    category: 'Skincare Sets',
    collection: 'Everyday Essentials',
    tag: 'Save 15%',
    stepLabel: 'Complete 4-Step Routine',
    sizeLabel: '4 Full-Size Products',
    price: 94,
    shortDesc: 'Cleanser, Serum, Moisturizer & SPF 50.',
    description:
      'Our complete four-step daily ritual bundled together at 15% savings: Gentle Cleanser, Glass Skin Serum, Dew Drop Moisturizer, and Daily Shield SPF 50.',
    image: ASSETS.heroSkincare,
    imageAlt: 'The Everyday Glow Set complete 4-step skincare collection on travertine',
    benefits: [
      'Includes all 4 full-size Glowé essentials',
      'Save $16 compared to buying individually',
      'Simple AM & PM routine card included',
      'Ideal starter set for any skin journey',
    ],
    suitableSkinTypes: ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive'],
    concerns: [
      'Dryness & Dehydration',
      'Dullness',
      'Barrier Support',
      'Daily Sun Protection',
    ],
    howToUse:
      'AM: Cleanse, apply Glass Skin Serum, lock in with Dew Drop Moisturizer, and finish with Daily Shield SPF 50. PM: Cleanse, Serum, and Moisturizer.',
    keyIngredients:
      'Hyaluronic Acid, Niacinamide, Ceramide NP, Plant Squalane, Panthenol, and Broad-Spectrum SPF 50 Filters.',
    reviews: [
      {
        quote: 'The easiest reset I have ever made. Took all the guesswork out of my bathroom shelf.',
        author: 'Rachel G.',
        meta: 'Verified Buyer · Complete Set',
      },
    ],
    faqs: [
      {
        question: 'Are all four products full-sized?',
        answer: 'Yes. Every item in the set is full size (150 ml cleanser, 30 ml serum, 50 ml moisturizer, 50 ml SPF).',
      },
    ],
  },
];

export const DAILY_DEFENSE_SPF: Product = {
  id: 'daily-defense-spf',
  name: 'Daily Defense SPF',
  shortName: 'Daily Defense SPF',
  category: 'Sunscreen',
  collection: 'Glowé Timeless',
  tag: 'Glowé Timeless',
  stepLabel: 'Step 4 · Protect',
  sizeLabel: '50 ml',
  price: 28,
  shortDesc: 'Everyday broad-spectrum sun protection.',
  description:
    'A comforting, moisture-rich SPF 50 lotion created for mature and dry skin that leaves a soft satin radiance with zero white cast.',
  image: ASSETS.spf,
  imageAlt: 'Daily Defense SPF sleek matte botanical sunscreen tube',
  benefits: [
    'Broad-spectrum SPF 50 comfort lotion',
    'Moisture-locking squalane and ceramides',
    'Soft luminous finish without heaviness',
    'Gentle around delicate eyes',
  ],
  suitableSkinTypes: ['Dry', 'Mature', 'Sensitive', 'Normal'],
  concerns: ['Daily Sun Protection', 'Dryness & Dehydration', 'Barrier Support'],
  howToUse:
    'Apply generously every morning as the final step of your skincare routine. Reapply every 2 hours when outdoors.',
  keyIngredients: 'Broad-Spectrum UV Filters, Plant Squalane, Ceramide NP, and Vitamin E.',
  isTimeless: true,
  reviews: [
    {
      quote: 'Feels like a nourishing day cream rather than a sunscreen.',
      author: 'Diane F.',
      meta: 'Verified Buyer · Glowé Timeless',
    },
  ],
  faqs: [
    {
      question: 'Does it work under foundation?',
      answer: 'Yes. It smooths dry patches and acts as a hydrating base under makeup.',
    },
  ],
};

export const ALL_CATALOG_PRODUCTS: Product[] = [...PRODUCTS, DAILY_DEFENSE_SPF];

export function getProductById(id: string): Product {
  return (
    ALL_CATALOG_PRODUCTS.find((p) => p.id === id) ??
    PRODUCTS.find((p) => p.id === 'dew-drop-moisturizer')!
  );
}

export interface IngredientInfo {
  id: string;
  name: string;
  functionTag: 'Hydration' | 'Tone & Balance' | 'Barrier Care' | 'Radiance' | 'Nourishment' | 'Soothing';
  summary: string;
  detail: string;
  foundIn: string[];
  productIds: string[];
}

export const INGREDIENTS: IngredientInfo[] = [
  {
    id: 'hyaluronic-acid',
    name: 'Hyaluronic Acid',
    functionTag: 'Hydration',
    summary: 'Helps the skin retain moisture and feel soft, plump, and comfortable all day.',
    detail:
      'A moisture-binding humectant that draws water into the upper layers of skin so it feels soft, plump, and comfortable all day.',
    foundIn: ['Glass Skin Serum', 'Dew Drop Moisturizer'],
    productIds: ['glass-skin-serum', 'dew-drop-moisturizer'],
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    functionTag: 'Tone & Balance',
    summary: 'Supports the skin barrier and improves the appearance of uneven-looking tone.',
    detail:
      'Vitamin B3 that supports the skin barrier, helps balance excess oil, and gently improves the appearance of uneven-looking tone.',
    foundIn: ['Glass Skin Serum', 'Daily Shield SPF'],
    productIds: ['glass-skin-serum', 'daily-shield-spf'],
  },
  {
    id: 'ceramides',
    name: 'Ceramides',
    functionTag: 'Barrier Care',
    summary: 'Skin-identical lipids that cushion dryness and support a healthy skin barrier.',
    detail:
      'Skin-identical lipids that cushion dryness, lock in hydration, and help keep sensitive skin calm and resilient.',
    foundIn: ['Timeless Rich Cream', 'Dew Drop Moisturizer'],
    productIds: ['timeless-rich-cream', 'dew-drop-moisturizer'],
  },
  {
    id: 'vitamin-c',
    name: 'Vitamin C',
    functionTag: 'Radiance',
    summary: 'Antioxidant skincare that brightens the look of dullness for a fresh glow.',
    detail:
      'A gentle antioxidant derivative that brightens the look of dullness and supports a fresh, rested glow.',
    foundIn: ['Renewal Hydration Serum'],
    productIds: ['renewal-hydration-serum'],
  },
  {
    id: 'plant-squalane',
    name: 'Plant Squalane',
    functionTag: 'Nourishment',
    summary: 'Weightless sugarcane emollient that mimics natural moisture for silky softness.',
    detail:
      "A weightless, sugarcane-derived emollient that mimics skin's natural moisture for silky softness without heaviness.",
    foundIn: ['Timeless Comfort Cleanser', 'Timeless Rich Cream'],
    productIds: ['timeless-comfort-cleanser', 'timeless-rich-cream'],
  },
  {
    id: 'panthenol',
    name: 'Panthenol (Pro-Vitamin B5)',
    functionTag: 'Soothing',
    summary: 'Calms visible redness and leaves tight-feeling skin noticeably softer.',
    detail:
      'Calms visible redness and leaves stressed or tight-feeling skin noticeably softer after cleansing.',
    foundIn: ['Glowé Gentle Cleanser'],
    productIds: ['gentle-cleanser'],
  },
];

export type GlowProfileId = 'hydration-hero' | 'glow-getter' | 'barrier-protector' | 'calm-care';

export interface GlowProfile {
  id: GlowProfileId;
  name: string;
  tagline: string;
  description: string;
  defaultScore: number;
  recommendedSkinType: SkinType;
  recommendedGoal: RoutineGoal;
  productIds: string[];
}

export const GLOW_PROFILES: Record<GlowProfileId, GlowProfile> = {
  'hydration-hero': {
    id: 'hydration-hero',
    name: 'Hydration Hero',
    tagline: 'Moisture-focused care',
    description:
      'Your skin thrives on gentle, moisture-locking layers and consistent daily sun protection.',
    defaultScore: 82,
    recommendedSkinType: 'Dry',
    recommendedGoal: 'Hydration',
    productIds: ['gentle-cleanser', 'glass-skin-serum', 'dew-drop-moisturizer'],
  },
  'glow-getter': {
    id: 'glow-getter',
    name: 'Glow Getter',
    tagline: 'Fresh-looking radiance',
    description:
      'Your habits favor brightening antioxidants, lightweight hydration, and daily broad-spectrum UV defense.',
    defaultScore: 88,
    recommendedSkinType: 'Normal',
    recommendedGoal: 'Glow & Radiance',
    productIds: ['gentle-cleanser', 'renewal-hydration-serum', 'daily-shield-spf'],
  },
  'barrier-protector': {
    id: 'barrier-protector',
    name: 'Barrier Protector',
    tagline: 'Simple, gentle support',
    description:
      'Consistency and skin-identical lipids will keep your skin resilient, cushioned, and comfortably balanced.',
    defaultScore: 76,
    recommendedSkinType: 'Combination',
    recommendedGoal: 'Barrier Comfort',
    productIds: ['gentle-cleanser', 'dew-drop-moisturizer', 'daily-shield-spf'],
  },
  'calm-care': {
    id: 'calm-care',
    name: 'Calm & Care',
    tagline: 'Soothing daily comfort',
    description:
      'Fragrance-free, minimalist layers rich in ceramides and squalane help soothe delicate or stressed skin.',
    defaultScore: 79,
    recommendedSkinType: 'Sensitive',
    recommendedGoal: 'Barrier Comfort',
    productIds: ['timeless-comfort-cleanser', 'glass-skin-serum', 'timeless-rich-cream'],
  },
};

export interface QuizQuestion {
  id: string;
  question: string;
  options: Array<{
    label: string;
    profileWeight: Partial<Record<GlowProfileId, number>>;
    scoreDelta: number;
  }>;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'after-wash',
    question: 'How does your skin usually feel after washing your face?',
    options: [
      { label: 'Comfortable', profileWeight: { 'glow-getter': 2 }, scoreDelta: 6 },
      { label: 'Tight', profileWeight: { 'hydration-hero': 2, 'calm-care': 1 }, scoreDelta: 2 },
      { label: 'Oily', profileWeight: { 'barrier-protector': 2 }, scoreDelta: 4 },
      { label: 'Dry', profileWeight: { 'hydration-hero': 3 }, scoreDelta: 1 },
      { label: 'Combination', profileWeight: { 'barrier-protector': 2, 'glow-getter': 1 }, scoreDelta: 4 },
    ],
  },
  {
    id: 'dehydration',
    question: 'How often does your skin feel dehydrated?',
    options: [
      { label: 'Almost never', profileWeight: { 'glow-getter': 2 }, scoreDelta: 6 },
      { label: 'Sometimes', profileWeight: { 'barrier-protector': 2 }, scoreDelta: 4 },
      { label: 'Often', profileWeight: { 'hydration-hero': 2 }, scoreDelta: 2 },
      { label: 'Almost every day', profileWeight: { 'hydration-hero': 3, 'calm-care': 1 }, scoreDelta: 0 },
    ],
  },
  {
    id: 'consistency',
    question: 'How consistent are you with skincare?',
    options: [
      { label: 'Every day', profileWeight: { 'glow-getter': 2 }, scoreDelta: 6 },
      { label: 'Most days', profileWeight: { 'barrier-protector': 1, 'glow-getter': 1 }, scoreDelta: 5 },
      { label: 'Sometimes', profileWeight: { 'hydration-hero': 1, 'barrier-protector': 1 }, scoreDelta: 3 },
      { label: 'Rarely', profileWeight: { 'calm-care': 2 }, scoreDelta: 1 },
    ],
  },
  {
    id: 'sunscreen',
    question: 'How often do you use sunscreen?',
    options: [
      { label: 'Every day', profileWeight: { 'glow-getter': 2, 'barrier-protector': 1 }, scoreDelta: 7 },
      { label: 'Sometimes', profileWeight: { 'barrier-protector': 2 }, scoreDelta: 4 },
      { label: 'Rarely', profileWeight: { 'hydration-hero': 1, 'calm-care': 1 }, scoreDelta: 2 },
      { label: 'Never', profileWeight: { 'barrier-protector': 2 }, scoreDelta: 0 },
    ],
  },
  {
    id: 'sleep',
    question: 'How much sleep do you usually get?',
    options: [
      { label: '8+ hours', profileWeight: { 'glow-getter': 2 }, scoreDelta: 6 },
      { label: '6–8 hours', profileWeight: { 'barrier-protector': 1, 'glow-getter': 1 }, scoreDelta: 5 },
      { label: '4–6 hours', profileWeight: { 'hydration-hero': 2 }, scoreDelta: 2 },
      { label: 'It varies a lot', profileWeight: { 'calm-care': 2 }, scoreDelta: 3 },
    ],
  },
  {
    id: 'concerns',
    question: 'How would you describe your primary skin concern?',
    options: [
      { label: 'Dryness', profileWeight: { 'hydration-hero': 3 }, scoreDelta: 2 },
      { label: 'Oiliness', profileWeight: { 'barrier-protector': 2 }, scoreDelta: 4 },
      { label: 'Uneven-looking tone', profileWeight: { 'glow-getter': 3 }, scoreDelta: 3 },
      { label: 'Dullness', profileWeight: { 'glow-getter': 3 }, scoreDelta: 2 },
      { label: 'Sensitivity', profileWeight: { 'calm-care': 3 }, scoreDelta: 2 },
      { label: 'Fine lines', profileWeight: { 'calm-care': 2, 'hydration-hero': 1 }, scoreDelta: 3 },
      { label: 'Dehydration', profileWeight: { 'hydration-hero': 3 }, scoreDelta: 2 },
      { label: 'None', profileWeight: { 'glow-getter': 2 }, scoreDelta: 6 },
    ],
  },
];

export function calculateQuizResult(answers: Record<string, string>) {
  const weights: Record<GlowProfileId, number> = {
    'hydration-hero': 1,
    'glow-getter': 0,
    'barrier-protector': 0,
    'calm-care': 0,
  };
  let score = 60;

  QUIZ_QUESTIONS.forEach((q) => {
    const selectedLabel = answers[q.id];
    const opt = q.options.find((o) => o.label === selectedLabel);
    if (!opt) return;
    score += opt.scoreDelta;
    (Object.keys(opt.profileWeight) as GlowProfileId[]).forEach((pid) => {
      weights[pid] += opt.profileWeight[pid] ?? 0;
    });
  });

  const winningId = (Object.keys(weights) as GlowProfileId[]).sort(
    (a, b) => weights[b] - weights[a]
  )[0];
  const clampedScore = Math.min(96, Math.max(64, score));

  return {
    profile: GLOW_PROFILES[winningId],
    score: clampedScore,
  };
}

export interface RoutineStep {
  stepNumber: number;
  label: string;
  product: Product;
  note: string;
}

export function buildRoutinePlan(
  skinType: SkinType,
  goal: RoutineGoal,
  size: RoutineSize
): { steps: RoutineStep[]; bundlePrice: number; regularTotal: number } {
  const cleanser =
    skinType === 'Dry' || skinType === 'Sensitive' || skinType === 'Mature'
      ? getProductById('timeless-comfort-cleanser')
      : getProductById('gentle-cleanser');

  const serum =
    goal === 'Glow & Radiance'
      ? getProductById('renewal-hydration-serum')
      : getProductById('glass-skin-serum');

  const moisturizer =
    skinType === 'Dry' || skinType === 'Mature' || goal === 'Barrier Comfort'
      ? getProductById('timeless-rich-cream')
      : getProductById('dew-drop-moisturizer');

  const spf =
    skinType === 'Mature' || skinType === 'Dry'
      ? DAILY_DEFENSE_SPF
      : getProductById('daily-shield-spf');

  const allSteps: RoutineStep[] =
    size === 'Simple'
      ? [
          {
            stepNumber: 1,
            label: 'Step 1 · Cleanse (AM & PM)',
            product: cleanser,
            note: 'Softly lifts impurities without stripping.',
          },
          {
            stepNumber: 2,
            label: 'Step 2 · Moisturize (AM & PM)',
            product: moisturizer,
            note: 'Cushions and protects the skin barrier.',
          },
          {
            stepNumber: 3,
            label: 'Step 3 · Protect (AM Only)',
            product: spf,
            note: 'Lightweight broad-spectrum daily SPF.',
          },
        ]
      : [
          {
            stepNumber: 1,
            label: 'Step 1 · Cleanse (AM & PM)',
            product: cleanser,
            note: 'Softly lifts impurities without stripping.',
          },
          {
            stepNumber: 2,
            label: 'Step 2 · Treat (AM & PM)',
            product: serum,
            note:
              goal === 'Glow & Radiance'
                ? 'Brightens dullness with gentle Vitamin C.'
                : 'Boosts hydration and dewy radiance.',
          },
          {
            stepNumber: 3,
            label: 'Step 3 · Moisturize (AM & PM)',
            product: moisturizer,
            note: 'Cushions and protects the skin barrier.',
          },
          {
            stepNumber: 4,
            label: 'Step 4 · Protect (AM Only)',
            product: spf,
            note: 'Lightweight broad-spectrum daily SPF.',
          },
        ];

  const regularTotal = allSteps.reduce((acc, s) => acc + s.product.price, 0);
  const bundlePrice = Math.round(regularTotal * 0.9);
  return { steps: allSteps, bundlePrice, regularTotal };
}

export const HOME_REVIEWS = [
  {
    quote: '"The cleanser has become my everyday essential."',
    author: 'Maya T. · Verified Buyer',
  },
  {
    quote: '"I love how simple the routine is."',
    author: 'Elena R. · Glowé Timeless',
  },
  {
    quote: '"The moisturizer feels comfortable and lightweight."',
    author: 'Chloe K. · Verified Buyer',
  },
];

export const ABOUT_FAQS = [
  {
    question: 'Are Glowé products suitable for sensitive skin?',
    answer:
      'Yes. Every formula in our collection is dermatologist-tested, fragrance-free, and made without drying sulfates or essential oils.',
  },
  {
    question: 'How do I choose between Young Skin and Glowé Timeless?',
    answer:
      'Both collections welcome every age. Choose Young Skin for featherlight daily hydration, or Glowé Timeless for richer ceramide and squalane barrier comfort.',
  },
  {
    question: 'What is your shipping and return policy?',
    answer:
      'Standard shipping is free on all orders over $50. Every order is backed by our 30-day gentle skin guarantee with free returns.',
  },
];
