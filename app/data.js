// HomeLedger — the Marlowe household's real ledger.
// One fictional family of four (Daniel & Sofia Marlowe, with Leo, 9, and Maya, 6),
// three months of dated transactions, eight monthly envelopes and three savings
// goals. Every figure below is the single source of truth: envelope spending,
// dashboard totals, the reports chart and the pie are all computed from these
// transactions, so the numbers can never disagree with each other.
//
// Money in: salary $4,850 on the 1st of every month + freelance work.
// Money out: the eight envelopes below. Nothing here is a placeholder.

export const HOUSEHOLD = {
  name: 'The Marlowe Family',
  members: 'Daniel & Sofia, with Leo (9) and Maya (6)',
  currency: 'USD',
  currentMonth: '2026-11',
};

// Monthly envelope budgets. They add up to $3,630; the rest of the month's
// income stays unallocated and lands in savings.
export const ENVELOPES = [
  { name: 'Rent', budget: 1450, color: '#1e4d3a', note: 'Maple Court Apartments, due the 1st' },
  { name: 'Groceries', budget: 620, color: '#2e7d4f', note: 'Weekly shop for four' },
  { name: 'Transport', budget: 180, color: '#7a9e43', note: 'Fuel, metro pass and parking' },
  { name: 'Utilities', budget: 210, color: '#c19a2e', note: 'Electric, water and internet' },
  { name: 'Dining Out', budget: 160, color: '#b4552d', note: 'Eating out, takeaway and coffee' },
  { name: 'Fun', budget: 120, color: '#4a6fa5', note: 'Films, streaming, books and games' },
  { name: 'Health', budget: 90, color: '#8a5a83', note: 'Pharmacy, dentist and gym' },
  { name: 'Savings', budget: 800, color: '#143627', note: 'Moved to savings on the 5th' },
];

// Savings goals. "saved" is what the family has already put aside.
export const GOALS = [
  { id: 'emergency', name: 'Emergency Fund', saved: 3850, target: 5000, note: 'Six months of rent, for real emergencies only' },
  { id: 'holiday', name: 'Family Holiday in Bali', saved: 760, target: 1200, note: 'Flights and a week by the sea, next summer' },
  { id: 'laptop', name: 'New Laptop for Leo', saved: 540, target: 900, note: 'For schoolwork and his first coding lessons' },
];

// Monthly summaries for July–September 2026, before the dated ledger below
// begins. October–December are computed from the transactions themselves.
export const MONTHLY_HISTORY = [
  { month: '2026-07', income: 5170, spent: 3412 },
  { month: '2026-08', income: 5280, spent: 3508 },
  { month: '2026-09', income: 5460, spent: 3295 },
];

