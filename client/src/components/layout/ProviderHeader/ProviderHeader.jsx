// components/layout/ProviderHeader/ProviderHeader.jsx
import { MapPin } from 'lucide-react';
import { CATEGORIES } from '../../../constants/categories';
import ProfilePhoto from '../../ui/ProfilePhoto/ProfilePhoto';

// Has the same size as PageBanner.
// The photoButton sits on the corner of the photo, and the children come after the city
const ProviderHeader = ({ provider, photoButton, children }) => {
    const { name, city, available, photo } = provider;
    const categoryInfo = CATEGORIES.find((c) => c.id === provider.category);

    return (
        <section className="flex min-h-39 items-center gap-4 rounded-3xl bg-[#1b3350] px-5 pt-4 pb-11 text-white shadow-lg md:min-h-56 md:gap-8 md:px-10 md:pt-6 md:pb-14 lg:px-14">
            <div className="relative shrink-0">
                <ProfilePhoto
                    photo={photo}
                    name={name}
                    className="h-22 w-22 rounded-2xl bg-orange-100! ring-3 ring-[#ffb03b] md:h-36 md:w-36 md:rounded-3xl"
                />
                {photoButton}
            </div>

            <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#ffb03b] md:text-lg">{categoryInfo.name}</p>
                <h1 className="text-xl leading-tight font-bold wrap-break-word min-[360px]:text-2xl md:text-4xl lg:text-5xl">
                    {name}
                </h1>
                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-sm text-white/80 md:mt-2 md:gap-x-4 md:text-base">
                    {city && (
                        <span className="flex items-center gap-1">
                            <MapPin size={16} aria-hidden="true" />
                            {city}
                        </span>
                    )}
                    <span className="flex items-center gap-1.5">
                        <span
                            className={`h-2 w-2 rounded-full ${available ? 'bg-green-400' : 'bg-gray-400'}`}
                        />
                        {available ? 'I disponueshëm' : 'I zënë'}
                    </span>
                    {children}
                </div>
            </div>
        </section>
    );
};

export default ProviderHeader;
