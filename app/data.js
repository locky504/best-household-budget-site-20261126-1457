// Seed records for the Alvarez household, October–November 2026.
// Fictional family, invented figures. The app computes every total from
// these rows, so the dashboard, budgets and reports always agree.
export const HOUSEHOLD = {
  name: 'The Alvarez Family',
  members: 'Maya (teacher) · Daniel (electrician) · Sofia, 8 · Leo, 5 · Biscuit the dog',
  currency: 'USD',
  months: ['2026-10', '2026-11'],
  currentMonth: '2026-11',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#1e5c46' },
  { id: 'groceries', label: 'Groceries', color: '#2f7d6d' },
  { id: 'dining', label: 'Dining out', color: '#d98e1f' },
  { id: 'transport', label: 'Transport', color: '#2f5d8a' },
  { id: 'utilities', label: 'Utilities', color: '#7a6aa8' },
  { id: 'health', label: 'Health', color: '#b3372e' },
  { id: 'entertainment', label: 'Entertainment', color: '#c96a9b' },
  { id: 'shopping', label: 'Shopping', color: '#8a6d3b' },
  { id: 'kids', label: 'Kids', color: '#4a7c59' },
  { id: 'pets', label: 'Pets', color: '#a85b2a' },
  { id: 'subscriptions', label: 'Subscriptions', color: '#6b7c8c' },
  { id: 'income', label: 'Income', color: '#1e5c46' },
];

export const BUDGETS = {
  '2026-10': { housing: 1900, groceries: 720, dining: 320, transport: 300, utilities: 330, health: 200, entertainment: 150, shopping: 400, kids: 280, pets: 110, subscriptions: 75 },
  '2026-11': { housing: 1900, groceries: 750, dining: 350, transport: 300, utilities: 340, health: 200, entertainment: 160, shopping: 450, kids: 300, pets: 120, subscriptions: 75 },
};

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 12000, saved: 8400, note: 'Six months of essentials, kept in a high-yield savings account.' },
  { id: 'vacation', name: 'Family vacation — Oregon coast', target: 3500, saved: 1850, note: 'A week by the sea next July. Sofia wants to see the tide pools.' },
  { id: 'car', name: 'Replace the 2012 Civic', target: 9000, saved: 2300, note: 'Saving for a down payment; aiming for spring 2027.' },
];

