// features/customer/components/FilterBar/FilterBar.jsx
import { CATEGORIES } from '../../../../constants/categories.js';
import { CITIES } from '../../../../constants/cities.js';
import Dropdown from '../../../../components/ui/Dropdown/Dropdown.jsx';
import { ArrowUpDown, CalendarDays, LayoutGrid, MapPin } from 'lucide-react';

const SORT_OPTIONS = [
    { value: 'asc', label: 'Më i lirë' },
    { value: 'desc', label: 'Më i shtrenjtë' },
];

const DAYS = ['Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht', 'Die'];

const FilterBar = ({
    selectedCategory,
    onCategoryChange,
    sortOrder,
    onSortChange,
    day,
    onDayChange,
    zone,
    onZoneChange,
}) => (
    <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 lg:order-first lg:grid-cols-1 lg:rounded-2xl lg:bg-white lg:p-4 lg:shadow-sm">
        <h2 className="hidden text-lg font-bold lg:block">Filtro</h2>

        <Dropdown
            icon={LayoutGrid}
            options={CATEGORIES.map((c) => ({ value: c.id, label: c.name }))}
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            placeholder="Kategoria"
            ariaLabel="Kategoria"
        />

        <Dropdown
            icon={MapPin}
            options={CITIES}
            value={zone}
            onChange={(e) => onZoneChange(e.target.value)}
            placeholder="Qyteti"
            ariaLabel="Qyteti"
        />

        <Dropdown
            icon={CalendarDays}
            options={DAYS}
            value={day}
            onChange={(e) => onDayChange(e.target.value)}
            placeholder="Dita"
            ariaLabel="Dita"
        />

        <Dropdown
            icon={ArrowUpDown}
            options={SORT_OPTIONS}
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
            placeholder="Çmimi"
            ariaLabel="Rendit sipas çmimit"
        />
    </div>
);

export default FilterBar;
