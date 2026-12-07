// features/customer/components/CategoryTiles/CategoryTiles.jsx
import {FEATURED_CATEGORIES} from "../../../../constants/featuredCategories";

const CategoryTiles = ({selectedCategory, onSelect}) => (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {FEATURED_CATEGORIES.map(({id, name, image}) => {
            const isSelected = selectedCategory === id;

            return (
                <button
                    key={id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(isSelected ? "" : id)}
                    className={`group flex min-h-32 flex-col items-center justify-center gap-3 rounded-2xl border p-4 text-center text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:min-h-36 sm:text-base lg:min-h-40 lg:text-lg ${
                        isSelected
                            ? "border-orange-400 bg-orange-50 ring-2 ring-orange-400/40"
                            : "border-transparent bg-white hover:border-orange-200"
                    }`}
                >
                    <span
                        className={`flex h-16 w-16 items-center justify-center rounded-full transition-colors sm:h-20 sm:w-20 ${
                            isSelected ? "bg-orange-100" : "bg-orange-50 group-hover:bg-orange-100"
                        }`}
                    >
                        <img src={image} alt="" className="h-10 w-10 sm:h-12 sm:w-12"/>
                    </span>
                    {name}
                </button>
            );
        })}
    </div>
);

export default CategoryTiles;
