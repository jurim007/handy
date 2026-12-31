// features/customer/components/CategoryTiles/CategoryTiles.jsx
import { FEATURED_CATEGORIES } from '../../../../constants/featuredCategories';

const CategoryTiles = ({ selectedCategory, onSelect }) => (
    <div className="relative -mt-9 mb-5 grid grid-cols-4 gap-2 px-2 sm:gap-4 md:-mt-10 md:mb-8 md:px-6 lg:px-10">
        {FEATURED_CATEGORIES.map(({ id, name, image }) => {
            const isSelected = selectedCategory === id;

            return (
                <button
                    key={id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(isSelected ? '' : id)}
                    className={`group flex flex-col items-center gap-2 rounded-2xl p-1 text-center text-xs leading-tight font-bold transition duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-orange-500 active:scale-97 motion-reduce:transition-none sm:text-sm md:flex-row md:gap-2 md:p-2 md:text-left md:shadow-sm md:hover:shadow-[0_0_32px_rgba(255,122,26,0.3)] lg:gap-4 lg:text-lg ${
                        isSelected
                            ? 'text-orange-700 md:bg-orange-50 md:ring-2 md:ring-orange-400'
                            : 'md:bg-white'
                    }`}
                >
                    <span
                        className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl transition duration-300 group-hover:scale-105 motion-reduce:transition-none md:h-12 md:w-12 md:rounded-xl lg:h-16 lg:w-16 ${
                            isSelected
                                ? 'bg-orange-200 ring-2 ring-orange-400 md:ring-0'
                                : 'bg-white shadow-sm md:bg-orange-50 md:shadow-none'
                        }`}
                    >
                        <img src={image} alt="" className="h-10 w-10 md:h-8 md:w-8 lg:h-11 lg:w-11" />
                    </span>
                    {name}
                </button>
            );
        })}
    </div>
);

export default CategoryTiles;
