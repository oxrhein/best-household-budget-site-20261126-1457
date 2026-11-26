// Hearth Ledger — the Alvarez household's sample data for November 2026.
// Every figure is invented sample data for the demo household: two working
// parents, two children, one home in Austin, Texas. The site lets the user
// edit all of it; edits are kept in the browser's local storage.

export const HOUSEHOLD = {
  name: "The Alvarez household",
  members: "Maya & Daniel Alvarez, Leo (9) and Sofia (6)",
  home: "Austin, Texas",
  month: "November 2026",
  currency: "USD",
};

export const INCOME_SOURCES = [
  { id: "maya", label: "Maya — school nurse, take-home pay", amount: 3900 },
  { id: "daniel", label: "Daniel — delivery driver, take-home pay", amount: 2950 },
];

// Budget categories. "group" is needs / wants / savings for the 50/30/20 view.
export const CATEGORIES = [
  { id: "housing", name: "Housing", group: "needs", color: "#14532d", planned: 1850 },
  { id: "groceries", name: "Groceries", group: "needs", color: "#2f6f8f", planned: 720 },
  { id: "transport", name: "Transport", group: "needs", color: "#5b7a3a", planned: 380 },
  { id: "utilities", name: "Utilities", group: "needs", color: "#7a5c2e", planned: 310 },
  { id: "health", name: "Health", group: "needs", color: "#8a4b6e", planned: 260 },
  { id: "kids", name: "Kids & school", group: "needs", color: "#4a6fa5", planned: 320 },
  { id: "dining", name: "Dining out", group: "wants", color: "#c77f1a", planned: 240 },
  { id: "fun", name: "Fun & leisure", group: "wants", color: "#b3402e", planned: 200 },
  { id: "clothing", name: "Clothing", group: "wants", color: "#6b5b95", planned: 120 },
  { id: "subscriptions", name: "Subscriptions", group: "wants", color: "#3d8a7a", planned: 86 },
  { id: "other", name: "Other", group: "wants", color: "#8a8a7a", planned: 150 },
  { id: "savings", name: "Savings transfer", group: "savings", color: "#2e7d32", planned: 1200 },
];

export const MONTHS = [
  { key: "2026-06", label: "June 2026", income: 6850, spent: 5420 },
  { key: "2026-07", label: "July 2026", income: 6850, spent: 5910 },
  { key: "2026-08", label: "August 2026", income: 6850, spent: 6180 },
  { key: "2026-09", label: "September 2026", income: 6850, spent: 5640 },
  { key: "2026-10", label: "October 2026", income: 6850, spent: 5720 },
  { key: "2026-11", label: "November 2026", income: 6850, spent: 5226 },
];

// November 2026 spending, newest first in the list below.
export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-25", note: "Weekly shop — H-E-B", category: "groceries", amount: 89.30 },
  { id: "t02", date: "2026-11-24", note: "Sofia's art class (monthly)", category: "kids", amount: 45.00 },
  { id: "t03", date: "2026-11-23", note: "Pizza night with the kids", category: "dining", amount: 38.75 },
  { id: "t04", date: "2026-11-22", note: "Gas — Shell", category: "transport", amount: 52.30 },
  { id: "t05", date: "2026-11-22", note: "Zoo tickets, family day", category: "fun", amount: 56.00 },
  { id: "t06", date: "2026-11-21", note: "Weekly shop — H-E-B", category: "groceries", amount: 118.55 },
  { id: "t07", date: "2026-11-20", note: "Mobile phones — T-Mobile", category: "utilities", amount: 112.00 },
  { id: "t08", date: "2026-11-19", note: "Leo's new trainers", category: "kids", amount: 64.99 },
  { id: "t09", date: "2026-11-18", note: "Car insurance — monthly premium", category: "transport", amount: 148.50 },
  { id: "t10", date: "2026-11-18", note: "Pharmacy — Sofia's inhaler refill", category: "health", amount: 34.60 },
  { id: "t11", date: "2026-11-17", note: "Takeaway tacos", category: "dining", amount: 27.90 },
  { id: "t12", date: "2026-11-15", note: "Weekly shop — H-E-B", category: "groceries", amount: 132.80 },
  { id: "t13", date: "2026-11-15", note: "Water bill — City of Austin", category: "utilities", amount: 68.40 },
  { id: "t14", date: "2026-11-14", note: "Movie night — tickets & popcorn", category: "fun", amount: 42.00 },
  { id: "t15", date: "2026-11-13", note: "School lunches — November", category: "kids", amount: 120.00 },
  { id: "t16", date: "2026-11-12", note: "Electric bill — Austin Energy", category: "utilities", amount: 142.18 },
  { id: "t17", date: "2026-11-11", note: "Dentist copay — Maya", category: "health", amount: 85.00 },
  { id: "t18", date: "2026-11-10", note: "Gym — monthly membership", category: "health", amount: 39.00 },
  { id: "t19", date: "2026-11-09", note: "Weekly shop — H-E-B", category: "groceries", amount: 96.45 },
  { id: "t20", date: "2026-11-08", note: "Internet — Spectrum", category: "utilities", amount: 79.99 },
  { id: "t21", date: "2026-11-08", note: "Daniel's work shirts", category: "clothing", amount: 89.99 },
  { id: "t22", date: "2026-11-07", note: "Gas — H-E-B fuel", category: "transport", amount: 48.00 },
  { id: "t23", date: "2026-11-06", note: "Board game — family night", category: "fun", amount: 29.99 },
  { id: "t24", date: "2026-11-05", note: "Monthly transfer to savings", category: "savings", amount: 1200.00 },
  { id: "t25", date: "2026-11-05", note: "Streaming, music & cloud", category: "subscriptions", amount: 29.47 },
  { id: "t26", date: "2026-11-04", note: "Weekly shop — H-E-B", category: "groceries", amount: 148.20 },
  { id: "t27", date: "2026-11-03", note: "Birthday gift for Grandma Rosa", category: "other", amount: 40.00 },
  { id: "t28", date: "2026-11-02", note: "Leaky tap — plumber call-out", category: "other", amount: 75.00 },
  { id: "t29", date: "2026-11-02", note: "Lunch out — Maya & Daniel", category: "dining", amount: 54.20 },
  { id: "t30", date: "2026-11-01", note: "Rent — November", category: "housing", amount: 1850.00 },
  { id: "t31", date: "2026-11-01", note: "Bus passes — Leo & Sofia", category: "transport", amount: 45.00 },
  { id: "t32", date: "2026-11-01", note: "Vitamins & first-aid kit", category: "health", amount: 22.40 },
];

