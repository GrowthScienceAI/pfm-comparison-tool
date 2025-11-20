export interface AppData {
    name: string;
    icon: string; // Just a letter for now as per PRD
    color: string;
    features: string[];
    description?: string;
    price?: string;
    url?: string;
}

export const apps: AppData[] = [
    {
        name: "Monarch",
        icon: "M",
        color: "bg-blue-600",
        features: ["Bank Sync", "Net Worth", "Bills", "Web", "Mobile", "Sankey", "Forecasting", "Advisor Access", "Couple Share"],
        description: "All-in-one platform for tracking, budgeting, and planning.",
        price: "$14.99/mo",
        url: "https://www.monarchmoney.com"
    },
    {
        name: "Copilot",
        icon: "C",
        color: "bg-gray-900",
        features: ["Bank Sync", "Bills", "Net Worth", "Mac", "Mobile", "FinanceKit", "AI Categorization", "Crypto", "Privacy Focus"],
        description: "Native Apple experience with AI-powered categorization.",
        price: "$13/mo",
        url: "https://copilot.money"
    },
    {
        name: "PocketMoney",
        icon: "P",
        color: "bg-green-600",
        features: ["Manual Entry", "Receipts", "Invoicing", "Mac", "Mobile", "Watch", "Local Storage", "Multi-Currency", "Import/Export"],
        description: "Powerful finance manager for iOS and Mac.",
        price: "Freemium",
        url: "https://pocketmoney.com"
    },
    {
        name: "YNAB",
        icon: "Y",
        color: "bg-indigo-600",
        features: ["Zero-Based Budget", "Goals", "Web", "Mobile", "Reconciliation", "Couple Share"],
        description: "Zero-based budgeting to help you gain control of your money.",
        price: "$14.99/mo",
        url: "https://www.ynab.com"
    },
    {
        name: "Rocket",
        icon: "R",
        color: "bg-red-500",
        features: ["Bill Negotiation", "Sub Cancellation", "Web", "Mobile", "Credit Score", "Net Worth"],
        description: "Manage subscriptions and negotiate bills.",
        price: "Freemium",
        url: "https://rocketmoney.com"
    },
    {
        name: "Simplifi",
        icon: "S",
        color: "bg-blue-500",
        features: ["Spending Plan", "Bills", "Web", "Mobile", "Net Worth"],
        description: "Smarter budgeting and savings from Quicken.",
        price: "$5.99/mo",
        url: "https://www.quicken.com/simplifi"
    },
    {
        name: "PocketGuard",
        icon: "P",
        color: "bg-emerald-500",
        features: ["Debt Payoff Plan", "Web", "Mobile", "Lifetime Pricing", "Bill Tracking"],
        description: "Control your finances and pay off debt.",
        price: "Freemium",
        url: "https://pocketguard.com"
    },
    {
        name: "Goodbudget",
        icon: "G",
        color: "bg-green-700",
        features: ["Envelope Method", "Web", "Mobile", "Free Plan", "Couple Share"],
        description: "Envelope budgeting for the modern age.",
        price: "Freemium",
        url: "https://goodbudget.com"
    },
    {
        name: "Empower",
        icon: "E",
        color: "bg-blue-800",
        features: ["Investing", "Net Worth", "Retirement", "Web", "Mobile", "Advisor Access", "Free Plan"],
        description: "Wealth management and net worth tracking.",
        price: "Free",
        url: "https://www.empower.com"
    },
    {
        name: "Honeydue",
        icon: "H",
        color: "bg-purple-500",
        features: ["Couple Share", "Bills", "Mobile", "Free Plan"],
        description: "Finance app for couples.",
        price: "Free",
        url: "https://www.honeydue.com"
    },
    {
        name: "EveryDollar",
        icon: "E",
        color: "bg-green-500",
        features: ["Zero-Based Budget", "Web", "Mobile", "Free Plan", "Manual Entry"],
        description: "Budgeting app based on Dave Ramsey's principles.",
        price: "Freemium",
        url: "https://www.everydollar.com"
    },
    {
        name: "Tiller",
        icon: "T",
        color: "bg-slate-800",
        features: ["Spreadsheet Sync", "Web", "Auto-Export", "Custom Reports"],
        description: "Financial feeds for Google Sheets and Excel.",
        price: "$79/yr",
        url: "https://www.tillerhq.com"
    },
    {
        name: "Lunch Money",
        icon: "L",
        color: "bg-yellow-500",
        features: ["Multi-Currency", "Crypto", "Web", "Privacy Focus", "Import/Export"],
        description: "Delightfully simple multicurrency budgeting.",
        price: "$10/mo",
        url: "https://lunchmoney.app"
    },
    {
        name: "Actual",
        icon: "A",
        color: "bg-violet-600",
        features: ["Zero-Based", "Local First", "Web", "Self-Hostable", "Privacy Focus"],
        description: "Local-first personal finance system.",
        price: "Free (Open Source)",
        url: "https://actualbudget.com"
    },
    {
        name: "Banktivity",
        icon: "B",
        color: "bg-blue-400",
        features: ["Envelope", "Investing", "Mac", "Mobile", "Forecasting"],
        description: "Comprehensive finance management for Mac.",
        price: "$4.99/mo",
        url: "https://www.banktivity.com"
    },
    {
        name: "MoneyWiz",
        icon: "M",
        color: "bg-blue-600",
        features: ["Crypto", "Investing", "Mac", "Mobile", "Manual Entry", "Multi-Currency"],
        description: "Advanced finance tracker with crypto support.",
        price: "Freemium",
        url: "https://wiz.money"
    },
    {
        name: "Buxfer",
        icon: "B",
        color: "bg-sky-600",
        features: ["Forecasting", "Investing", "Web", "Free Plan"],
        description: "See all your accounts in one place.",
        price: "Freemium",
        url: "https://www.buxfer.com"
    },
    {
        name: "Fudget",
        icon: "F",
        color: "bg-orange-500",
        features: ["Manual Entry", "List-Based", "Mobile", "Free Plan", "Local Storage"],
        description: "Simple, fast budgeting.",
        price: "Freemium",
        url: "https://www.fudget.com"
    }
];

export const featureCategories = {
    "Core": ["Bank Sync", "Net Worth", "Bills", "Manual Entry", "Zero-Based Budget", "Envelope Method", "Spending Plan", "Debt Payoff Plan", "Investing", "Retirement", "Spreadsheet Sync", "Zero-Based", "Envelope", "List-Based"],
    "Platform": ["Web", "Mobile", "Mac", "Watch", "FinanceKit"],
    "Privacy": ["Privacy Focus", "Local Storage", "Local First", "Self-Hostable"],
    "Business": ["Invoicing", "Receipts", "Import/Export", "Auto-Export"],
    "Niche": ["Crypto", "Sankey", "Forecasting", "Advisor Access", "Couple Share", "AI Categorization", "Bill Negotiation", "Sub Cancellation", "Credit Score", "Lifetime Pricing", "Free Plan", "Multi-Currency", "Custom Reports"]
};