export const TRANSACTIONS = [
  // ---- November 2026: income ----
  { id: 't101', date: '2026-11-01', desc: 'Maya — school district salary', category: 'income', amount: 4200, type: 'income' },
  { id: 't102', date: '2026-11-15', desc: 'Daniel — Alvarez Electric payroll', category: 'income', amount: 4600, type: 'income' },
  { id: 't103', date: '2026-11-20', desc: 'Maya — weekend tutoring', category: 'income', amount: 380, type: 'income' },
  // ---- November 2026: spending ----
  { id: 't104', date: '2026-11-01', desc: 'Maple Court Apartments — rent', category: 'housing', amount: 1850, type: 'expense' },
  { id: 't105', date: '2026-11-02', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 148.62, type: 'expense' },
  { id: 't106', date: '2026-11-03', desc: 'City Power & Light — electricity', category: 'utilities', amount: 132.40, type: 'expense' },
  { id: 't107', date: '2026-11-04', desc: 'Shell — gas, Daniel’s truck', category: 'transport', amount: 54.20, type: 'expense' },
  { id: 't108', date: '2026-11-05', desc: 'Bright Smiles Dental — Leo checkup', category: 'health', amount: 85, type: 'expense' },
  { id: 't109', date: '2026-11-06', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 121.35, type: 'expense' },
  { id: 't110', date: '2026-11-07', desc: 'Noodle House — family dinner', category: 'dining', amount: 68.40, type: 'expense' },
  { id: 't111', date: '2026-11-08', desc: 'Metro Transit — monthly passes', category: 'transport', amount: 96, type: 'expense' },
  { id: 't112', date: '2026-11-09', desc: 'Sunrise Bakery — Sofia’s birthday cake', category: 'dining', amount: 42.50, type: 'expense' },
  { id: 't113', date: '2026-11-10', desc: 'City Water — quarterly bill', category: 'utilities', amount: 74.10, type: 'expense' },
  { id: 't114', date: '2026-11-11', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 164.80, type: 'expense' },
  { id: 't115', date: '2026-11-12', desc: 'Target — winter coats for the kids', category: 'shopping', amount: 132.75, type: 'expense' },
  { id: 't116', date: '2026-11-13', desc: 'Riverside Auto — oil change', category: 'transport', amount: 58.90, type: 'expense' },
  { id: 't117', date: '2026-11-14', desc: 'Brightside Internet', category: 'utilities', amount: 65, type: 'expense' },
  { id: 't118', date: '2026-11-15', desc: 'Paws & Claws — Biscuit’s food', category: 'pets', amount: 48.30, type: 'expense' },
  { id: 't119', date: '2026-11-16', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 139.25, type: 'expense' },
  { id: 't120', date: '2026-11-17', desc: 'Little Owls Daycare — after-school care', category: 'kids', amount: 320, type: 'expense' },
  { id: 't121', date: '2026-11-18', desc: 'Cinema City — family movie night', category: 'entertainment', amount: 46.50, type: 'expense' },
  { id: 't122', date: '2026-11-19', desc: 'Corner Pharmacy — prescriptions', category: 'health', amount: 38.60, type: 'expense' },
  { id: 't123', date: '2026-11-20', desc: 'GreenMart — Thanksgiving shop', category: 'groceries', amount: 186.40, type: 'expense' },
  { id: 't124', date: '2026-11-21', desc: 'Taco Fiesta — takeout Friday', category: 'dining', amount: 34.80, type: 'expense' },
  { id: 't125', date: '2026-11-22', desc: 'Harbor Books — Sofia & Leo books', category: 'kids', amount: 27.95, type: 'expense' },
  { id: 't126', date: '2026-11-23', desc: 'NorthStar Mobile — family plan', category: 'utilities', amount: 88.00, type: 'expense' },
  { id: 't127', date: '2026-11-24', desc: 'Shell — gas, Maya’s car', category: 'transport', amount: 47.35, type: 'expense' },
  { id: 't128', date: '2026-11-25', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 112.90, type: 'expense' },
  { id: 't129', date: '2026-11-26', desc: 'StreamBox + MusicBox — subscriptions', category: 'subscriptions', amount: 27.98, type: 'expense' },
  { id: 't130', date: '2026-11-26', desc: 'Museum of Flight — school trip', category: 'entertainment', amount: 32, type: 'expense' },
  // ---- October 2026: income ----
  { id: 't201', date: '2026-10-01', desc: 'Maya — school district salary', category: 'income', amount: 4200, type: 'income' },
  { id: 't202', date: '2026-10-15', desc: 'Daniel — Alvarez Electric payroll', category: 'income', amount: 4600, type: 'income' },
  { id: 't203', date: '2026-10-22', desc: 'Daniel — side job, garage wiring', category: 'income', amount: 140, type: 'income' },
  // ---- October 2026: spending ----
  { id: 't204', date: '2026-10-01', desc: 'Maple Court Apartments — rent', category: 'housing', amount: 1850, type: 'expense' },
  { id: 't205', date: '2026-10-03', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 152.10, type: 'expense' },
  { id: 't206', date: '2026-10-05', desc: 'City Power & Light — electricity', category: 'utilities', amount: 118.75, type: 'expense' },
  { id: 't207', date: '2026-10-07', desc: 'Shell — gas', category: 'transport', amount: 61.40, type: 'expense' },
  { id: 't208', date: '2026-10-09', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 128.45, type: 'expense' },
  { id: 't209', date: '2026-10-10', desc: 'Pumpkin Patch — fall festival', category: 'entertainment', amount: 54, type: 'expense' },
  { id: 't210', date: '2026-10-12', desc: 'Bright Smiles Dental — Maya cleaning', category: 'health', amount: 60, type: 'expense' },
  { id: 't211', date: '2026-10-14', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 141.90, type: 'expense' },
  { id: 't212', date: '2026-10-16', desc: 'Little Owls Daycare — after-school care', category: 'kids', amount: 320, type: 'expense' },
  { id: 't213', date: '2026-10-17', desc: 'Olive Garden — anniversary dinner', category: 'dining', amount: 96.20, type: 'expense' },
  { id: 't214', date: '2026-10-19', desc: 'Brightside Internet', category: 'utilities', amount: 65, type: 'expense' },
  { id: 't215', date: '2026-10-20', desc: 'NorthStar Mobile — family plan', category: 'utilities', amount: 88, type: 'expense' },
  { id: 't216', date: '2026-10-21', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 136.70, type: 'expense' },
  { id: 't217', date: '2026-10-23', desc: 'Home Depot — faucet repair parts', category: 'shopping', amount: 74.30, type: 'expense' },
  { id: 't218', date: '2026-10-24', desc: 'Paws & Claws — Biscuit’s food + vet', category: 'pets', amount: 92.50, type: 'expense' },
  { id: 't219', date: '2026-10-25', desc: 'StreamBox + MusicBox — subscriptions', category: 'subscriptions', amount: 27.98, type: 'expense' },
  { id: 't220', date: '2026-10-27', desc: 'Shell — gas', category: 'transport', amount: 52.15, type: 'expense' },
  { id: 't221', date: '2026-10-28', desc: 'GreenMart — weekly shop', category: 'groceries', amount: 118.60, type: 'expense' },
  { id: 't222', date: '2026-10-30', desc: 'Corner Pharmacy — flu shots', category: 'health', amount: 45, type: 'expense' },
  { id: 't223', date: '2026-10-31', desc: 'Costume Shop — Halloween outfits', category: 'kids', amount: 58.40, type: 'expense' },
];
