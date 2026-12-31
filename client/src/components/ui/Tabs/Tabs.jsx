// components/ui/Tabs/Tabs.jsx
const Tabs = ({ tabs, activeTab, onChange }) => (
    <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map(({ id, label }) => (
            <button
                key={id}
                type="button"
                onClick={() => onChange(id)}
                aria-pressed={activeTab === id}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === id
                        ? 'bg-orange-400/15 text-orange-400'
                        : 'text-(--color-muted) hover:text-(--color-dark)'
                }`}
            >
                {label}
            </button>
        ))}
    </div>
);

export default Tabs;
