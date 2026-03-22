export const FODMAP_CATEGORIES = {
  lactose: {
    id: 'lactose',
    label: 'Lactose',
    order: 1,
    emoji: '🥛',
    description: 'Found in milk and dairy products',
    foods: [
      { id: 'milk',    label: '250ml milk' },
      { id: 'yoghurt', label: '250ml yoghurt' },
      { id: 'custard', label: '250ml custard' },
    ],
    toleratesNote: 'You can reintroduce dairy products after completing all 5 challenges.',
    sensitiveNote: 'Avoid lactose-containing dairy for now. Try smaller amounts later to find your threshold.',
  },
  fructose: {
    id: 'fructose',
    label: 'Fructose',
    order: 2,
    emoji: '🍯',
    description: 'Found in honey, certain fruits, and sweet syrups',
    foods: [
      { id: 'honey', label: '1 dessertspoon (10ml) honey' },
      { id: 'mango', label: '½ mango' },
    ],
    toleratesNote: 'You can reintroduce fructose-containing foods after completing all 5 challenges.',
    sensitiveNote: 'Avoid high-fructose foods for now. Smaller amounts may still be tolerated.',
  },
  polyols: {
    id: 'polyols',
    label: 'Polyols',
    order: 3,
    emoji: '🍄',
    description: 'Sugar alcohols found in mushrooms, stone fruits, and some sweeteners',
    foods: [
      { id: 'mushrooms', label: '½ cup (125ml) mushrooms' },
      { id: 'apricots',  label: '4 dried apricots' },
    ],
    toleratesNote: 'You can reintroduce polyol-containing foods after completing all 5 challenges. Introduce each food one at a time.',
    sensitiveNote: 'Avoid polyol-rich foods for now. Important: reintroduce each polyol food separately.',
  },
  fructans: {
    id: 'fructans',
    label: 'Fructans',
    order: 4,
    emoji: '🍞',
    description: 'Found in wheat, rye, onion, garlic, and some vegetables',
    foods: [
      { id: 'bread', label: '2 slices wheat bread' },
      { id: 'pasta', label: '5 tablespoons wheat pasta' },
    ],
    toleratesNote: 'You can reintroduce wheat and fructan-containing foods after completing all 5 challenges. Introduce each food one at a time.',
    sensitiveNote: 'Avoid fructan-rich foods (wheat, onion, garlic) for now. Important: reintroduce each food separately.',
  },
  galactans: {
    id: 'galactans',
    label: 'Galactans',
    order: 5,
    emoji: '🫘',
    description: 'Found in legumes such as beans, lentils, and chickpeas',
    foods: [
      { id: 'lentils',   label: 'Lentils (2 tablespoons)' },
      { id: 'chickpeas', label: 'Chickpeas (2 tablespoons)' },
      { id: 'beans',     label: 'Brown beans (2 tablespoons)' },
    ],
    toleratesNote: 'You can reintroduce legumes after completing all 5 challenges. Introduce each legume separately.',
    sensitiveNote: 'Avoid legumes for now. Important: reintroduce each legume type separately.',
  },
};

export const FODMAP_ORDER = ['lactose', 'fructose', 'polyols', 'fructans', 'galactans'];

export const SYMPTOM_KEYS = [
  { id: 'bloating',      label: 'Bloating / gas',        emoji: '💨' },
  { id: 'nausea',        label: 'Nausea',                 emoji: '🤢' },
  { id: 'looseStools',   label: 'Loose / watery stools',  emoji: '💧' },
  { id: 'constipation',  label: 'Constipation',           emoji: '🔒' },
  { id: 'abdominalPain', label: 'Abdominal pain / cramps',emoji: '😣' },
  { id: 'other',         label: 'Other',                  emoji: '❓' },
];

// A day is flagged as a symptom day if any single score >= this, OR if sum >= sum threshold
export const SYMPTOM_THRESHOLD = { any: 4, sum: 6 };

// Days required symptom-free before starting a new challenge
export const WASHOUT_DAYS = 3;
