import React, { useState } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
    LineChart, Line
} from 'recharts';
import {
    Shield,
    Trophy,
    Target,
    Users,
    DollarSign,
    Lock,
    Zap,
    BookOpen,
    Search,
    CheckCircle,
    AlertTriangle,
    ChevronRight,
    Menu,
    X,
    TrendingUp,
    Briefcase
} from 'lucide-react';

// --- Data Sets ---

const marketGrowthData = [
    { year: '2024', value: 1.28, type: 'Actual' },
    { year: '2025', value: 1.35, type: 'Projected' },
    { year: '2026', value: 1.45, type: 'Projected' },
    { year: '2028', value: 1.66, type: 'Projected' },
    { year: '2030', value: 1.90, type: 'Projected' },
    { year: '2032', value: 2.19, type: 'Projected' },
];

const nilMarketData = [
    { name: 'Brand Deals', value: 1200 },
    { name: 'Collectives', value: 400 },
    { name: 'Direct School', value: 70 },
];

const competitorRadarData = [
    { subject: 'Privacy Focus', A: 60, B: 70, C: 40, D: 100, fullMark: 100 },
    { subject: 'Manual UX', A: 40, B: 50, C: 30, D: 95, fullMark: 100 },
    { subject: 'Automation', A: 95, B: 90, C: 90, D: 20, fullMark: 100 },
    { subject: 'Education', A: 30, B: 20, C: 40, D: 90, fullMark: 100 },
    { subject: 'Cost (Low)', A: 20, B: 20, C: 50, D: 80, fullMark: 100 },
    { subject: 'NIL Specific', A: 0, B: 0, C: 0, D: 100, fullMark: 100 },
];

const competitorTable = [
    { name: 'Copilot Money', price: '$95/yr', bankSync: 'Required', platform: 'iOS/Mac Only', privacy: 'High (Encrypted)', manual: 'Secondary Feature' },
    { name: 'Monarch Money', price: '$100/yr', bankSync: 'Core', platform: 'Web/iOS/Android', privacy: 'High (No Sell)', manual: 'Supported' },
    { name: 'Rocket Money', price: '$4-12/mo', bankSync: 'Required', platform: 'All', privacy: 'Medium (Offers)', manual: 'Limited' },
    { name: 'YNAB', price: '$99/yr', bankSync: 'Optional', platform: 'All', privacy: 'High', manual: 'High Friction' },
    { name: 'Your App', price: 'Lifetime', bankSync: 'No', platform: 'All', privacy: 'Maximum', manual: 'Primary Flow' },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

// --- Components ---

const SectionHeader = ({ title, icon: Icon, subtitle }: { title: string, icon: any, subtitle?: string }) => (
    <div className="mb-6 border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <Icon size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        </div>
        {subtitle && <p className="text-slate-600 ml-11">{subtitle}</p>}
    </div>
);

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 ${className}`}>
        {children}
    </div>
);

const Badge = ({ children, type = 'neutral' }: { children: React.ReactNode, type?: 'success' | 'warning' | 'danger' | 'neutral' | 'blue' }) => {
    const styles = {
        success: 'bg-emerald-100 text-emerald-800',
        warning: 'bg-amber-100 text-amber-800',
        danger: 'bg-rose-100 text-rose-800',
        neutral: 'bg-slate-100 text-slate-800',
        blue: 'bg-blue-100 text-blue-800',
    };
    return (
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[type]}`}>
            {children}
        </span>
    );
};

// --- Main App ---

