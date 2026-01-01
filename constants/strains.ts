export type StrainCategory = 'sativa' | 'indica' | 'hybrid';

export type TerpeneProfile = {
  name: string;
  dominance: 'primary' | 'supporting';
  impact: string;
};

export type Strain = {
  id: string;
  name: string;
  category: StrainCategory;
  lineage: string;
  thc: number;
  cbd: number;
  aromas: string[];
  flavors: string[];
  effects: {
    mind: string[];
    body: string[];
    onset: string[];
    recommended: string[];
    cautions?: string[];
  };
  terpenes: TerpeneProfile[];
  description: string;
  idealFor: string[];
  rating: number;
};

export const strains: Strain[] = [
  {
    id: 'emerald-mist',
    name: 'Emerald Mist',
    category: 'sativa',
    lineage: 'Green Crack x Super Silver Haze',
    thc: 23,
    cbd: 1,
    aromas: ['pine resin', 'fresh lime', 'sweet earth'],
    flavors: ['citrus zest', 'pine', 'light honey'],
    effects: {
      mind: ['creative clarity', 'sparked focus', 'optimistic mood'],
      body: ['light muscle activation', 'gentle buzzing energy'],
      onset: ['upbeat within 5-10 minutes'],
      recommended: ['daytime creative work', 'social hikes', 'ideation sessions'],
      cautions: ['can feel racy with high doses'],
    },
    terpenes: [
      { name: 'Terpinolene', dominance: 'primary', impact: 'bright, sparkling focus' },
      { name: 'Myrcene', dominance: 'supporting', impact: 'smooths edges, keeps calm' },
      { name: 'Ocimene', dominance: 'supporting', impact: 'lifted, social energy' },
    ],
    description:
      'A crisp, clarity-forward sativa that keeps ideas flowing without tipping into jittery territory.',
    idealFor: ['Idea sprints', 'Studio days', 'Walking meetings'],
    rating: 4.7,
  },
  {
    id: 'velvet-roots',
    name: 'Velvet Roots',
    category: 'indica',
    lineage: 'Afghan Kush x Granddaddy Purple',
    thc: 22,
    cbd: 1,
    aromas: ['sweet berry', 'forest floor', 'vanilla bean'],
    flavors: ['ripe plum', 'blackberry', 'vanilla'],
    effects: {
      mind: ['soothed mood', 'eased stress', 'gentle introspection'],
      body: ['cushioned muscles', 'cozy heaviness', 'restful relaxation'],
      onset: ['weighted calm within 15 minutes'],
      recommended: ['wind-down rituals', 'rest days', 'stretching and breath work'],
      cautions: ['sedating in higher amounts'],
    },
    terpenes: [
      { name: 'Myrcene', dominance: 'primary', impact: 'deep body relaxation' },
      { name: 'Linalool', dominance: 'supporting', impact: 'calms nervous system' },
      { name: 'Caryophyllene', dominance: 'supporting', impact: 'eases physical tension' },
    ],
    description:
      'Weighted, velvety calm that wraps the body and turns down mental volume for deep rest.',
    idealFor: ['Evening routines', 'Long movies', 'Sound bath sessions'],
    rating: 4.8,
  },
  {
    id: 'sunbound',
    name: 'Sunbound',
    category: 'hybrid',
    lineage: 'Blue Dream x Tangie',
    thc: 20,
    cbd: 2,
    aromas: ['tangerine peel', 'sweet berry', 'blooming flower'],
    flavors: ['orange cream', 'berry sherbet', 'light pepper'],
    effects: {
      mind: ['cheerful focus', 'open curiosity', 'uplifted outlook'],
      body: ['balanced ease', 'relaxed shoulders'],
      onset: ['steady lift within 10 minutes'],
      recommended: ['coffee replacement', 'light creative work', 'friend hangs'],
      cautions: ['mild dry mouth'],
    },
    terpenes: [
      { name: 'Limonene', dominance: 'primary', impact: 'bright, mood-forward lift' },
      { name: 'Pinene', dominance: 'supporting', impact: 'clear-headed presence' },
      { name: 'Linalool', dominance: 'supporting', impact: 'smooths anxious edges' },
    ],
    description:
      'A mood-lifting hybrid that keeps you present and chatty without losing groundedness.',
    idealFor: ['Casual co-working', 'Brunch prep', 'Checking off errands'],
    rating: 4.6,
  },
  {
    id: 'quiet-cove',
    name: 'Quiet Cove',
    category: 'indica',
    lineage: 'Northern Lights x Bubba Kush',
    thc: 25,
    cbd: 1,
    aromas: ['cedar', 'cocoa nib', 'fresh soil'],
    flavors: ['dark chocolate', 'cedar', 'espresso crema'],
    effects: {
      mind: ['unwinds loops', 'centered calm', 'slows racing thoughts'],
      body: ['deep body melt', 'soothes joints', 'heavy eyelids'],
      onset: ['noticeable drop within 10 minutes'],
      recommended: ['sleep prep', 'late-night journaling', 'guided meditations'],
      cautions: ['potent sedation; start small'],
    },
    terpenes: [
      { name: 'Caryophyllene', dominance: 'primary', impact: 'heavy, grounding calm' },
      { name: 'Humulene', dominance: 'supporting', impact: 'earthy balance, appetite support' },
      { name: 'Myrcene', dominance: 'supporting', impact: 'full-body heaviness' },
    ],
    description:
      'A weighted blanket in flower form—ideal for slowing way down and inviting sleep.',
    idealFor: ['Nightly rituals', 'Restorative yoga', 'Reducing screen time'],
    rating: 4.9,
  },
  {
    id: 'glass-house',
    name: 'Glass House',
    category: 'sativa',
    lineage: 'Jack Herer x Super Lemon Haze',
    thc: 24,
    cbd: 1,
    aromas: ['lemon peel', 'eucalyptus', 'crisp pine'],
    flavors: ['lemon ice', 'fresh herbs', 'cool mint'],
    effects: {
      mind: ['laser focus', 'clear speech', 'task momentum'],
      body: ['awake posture', 'heady sparkle'],
      onset: ['fast onset within minutes'],
      recommended: ['heads-down work', 'spring cleaning', 'podcast walks'],
      cautions: ['can amplify caffeine; keep dosage light'],
    },
    terpenes: [
      { name: 'Pinene', dominance: 'primary', impact: 'attention and clarity' },
      { name: 'Limonene', dominance: 'supporting', impact: 'brightens mood' },
      { name: 'Terpinolene', dominance: 'supporting', impact: 'breezy mental lift' },
    ],
    description:
      'Glass-clear focus with an energetic lift that pairs well with checklists and bright spaces.',
    idealFor: ['Deep work', 'Weekend projects', 'Creative outlining'],
    rating: 4.5,
  },
  {
    id: 'afterglow',
    name: 'Afterglow',
    category: 'hybrid',
    lineage: 'Gelato 33 x Wedding Cake',
    thc: 21,
    cbd: 1,
    aromas: ['vanilla frosting', 'candied fruit', 'soft pine'],
    flavors: ['vanilla cookie', 'stone fruit', 'light fuel'],
    effects: {
      mind: ['glowing mood', 'soft euphoria', 'gentle perspective shift'],
      body: ['melted shoulders', 'balanced heaviness'],
      onset: ['gradual warmth over 10-15 minutes'],
      recommended: ['date nights', 'music sessions', 'evening meals with friends'],
      cautions: ['can increase appetite'],
    },
    terpenes: [
      { name: 'Limonene', dominance: 'primary', impact: 'uplifting sweetness' },
      { name: 'Caryophyllene', dominance: 'supporting', impact: 'rounded body feel' },
      { name: 'Nerolidol', dominance: 'supporting', impact: 'soft floral calm' },
    ],
    description:
      'Dessert-like hybrid that wraps the room in warm light—sociable, soft, and forgiving.',
    idealFor: ['Dinner parties', 'Board games', 'Listening sessions'],
    rating: 4.4,
  },
  {
    id: 'clearwater',
    name: 'Clearwater',
    category: 'sativa',
    lineage: 'Cinderella 99 x Lemon Skunk',
    thc: 18,
    cbd: 3,
    aromas: ['lemon rind', 'fresh river air', 'wildflower'],
    flavors: ['lemonade', 'herbal tea', 'white peach'],
    effects: {
      mind: ['buoyant calm', 'steady focus', 'reduced overthinking'],
      body: ['light body feel', 'steady breathing'],
      onset: ['smooth lift in 10 minutes'],
      recommended: ['morning journaling', 'light exercise', 'travel days'],
      cautions: ['mildly stimulating if stacked with coffee'],
    },
    terpenes: [
      { name: 'Limonene', dominance: 'primary', impact: 'bright calm' },
      { name: 'Bisabolol', dominance: 'supporting', impact: 'soothing floral ease' },
      { name: 'Pinene', dominance: 'supporting', impact: 'keeps attention clear' },
    ],
    description:
      'A gentle, bright sativa that clears mental fog while keeping nerves steady.',
    idealFor: ['Travel focus', 'Light workouts', 'Calm productivity'],
    rating: 4.3,
  },
  {
    id: 'cedar-hush',
    name: 'Cedar Hush',
    category: 'indica',
    lineage: 'OG Kush x Hindu Kush',
    thc: 26,
    cbd: 1,
    aromas: ['cedar chest', 'sage', 'warm spice'],
    flavors: ['spiced wood', 'cocoa', 'sage smoke'],
    effects: {
      mind: ['quieted chatter', 'grounded perspective'],
      body: ['heavy stillness', 'melting tension'],
      onset: ['fast drop within 8 minutes'],
      recommended: ['pre-bed rituals', 'comfort tv', 'breathwork'],
      cautions: ['very sedating; respect tolerance'],
    },
    terpenes: [
      { name: 'Caryophyllene', dominance: 'primary', impact: 'warmth and tension relief' },
      { name: 'Myrcene', dominance: 'supporting', impact: 'couchlock potential' },
      { name: 'Guaiol', dominance: 'supporting', impact: 'woody calm, anti-inflammatory' },
    ],
    description:
      'Heirloom Kush depth with modern polish—expect a hush over the nervous system and heavy eyes.',
    idealFor: ['Sleep stacking', 'Long baths', 'Tech-free nights'],
    rating: 4.6,
  },
];
