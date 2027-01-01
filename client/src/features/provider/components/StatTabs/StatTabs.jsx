// features/provider/components/StatTabs/StatTabs.jsx
const StatTabs = ({ tabs, activeTab, onChange }) => (
    <div className="relative -mt-9 mb-5 grid grid-cols-3 gap-2 px-3 md:-mt-10 md:mb-6 md:max-w-2xl md:gap-4 md:px-10 lg:px-14">
        {tabs.map(({ id, label, count }) => (
            <button
                key={id}
                type="button"
                onClick={() => onChange(id)}
                aria-pressed={activeTab === id}
                className={`rounded-2xl px-1 py-3 text-center shadow-md transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-500 md:py-4 ${
                    activeTab === id ? 'bg-orange-500 text-white' : 'bg-white hover:bg-orange-50'
                }`}
            >
                <span className="block text-2xl leading-tight font-bold md:text-3xl">{count}</span>
                <span
                    className={`block text-xs font-semibold md:text-sm ${
                        activeTab === id ? '' : 'text-(--color-muted)'
                    }`}
                >
                    {label}
                </span>
            </button>
        ))}
    </div>
);

export default StatTabs;
