// components/ui/ProfilePhoto/ProfilePhoto.jsx
import { photoUrl } from '../../../lib/api';

const ProfilePhoto = ({ photo, name, className = '' }) => {
    if (photo) {
        return <img src={photoUrl(photo)} alt={name} className={`shrink-0 object-cover ${className}`} />;
    }

    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');

    return (
        <div
            aria-hidden="true"
            className={`flex shrink-0 items-center justify-center bg-orange-400/15 text-2xl font-bold text-orange-400 ${className}`}
        >
            {initials}
        </div>
    );
};

export default ProfilePhoto;
