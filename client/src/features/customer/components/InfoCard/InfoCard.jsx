// features/customer/components/InfoCard/InfoCard.jsx
const InfoCard = ({icon: Icon, title, children, className = ''}) => {
    return (
        <section className={`rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 ${className}`}>
            <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-50">
                    <Icon size={18} className="text-orange-500"/>
                </span>
                <h2 className="text-base font-bold sm:text-lg">{title}</h2>
            </div>
            <div className="mt-4 text-sm leading-relaxed text-(--color-muted) sm:text-base">{children}</div>
        </section>
    );
};

export default InfoCard;
