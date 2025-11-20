import { useState, useMemo } from 'react';
import { apps, featureCategories, AppData } from './data/apps';
import { motion } from 'framer-motion';
import { CheckCircle, ExternalLink } from 'lucide-react';
import clsx from 'clsx';

function App() {
    const [selectedApp, setSelectedApp] = useState<AppData | null>(null);
    const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

    // Filtering Logic
    const filteredApps = useMemo(() => {
        if (selectedFeatures.length === 0) return apps;
        return apps.filter(app =>
            selectedFeatures.every(feature => app.features.includes(feature))
        );
    }, [selectedFeatures]);

    const isAppDimmed = (app: AppData) => {
        if (selectedApp) return selectedApp.name !== app.name;
        if (selectedFeatures.length > 0) return !filteredApps.includes(app);
        return false;
    };

    const isFeatureActive = (feature: string) => {
        if (selectedApp) return selectedApp.features.includes(feature);
        return selectedFeatures.includes(feature);
    };

    const handleAppClick = (app: AppData) => {
        if (selectedApp?.name === app.name) {
            setSelectedApp(null); // Deselect
        } else {
            setSelectedApp(app);
            setSelectedFeatures([]); // Clear feature selection
        }
    };

    const handleFeatureClick = (feature: string) => {
        if (selectedApp) {
            // If an app is selected, clicking a feature switches to feature mode
            setSelectedApp(null);
            setSelectedFeatures([feature]);
        } else {
            setSelectedFeatures(prev =>
                prev.includes(feature)
                    ? prev.filter(f => f !== feature)
                    : [...prev, feature]
            );
        }
    };

    const clearSelection = () => {
        setSelectedApp(null);
        setSelectedFeatures([]);
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">

            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-20 bg-opacity-80 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={clearSelection}>
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            P
                        </div>
                        <h1 className="text-xl font-bold tracking-tight">PFM App Comparison Tool</h1>
                    </div>
                    <div className="text-sm text-slate-500">
                        {selectedApp ? 'App View' : selectedFeatures.length > 0 ? 'Filter Mode' : 'Explore'}
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">

                {/* Top: App Grid */}
                <section>
                    <div className="flex justify-between items-end mb-4">
                        <h2 className="text-lg font-semibold text-slate-700">Select an App</h2>
                        {selectedApp && (
                            <button onClick={() => setSelectedApp(null)} className="text-sm text-blue-600 hover:underline">
                                Clear Selection
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {apps.map((app) => {
                            const dimmed = isAppDimmed(app);
                            const isSelected = selectedApp?.name === app.name;

                            return (
                                <motion.div
                                    key={app.name}
                                    layoutId={`app-${app.name}`}
                                    onClick={() => handleAppClick(app)}
                                    className={clsx(
                                        "relative group cursor-pointer rounded-xl p-4 border transition-all duration-300 flex flex-col items-center gap-3",
                                        isSelected
                                            ? "bg-white border-blue-500 shadow-lg ring-2 ring-blue-100 scale-105 z-10"
                                            : dimmed
                                                ? "bg-slate-50 border-slate-200 opacity-40 grayscale hover:grayscale-0 hover:opacity-100"
                                                : "bg-white border-slate-200 hover:border-blue-300 hover:shadow-md"
                                    )}
                                    whileHover={{ y: isSelected ? 0 : -2 }}
                                >
                                    <div className={clsx(
                                        "w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-sm",
                                        app.color
                                    )}>
                                        {app.icon}
                                    </div>
                                    <div className="text-center">
                                        <h3 className="font-semibold text-sm text-slate-900 leading-tight">{app.name}</h3>
                                        {isSelected && app.price && (
                                            <p className="text-xs text-slate-500 mt-1">{app.price}</p>
                                        )}
                                    </div>

                                    {isSelected && (
                                        <div className="absolute -top-2 -right-2 bg-blue-600 text-white rounded-full p-1">
                                            <CheckCircle size={14} />
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                {/* Middle: Feature Grid */}
                <section>
                    <div className="flex justify-between items-end mb-6">
                        <h2 className="text-lg font-semibold text-slate-700">Filter by Features</h2>
                        {selectedFeatures.length > 0 && (
                            <button onClick={() => setSelectedFeatures([])} className="text-sm text-blue-600 hover:underline">
                                Clear Filters
                            </button>
                        )}
                    </div>

                    <div className="space-y-8">
                        {Object.entries(featureCategories).map(([category, features]) => (
                            <div key={category} className="space-y-3">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">{category}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {features.map((feature) => {
                                        const active = isFeatureActive(feature);
                                        // If in app view, dim features not in app. If in filter view, don't dim unselected.
                                        const dimmed = selectedApp && !active;

                                        return (
                                            <button
                                                key={feature}
                                                onClick={() => handleFeatureClick(feature)}
                                                className={clsx(
                                                    "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 border",
                                                    active
                                                        ? "bg-slate-900 text-white border-slate-900 shadow-md transform scale-105"
                                                        : dimmed
                                                            ? "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
                                                            : "bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:bg-slate-50"
                                                )}
                                            >
                                                {feature}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

            </main>

            {/* Footer / Status Bar */}
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-30"
            >
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="text-sm font-medium text-slate-600">
                            {selectedApp ? (
                                <span>Viewing <strong>{selectedApp.name}</strong> details</span>
                            ) : selectedFeatures.length > 0 ? (
                                <span><strong>{filteredApps.length}</strong> apps match your criteria</span>
                            ) : (
                                <span>Select an app or features to compare</span>
                            )}
                        </div>
                    </div>

                    {selectedApp && selectedApp.url && (
                        <a
                            href={selectedApp.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                        >
                            Visit Website <ExternalLink size={16} />
                        </a>
                    )}
                </div>
            </motion.div>

            {/* App Detail Modal (Optional - for extra polish if user clicks selected app again or we want more info) */}
            {/* Currently handling details in-place via highlighting, but we could add a modal here later */}

        </div>
    );
}

export default App;