export default function MarketResearchDashboard() {
    const [activeTab, setActiveTab] = useState('market');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Revenue Calculator State
    const [users, setUsers] = useState(1000);
    const [priceSaaS, setPriceSaaS] = useState(100);
    const [priceLifetime, setPriceLifetime] = useState(200);
    const [churnRate, setChurnRate] = useState(15);

    const calculateRevenue = () => {
        let saasData = [];
        let lifetimeData = [];
        let currentUsers = users;

        for (let year = 1; year <= 5; year++) {
            // SaaS Revenue
            const annualRev = currentUsers * priceSaaS;
            saasData.push({ year: `Year ${year}`, amount: annualRev, type: 'Subscription' });
            currentUsers = currentUsers * (1 - churnRate / 100); // Churn decay

            // Lifetime Revenue (All upfront, no recurring)
            // Assuming minimal maintenance cost for simplicity, just comparing top line
            lifetimeData.push({ year: `Year ${year}`, amount: year === 1 ? users * priceLifetime : 0, type: 'Lifetime' });
        }
        return { saasData, lifetimeData };
    };

    const { saasData, lifetimeData } = calculateRevenue();

    const NavItem = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
        <button
            onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
        >
            <Icon size={20} />
            <span className="font-medium">{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col md:flex-row">

            {/* Mobile Header */}
            <div className="md:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-20">
                <div className="flex items-center gap-2">
                    <Shield className="text-blue-600" />
                    <span className="font-bold text-lg">FinResearch</span>
                </div>
                <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-slate-600">
                    {sidebarOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Sidebar */}
            <aside className={`
        fixed inset-y-0 left-0 z-10 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out
        md:translate-x-0 md:relative md:block
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="bg-blue-600 p-2 rounded-lg text-white">
                            <TrendingUp size={24} />
                        </div>
                        <div>
                            <h1 className="font-bold text-xl leading-tight">PFM Market</h1>
                            <p className="text-xs text-slate-500">Research & Strategy</p>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <NavItem id="market" icon={Target} label="Market Opportunity" />
                        <NavItem id="competitors" icon={Users} label="Competitive Landscape" />
                        <NavItem id="privacy" icon={Lock} label="Privacy & Data" />
                        <NavItem id="monetization" icon={DollarSign} label="Revenue Model" />
                        <NavItem id="launch" icon={Zap} label="Launch Playbook" />
                    </nav>
                </div>

                <div className="absolute bottom-0 w-full p-6 border-t border-slate-100">
                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                        <p className="text-xs text-slate-500 mb-1 uppercase font-semibold">Target Niche</p>
                        <p className="font-medium text-sm">NCAA Athletes (NIL)</p>
                        <p className="font-medium text-sm mt-1">& Privacy Advocates</p>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">

                {/* MARKET OPPORTUNITY TAB */}
                {activeTab === 'market' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        <SectionHeader
                            title="Market Opportunity & Sizing"
                            icon={Target}
                            subtitle="Global Personal Finance Software Market & The NIL Niche"
                        />

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Key Stats */}
                            <Card className="lg:col-span-1 bg-gradient-to-br from-blue-600 to-blue-700 text-white border-none">
                                <div className="h-full flex flex-col justify-between">
                                    <div>
                                        <p className="text-blue-100 font-medium mb-1">Target User Base</p>
                                        <h3 className="text-4xl font-bold mb-4">554,298</h3>
                                        <p className="text-blue-100 text-sm">Total NCAA Student-Athletes (2024-25)</p>
                                    </div>
                                    <div className="mt-8">
                                        <div className="flex items-center gap-2 mb-2">
                                            <Trophy className="text-yellow-300" size={20} />
                                            <span className="font-bold text-lg">$1.67 Billion</span>
                                        </div>
                                        <p className="text-blue-100 text-sm">Projected NIL Market Value</p>
                                    </div>
                                </div>
                            </Card>

                            {/* Market Growth Chart */}
                            <Card className="lg:col-span-2">
                                <h3 className="font-bold text-lg mb-4">Global PFM Market Growth (Billions USD)</h3>
                                <div className="h-64 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={marketGrowthData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                            <XAxis dataKey="year" axisLine={false} tickLine={false} />
                                            <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}B`} />
                                            <Tooltip
                                                cursor={{ fill: '#f1f5f9' }}
                                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                            />
                                            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </Card>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card>
                                <h3 className="font-bold text-lg mb-4">Why the NIL Niche?</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="text-emerald-500 shrink-0 mt-1" size={18} />
                                        <div>
                                            <span className="font-bold block text-sm">Compliance Pain Point</span>
                                            <span className="text-slate-600 text-sm">Students receiving 1099s for the first time have zero tooling. General PFM apps do not handle "Set aside 30% for tax" logic for variable income.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="text-emerald-500 shrink-0 mt-1" size={18} />
                                        <div>
                                            <span className="font-bold block text-sm">Underserved Demographic</span>
                                            <span className="text-slate-600 text-sm">60% of student-athletes enter college without financial literacy. A "Privacy-First" educational tool builds trust where banks fail.</span>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="text-emerald-500 shrink-0 mt-1" size={18} />
                                        <div>
                                            <span className="font-bold block text-sm">High Viral Potential</span>
                                            <span className="text-slate-600 text-sm">Locker room referrals are powerful. Capturing one team leader can capture the whole roster.</span>
                                        </div>
                                    </li>
                                </ul>
                            </Card>

                            <Card>
                                <h3 className="font-bold text-lg mb-4">NIL Deal Breakdown (Est.)</h3>
                                <div className="h-64 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={nilMarketData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {nilMarketData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend verticalAlign="bottom" height={36} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <p className="text-center text-xs text-slate-500 mt-2">Source: Opendorse / NCAA Projections 2025</p>
                            </Card>
                        </div>
                    </div>
                )}

                {/* COMPETITORS TAB */}
                {activeTab === 'competitors' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        <SectionHeader
                            title="Competitive Landscape"
                            icon={Users}
                            subtitle="Comparison against Market Leaders (Copilot, Monarch, YNAB)"
                        />

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <Card className="lg:col-span-2">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-bold text-lg">Strategic Positioning Radar</h3>
                                    <div className="flex gap-4 text-xs">
                                        <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-full"></div> Your App</div>
                                        <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-300 rounded-full"></div> Competitors</div>
                                    </div>
                                </div>
                                <div className="h-80 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={competitorRadarData}>
                                            <PolarGrid stroke="#e2e8f0" />
                                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                            <Radar name="Competitors (Avg)" dataKey="B" stroke="#cbd5e1" fill="#cbd5e1" fillOpacity={0.3} />
                                            <Radar name="Your App" dataKey="D" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
                                            <Tooltip />
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </div>
                            </Card>

                            <Card className="bg-slate-900 text-white">
                                <h3 className="font-bold text-lg mb-4 text-blue-400">The Manual Entry Opportunity</h3>
                                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                                    Market leaders optimize for <span className="text-white font-semibold">Bank Sync</span>. Manual entry is hidden in sub-menus.
                                </p>
                                <div className="space-y-6">
                                    <div>
                                        <h4 className="font-bold text-sm text-white mb-1">Competitor UX</h4>
                                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-red-500 w-[30%]"></div>
                                        </div>
                                        <p className="text-xs text-slate-400 mt-1">3-5 taps to add a transaction.</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm text-blue-400 mb-1">Your App UX</h4>
                                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[95%]"></div>
                                        </div>
                                        <p className="text-xs text-slate-400 mt-1">1 tap. Calculator interface. Immediate.</p>
                                    </div>
                                </div>
                            </Card>
                        </div>

                        <Card className="overflow-x-auto">
                            <h3 className="font-bold text-lg mb-4">Direct Comparison Matrix</h3>
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="px-6 py-3 font-semibold">App</th>
                                        <th className="px-6 py-3 font-semibold">Pricing</th>
                                        <th className="px-6 py-3 font-semibold">Bank Sync</th>
                                        <th className="px-6 py-3 font-semibold">Privacy</th>
                                        <th className="px-6 py-3 font-semibold">Manual Entry UX</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {competitorTable.map((app, idx) => (
                                        <tr key={idx} className={`border-b border-slate-100 ${app.name === 'Your App' ? 'bg-blue-50/50' : ''}`}>
                                            <td className="px-6 py-4 font-medium text-slate-900">{app.name}</td>
                                            <td className="px-6 py-4">{app.price}</td>
                                            <td className="px-6 py-4">
                                                <Badge type={app.bankSync === 'No' ? 'success' : 'neutral'}>{app.bankSync}</Badge>
                                            </td>
                                            <td className="px-6 py-4">{app.privacy}</td>
                                            <td className="px-6 py-4 text-slate-600">{app.manual}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </Card>
                    </div>
                )}

                {/* PRIVACY TAB */}
                {activeTab === 'privacy' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        <SectionHeader
                            title="Privacy & Data Audit"
                            icon={Lock}
                            subtitle="How market leaders handle user data vs. Your Opportunity"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card className="border-l-4 border-l-red-500">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-lg text-slate-900">The Aggregator Risk</h3>
                                    <AlertTriangle className="text-red-500" />
                                </div>
                                <p className="text-sm text-slate-600 mb-4">
                                    Apps like Rocket Money and Monarch <strong>require</strong> Plaid, MX, or Finicity.
                                </p>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex gap-2">
                                        <span className="text-red-500 font-bold">×</span>
                                        <span>Users must share bank credentials.</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-red-500 font-bold">×</span>
                                        <span>Connection breaks are the #1 cause of churn.</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-red-500 font-bold">×</span>
                                        <span>Aggregators may sell de-identified data.</span>
                                    </li>
                                </ul>
                            </Card>

                            <Card className="border-l-4 border-l-emerald-500">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-lg text-slate-900">The Privacy-First Advantage</h3>
                                    <Shield className="text-emerald-500" />
                                </div>
                                <p className="text-sm text-slate-600 mb-4">
                                    Your "No Connection" model is a feature, not a bug.
                                </p>
                                <ul className="space-y-3 text-sm">
                                    <li className="flex gap-2">
                                        <CheckCircle className="text-emerald-500 w-4 h-4 mt-0.5" />
                                        <span>Zero credential liability.</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <CheckCircle className="text-emerald-500 w-4 h-4 mt-0.5" />
                                        <span>Local-first data storage (on device).</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <CheckCircle className="text-emerald-500 w-4 h-4 mt-0.5" />
                                        <span>Marketing Claim: "We literally can't see your money."</span>
                                    </li>
                                </ul>
                            </Card>
                        </div>

                        <Card>
                            <h3 className="font-bold text-lg mb-4">Competitor Privacy Stances</h3>
                            <div className="grid gap-4">
                                <div className="p-4 bg-slate-50 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-bold text-slate-900">Copilot Money</h4>
                                            <p className="text-sm text-slate-500 mt-1">"We do not sell your data."</p>
                                        </div>
                                        <Badge type="success">High Trust</Badge>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">Uses Plaid/Finicity. Data encrypted. Business model is purely subscription.</p>
                                </div>

                                <div className="p-4 bg-slate-50 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-bold text-slate-900">Rocket Money</h4>
                                            <p className="text-sm text-slate-500 mt-1">"Bill Negotiation & Subscription Canceling"</p>
                                        </div>
                                        <Badge type="warning">Medium Trust</Badge>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">Privacy policy allows sharing data with partners for "offers" (insurance, credit cards). Heavily monetized through cross-sell.</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}

                {/* MONETIZATION TAB */}
                {activeTab === 'monetization' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        <SectionHeader
                            title="Revenue Model Simulator"
                            icon={DollarSign}
                            subtitle="SaaS vs. Lifetime License for Student Market"
                        />

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            {/* Controls */}
                            <Card className="h-fit">
                                <h3 className="font-bold text-sm uppercase text-slate-500 mb-4">Model Parameters</h3>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Target User Base</label>
                                        <input
                                            type="range" min="100" max="5000" step="100"
                                            value={users} onChange={(e) => setUsers(parseInt(e.target.value))}
                                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                                        />
                                        <div className="flex justify-between text-xs mt-1">
                                            <span>100</span>
                                            <span className="font-bold text-blue-600">{users} Users</span>
                                            <span>5,000</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">SaaS Annual Price ($)</label>
                                        <input
                                            type="number" value={priceSaaS} onChange={(e) => setPriceSaaS(parseInt(e.target.value))}
                                            className="w-full p-2 border border-slate-300 rounded text-sm"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Lifetime Price ($)</label>
                                        <input
                                            type="number" value={priceLifetime} onChange={(e) => setPriceLifetime(parseInt(e.target.value))}
                                            className="w-full p-2 border border-slate-300 rounded text-sm"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-2">Annual Churn Rate (%)</label>
                                        <input
                                            type="range" min="5" max="50" step="5"
                                            value={churnRate} onChange={(e) => setChurnRate(parseInt(e.target.value))}
                                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                                        />
                                        <div className="text-right text-xs font-bold text-blue-600 mt-1">{churnRate}%</div>
                                    </div>
                                </div>
                            </Card>

                            {/* Chart */}
                            <Card className="lg:col-span-2">
                                <h3 className="font-bold text-lg mb-4">Revenue Projection (5 Years)</h3>
                                <div className="h-72 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                            <XAxis dataKey="year" stroke="#94a3b8" fontSize={12} allowDuplicatedCategory={false} />
                                            <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(val) => `$${val / 1000}k`} />
                                            <Tooltip formatter={(val) => `$${val.toLocaleString()}`} />
                                            <Legend />
                                            <Line data={saasData} dataKey="amount" name="SaaS (Recurring)" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                                            <Line data={lifetimeData} dataKey="amount" name="Lifetime (Upfront)" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="mt-4 p-4 bg-blue-50 rounded-lg text-sm text-blue-800">
                                    <strong>Strategy Note:</strong> Lifetime licenses provide massive Year 1 cash flow (green spike) to fund development, while SaaS builds long-term stability. For students/NIL, a "One-Time Payment" matches their lump-sum deal income better than monthly drains.
                                </div>
                            </Card>
                        </div>
                    </div>
                )}

                {/* LAUNCH TAB */}
                {activeTab === 'launch' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                        <SectionHeader
                            title="Product Hunt Launch Playbook"
                            icon={Zap}
                            subtitle="Step-by-step strategy to hit #1 in Fintech"
                        />

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card>
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <Briefcase size={20} className="text-blue-600" />
                                    Pre-Launch (Weeks 1-3)
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        { label: 'Build Waitlist', desc: 'Target: 400+ emails. Use viral loop (refer 3 friends for early access).', done: true },
                                        { label: 'Identify the "Hunter"', desc: 'Find a top hunter (Chris Messina, etc.) or self-hunt with a strong maker story.', done: false },
                                        { label: 'Prepare Assets', desc: 'GIF logo, 3-5 high-res screenshots showing the "Manual Calculator" UI, and a 60s video.', done: false },
                                        { label: 'Community Warm-up', desc: 'Post in r/personalfinance and r/NIL requesting beta testers.', done: false }
                                    ].map((task, i) => (
                                        <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                                            <div className={`w-5 h-5 rounded border flex items-center justify-center mt-0.5 ${task.done ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'}`}>
                                                {task.done && <CheckCircle size={14} />}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm">{task.label}</p>
                                                <p className="text-xs text-slate-500">{task.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            <Card>
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <Target size={20} className="text-red-500" />
                                    Launch Day (The First 4 Hours)
                                </h3>
                                <div className="relative pl-6 border-l-2 border-slate-200 space-y-8">
                                    <div className="relative">
                                        <div className="absolute -left-[31px] bg-blue-600 w-4 h-4 rounded-full border-2 border-white"></div>
                                        <h4 className="font-bold text-sm">12:01 AM PST</h4>
                                        <p className="text-sm text-slate-600">Post goes live. Immediately email your waitlist (Batch 1: Super fans).</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[31px] bg-slate-300 w-4 h-4 rounded-full border-2 border-white"></div>
                                        <h4 className="font-bold text-sm">08:00 AM PST</h4>
                                        <p className="text-sm text-slate-600">Peak traffic. Email Waitlist (Batch 2). Post on LinkedIn/Twitter.</p>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute -left-[31px] bg-slate-300 w-4 h-4 rounded-full border-2 border-white"></div>
                                        <h4 className="font-bold text-sm">All Day</h4>
                                        <p className="text-sm text-slate-600">Reply to EVERY comment within 5 minutes. This boosts the algorithm score.</p>
                                    </div>
                                </div>

                                <div className="mt-6 p-4 bg-amber-50 text-amber-800 rounded-lg text-sm border border-amber-100">
                                    <strong>Goal:</strong> 100 Upvotes in the first 90 minutes is statistically required to hit the Top 3.
                                </div>
                            </Card>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
}