// Recurring monthly bills. "paid" is the November state; the user toggles it.
export const BILLS = [
  { id: "b01", name: "Rent", detail: "Due the 1st · bank transfer", amount: 1850.00, dueDay: 1, autopay: true, paid: true },
  { id: "b02", name: "Streaming, music & cloud", detail: "Due the 5th · card", amount: 29.47, dueDay: 5, autopay: true, paid: true },
  { id: "b03", name: "Internet — Spectrum", detail: "Due the 8th · autopay", amount: 79.99, dueDay: 8, autopay: true, paid: true },
  { id: "b04", name: "Gym — monthly membership", detail: "Due the 10th · card", amount: 39.00, dueDay: 10, autopay: true, paid: true },
  { id: "b05", name: "Electric — Austin Energy", detail: "Due the 12th · varies with use", amount: 142.18, dueDay: 12, autopay: false, paid: true },
  { id: "b06", name: "Water — City of Austin", detail: "Due the 15th · varies with use", amount: 68.40, dueDay: 15, autopay: false, paid: true },
  { id: "b07", name: "Car insurance", detail: "Due the 18th · autopay", amount: 148.50, dueDay: 18, autopay: true, paid: true },
  { id: "b08", name: "Mobile phones — T-Mobile", detail: "Due the 20th · autopay", amount: 112.00, dueDay: 20, autopay: true, paid: true },
  { id: "b09", name: "Cloud storage", detail: "Due the 22nd · card", amount: 2.99, dueDay: 22, autopay: true, paid: false },
  { id: "b10", name: "Home insurance", detail: "Due the 26th · annual split monthly", amount: 96.00, dueDay: 26, autopay: true, paid: false },
];

export const GOALS = [
  { id: "g01", name: "Emergency fund", detail: "Three months of essentials, for the month nobody plans for.", target: 10000, saved: 6400, monthly: 400 },
  { id: "g02", name: "Summer vacation — Gulf Coast", detail: "A week by the sea with Leo and Sofia, July 2027.", target: 3500, saved: 2150, monthly: 200 },
  { id: "g03", name: "Next family car", detail: "Replace the 2014 Civic before it strands us again.", target: 12000, saved: 4800, monthly: 300 },
  { id: "g04", name: "College fund — Leo & Sofia", detail: "A little every month, started when Sofia was born.", target: 25000, saved: 9300, monthly: 300 },
];

export const TIPS = [
  { title: "Pay yourself first", text: "Move money to savings on payday, before anything else. The Alvarez transfer of $1,200 leaves on the 5th of every month — treat it like a bill you cannot skip." },
  { title: "Give every dollar a job", text: "A budget is not a diet, it is a plan. When income is assigned to housing, food, fun and savings up front, there is nothing left to argue about at the till." },
  { title: "Hold a weekly money date", text: "Twenty minutes every Sunday: check what came in, what went out, and what is due this week. Maya and Daniel do theirs over coffee while the kids watch cartoons." },
  { title: "Use the 50/30/20 rule as a compass, not a cage", text: "Aim for about 50% needs, 30% wants and 20% savings. If rent pushes needs over 50%, shrink wants first — never savings, unless an emergency says otherwise." },
  { title: "Keep one month of breathing room", text: "An unassigned cushion of a few hundred dollars absorbs the plumber, the birthday gift and the flat tyre without touching the emergency fund." },
  { title: "Review, don't guilt-trip", text: "A month over budget is information, not failure. August ran $330 over plan on school costs — the plan for next August now carries a school line of its own." },
];
