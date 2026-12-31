// components/ui/Stars/Stars.jsx
import { Star } from 'lucide-react';

const Stars = ({ rating }) => (
    <span role="img" aria-label={`${rating} nga 5 yje`} className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
            <Star
                key={star}
                size={16}
                className={star <= rating ? 'fill-orange-400 text-orange-400' : 'text-gray-300'}
            />
        ))}
    </span>
);

export default Stars;