// Every transaction, October–December 2026. Amounts are dollars.
// type "income" is money in; type "expense" is money out of an envelope.
export const TRANSACTIONS = [
  // ---- October 2026: income $5,270, spent $3,396.84, left $1,873.16 ----
  { id: 't001', date: '2026-10-01', merchant: 'Northwind Studio — salary', category: 'Income', amount: 4850, type: 'income', note: 'October pay, Daniel' },
  { id: 't002', date: '2026-10-01', merchant: 'Maple Court Apartments', category: 'Rent', amount: 1450, type: 'expense', note: 'October rent' },
  { id: 't003', date: '2026-10-02', merchant: 'Whole Foods Market', category: 'Groceries', amount: 94.2, type: 'expense', note: 'Weekly shop' },
  { id: 't004', date: '2026-10-03', merchant: 'Shell Fuel', category: 'Transport', amount: 42, type: 'expense', note: 'Full tank' },
  { id: 't005', date: '2026-10-05', merchant: 'City Metro', category: 'Transport', amount: 28, type: 'expense', note: 'Monthly metro pass' },
  { id: 't006', date: '2026-10-05', merchant: 'Transfer to savings', category: 'Savings', amount: 800, type: 'expense', note: 'Automatic transfer' },
  { id: 't007', date: '2026-10-06', merchant: 'The Corner Bistro', category: 'Dining Out', amount: 36.4, type: 'expense', note: 'Dinner for two' },
  { id: 't008', date: '2026-10-07', merchant: 'Power & Light Co.', category: 'Utilities', amount: 88.9, type: 'expense', note: 'September electricity' },
  { id: 't009', date: '2026-10-08', merchant: 'Aqua Municipal Water', category: 'Utilities', amount: 47.5, type: 'expense', note: 'Water bill' },
  { id: 't010', date: '2026-10-09', merchant: 'Trader Joe’s', category: 'Groceries', amount: 118.45, type: 'expense', note: 'Weekly shop' },
  { id: 't011', date: '2026-10-09', merchant: 'StreamFlix', category: 'Fun', amount: 15.99, type: 'expense', note: 'Monthly subscription' },
  { id: 't012', date: '2026-10-10', merchant: 'Riverside Cinema', category: 'Fun', amount: 24, type: 'expense', note: 'Family film night' },
  { id: 't013', date: '2026-10-11', merchant: 'City Pharmacy', category: 'Health', amount: 18.2, type: 'expense', note: 'Cough syrup and plasters' },
  { id: 't014', date: '2026-10-12', merchant: 'Sushi Yama', category: 'Dining Out', amount: 29.8, type: 'expense', note: 'Lunch with Sofia' },
  { id: 't015', date: '2026-10-13', merchant: 'Shell Fuel', category: 'Transport', amount: 36.75, type: 'expense', note: 'Full tank' },
  { id: 't016', date: '2026-10-14', merchant: 'NorthNet Internet', category: 'Utilities', amount: 59.8, type: 'expense', note: 'Broadband, October' },
  { id: 't017', date: '2026-10-15', merchant: 'Freelance — logo design', category: 'Income', amount: 420, type: 'income', note: 'Sofia, client work' },
  { id: 't018', date: '2026-10-16', merchant: 'Green Grocer', category: 'Groceries', amount: 87.3, type: 'expense', note: 'Weekly shop' },
  { id: 't019', date: '2026-10-17', merchant: 'IronWorks Gym', category: 'Health', amount: 40, type: 'expense', note: 'Monthly membership' },
  { id: 't020', date: '2026-10-19', merchant: 'City Parking', category: 'Transport', amount: 12, type: 'expense', note: 'Downtown parking' },
  { id: 't021', date: '2026-10-20', merchant: 'Pizza Napoli', category: 'Dining Out', amount: 41.15, type: 'expense', note: 'Friday pizza night' },
  { id: 't022', date: '2026-10-23', merchant: 'Whole Foods Market', category: 'Groceries', amount: 132.65, type: 'expense', note: 'Weekly shop + Halloween treats' },
  { id: 't023', date: '2026-10-24', merchant: 'Grand Hall Concerts', category: 'Fun', amount: 56.5, type: 'expense', note: 'Two concert tickets' },
  { id: 't024', date: '2026-10-27', merchant: 'Shell Fuel', category: 'Transport', amount: 30, type: 'expense', note: 'Top-up' },
  { id: 't025', date: '2026-10-28', merchant: 'Burger Barn', category: 'Dining Out', amount: 27.25, type: 'expense', note: 'Kids’ lunch' },
  { id: 't026', date: '2026-10-30', merchant: 'Trader Joe’s', category: 'Groceries', amount: 80, type: 'expense', note: 'Weekly shop' },
  // ---- November 2026: income $5,460, spent $3,482.35, left $1,977.65 ----
  { id: 't027', date: '2026-11-01', merchant: 'Northwind Studio — salary', category: 'Income', amount: 4850, type: 'income', note: 'November pay, Daniel' },
  { id: 't028', date: '2026-11-01', merchant: 'Maple Court Apartments', category: 'Rent', amount: 1450, type: 'expense', note: 'November rent' },
  { id: 't029', date: '2026-11-02', merchant: 'Shell Fuel', category: 'Transport', amount: 45, type: 'expense', note: 'Full tank' },
  { id: 't030', date: '2026-11-03', merchant: 'Whole Foods Market', category: 'Groceries', amount: 86.4, type: 'expense', note: 'Weekly shop' },
  { id: 't031', date: '2026-11-04', merchant: 'The Corner Bistro', category: 'Dining Out', amount: 42.5, type: 'expense', note: 'Dinner for two' },
  { id: 't032', date: '2026-11-05', merchant: 'Transfer to savings', category: 'Savings', amount: 800, type: 'expense', note: 'Automatic transfer' },
  { id: 't033', date: '2026-11-05', merchant: 'City Pharmacy', category: 'Health', amount: 22.4, type: 'expense', note: 'Prescription refill' },
  { id: 't034', date: '2026-11-06', merchant: 'City Metro', category: 'Transport', amount: 28, type: 'expense', note: 'Monthly metro pass' },
  { id: 't035', date: '2026-11-07', merchant: 'Riverside Cinema', category: 'Fun', amount: 28, type: 'expense', note: 'Family film night' },
  { id: 't036', date: '2026-11-08', merchant: 'Power & Light Co.', category: 'Utilities', amount: 82.1, type: 'expense', note: 'October electricity' },
  { id: 't037', date: '2026-11-09', merchant: 'Aqua Municipal Water', category: 'Utilities', amount: 41.25, type: 'expense', note: 'Water bill' },
  { id: 't038', date: '2026-11-09', merchant: 'StreamFlix', category: 'Fun', amount: 15.99, type: 'expense', note: 'Monthly subscription' },
  { id: 't039', date: '2026-11-10', merchant: 'Trader Joe’s', category: 'Groceries', amount: 124.75, type: 'expense', note: 'Weekly shop' },
  { id: 't040', date: '2026-11-11', merchant: 'Sushi Yama', category: 'Dining Out', amount: 38.75, type: 'expense', note: 'Lunch with Sofia' },
  { id: 't041', date: '2026-11-12', merchant: 'Shell Fuel', category: 'Transport', amount: 38.5, type: 'expense', note: 'Full tank' },
  { id: 't042', date: '2026-11-13', merchant: 'BrightSmile Dental', category: 'Health', amount: 35, type: 'expense', note: 'Leo’s check-up' },
  { id: 't043', date: '2026-11-14', merchant: 'Freelance — website build', category: 'Income', amount: 610, type: 'income', note: 'Sofia, client work' },
  { id: 't044', date: '2026-11-15', merchant: 'NorthNet Internet', category: 'Utilities', amount: 59.8, type: 'expense', note: 'Broadband, November' },
  { id: 't045', date: '2026-11-15', merchant: 'Pizza Napoli', category: 'Dining Out', amount: 28.9, type: 'expense', note: 'Friday pizza night' },
  { id: 't046', date: '2026-11-16', merchant: 'BookHaven', category: 'Fun', amount: 24.5, type: 'expense', note: 'Two picture books for Maya' },
  { id: 't047', date: '2026-11-17', merchant: 'Green Grocer', category: 'Groceries', amount: 98.2, type: 'expense', note: 'Weekly shop' },
  { id: 't048', date: '2026-11-18', merchant: 'City Parking', category: 'Transport', amount: 15, type: 'expense', note: 'Downtown parking' },
  { id: 't049', date: '2026-11-20', merchant: 'City Pharmacy', category: 'Health', amount: 7.1, type: 'expense', note: 'Vitamins' },
  { id: 't050', date: '2026-11-21', merchant: 'Riverside Café', category: 'Dining Out', amount: 35.25, type: 'expense', note: 'Brunch with friends' },
  { id: 't051', date: '2026-11-23', merchant: 'GameHub', category: 'Fun', amount: 43.51, type: 'expense', note: 'Board game for Leo' },
  { id: 't052', date: '2026-11-24', merchant: 'Whole Foods Market', category: 'Groceries', amount: 142.3, type: 'expense', note: 'Thanksgiving shop' },
  { id: 't053', date: '2026-11-26', merchant: 'Shell Fuel', category: 'Transport', amount: 30, type: 'expense', note: 'Top-up' },
  { id: 't054', date: '2026-11-27', merchant: 'Burger Barn', category: 'Dining Out', amount: 27, type: 'expense', note: 'Kids’ lunch' },
  { id: 't055', date: '2026-11-28', merchant: 'Trader Joe’s', category: 'Groceries', amount: 92.15, type: 'expense', note: 'Weekly shop' },
  // ---- December 2026 (first week): income $5,170, spent $2,537.95 so far ----
  { id: 't056', date: '2026-12-01', merchant: 'Northwind Studio — salary', category: 'Income', amount: 4850, type: 'income', note: 'December pay, Daniel' },
  { id: 't057', date: '2026-12-01', merchant: 'Maple Court Apartments', category: 'Rent', amount: 1450, type: 'expense', note: 'December rent' },
  { id: 't058', date: '2026-12-01', merchant: 'Transfer to savings', category: 'Savings', amount: 800, type: 'expense', note: 'Automatic transfer' },
  { id: 't059', date: '2026-12-02', merchant: 'Shell Fuel', category: 'Transport', amount: 42, type: 'expense', note: 'Full tank' },
  { id: 't060', date: '2026-12-03', merchant: 'Freelance — brand refresh', category: 'Income', amount: 320, type: 'income', note: 'Sofia, client work' },
  { id: 't061', date: '2026-12-03', merchant: 'Whole Foods Market', category: 'Groceries', amount: 96.4, type: 'expense', note: 'Weekly shop' },
  { id: 't062', date: '2026-12-04', merchant: 'NorthNet Internet', category: 'Utilities', amount: 59.8, type: 'expense', note: 'Broadband, December' },
  { id: 't063', date: '2026-12-05', merchant: 'Trader Joe’s', category: 'Groceries', amount: 58.25, type: 'expense', note: 'Weekly shop' },
  { id: 't064', date: '2026-12-06', merchant: 'The Corner Bistro', category: 'Dining Out', amount: 31.5, type: 'expense', note: 'Sunday lunch' },
];
