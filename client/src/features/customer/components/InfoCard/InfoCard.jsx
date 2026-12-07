const InfoCard = ({ icon: Icon, title, children }) => {
    return (
        <div className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
                <Icon size={20} className="text-orange-400" />
                <h2 className="font-bold">{title}</h2>
            </div>
            <div className="mt-2 text-sm text-gray-600">{children}</div>
        </div>
    );
};

export default InfoCard;
