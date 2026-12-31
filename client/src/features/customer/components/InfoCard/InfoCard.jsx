// features/customer/components/InfoCard/InfoCard.jsx
const InfoCard = ({ icon: Icon, title, children }) => (
    <section className="min-w-0 rounded-3xl bg-white p-4 shadow-sm md:p-6">
        <h2 className="flex items-center gap-2 text-lg font-bold">
            <Icon size={20} className="shrink-0 text-orange-500" aria-hidden="true" />
            {title}
        </h2>
        <div className="mt-3 text-sm leading-relaxed text-(--color-muted) sm:text-base">
            {children}
        </div>
    </section>
);

export default InfoCard;
