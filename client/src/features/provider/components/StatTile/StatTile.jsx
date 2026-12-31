// features/provider/components/StatTile/StatTile.jsx
const StatTile = ({ icon: Icon, value, label }) => (
    <div className="flex flex-col items-center gap-1 rounded-2xl border border-gray-100 bg-white p-3 text-center shadow-sm md:flex-row md:gap-4 md:p-5 md:text-left">
        <Icon size={28} className="shrink-0 text-orange-500" aria-hidden="true" />
        <div>
            <dd className="text-2xl font-bold">{value}</dd>
            <dt className="text-xs text-(--color-muted) md:text-sm">{label}</dt>
        </div>
    </div>
);

export default StatTile;
