// components/ui/Tabs/Tabs.jsx
const Tabs = ({ tabs, activeTab, onChange }) => (
    <div className="mb-5 flex w-full gap-1 rounded-2xl bg-white p-1.5 shadow-md md:w-fit">
        {tabs.map(({ id, label }) => (
            <button
                key={id}
                type="button"
                onClick={() => onChange(id)}
                aria-pressed={activeTab === id}
                className={`grow rounded-xl px-2 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-orange-500 min-[400px]:text-sm md:px-6 ${
                    activeTab === id
                        ? 'bg-orange-500 text-white'
                        : 'text-(--color-muted) hover:bg-orange-50 hover:text-orange-700'
                }`}
            >
                {label}
            </button>
        ))}
    </div>
);

export default Tabs;
