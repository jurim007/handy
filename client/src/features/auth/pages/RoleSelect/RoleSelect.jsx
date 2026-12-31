// features/auth/pages/RoleSelect/RoleSelect.jsx
import './RoleSelect.css';
import { Link } from 'react-router-dom';
import PageBackground from '../../../../components/layout/PageBackground/PageBackground';
import InstallPrompt from '../../components/InstallPrompt/InstallPrompt';

import HandyLogo from '../../../../assets/logo/handy-logo.svg';
import Customer from '../../../../assets/images/customer.webp';
import Provider from '../../../../assets/images/provider.webp';

const GoCircle = () => (
    <span className="go-circle absolute right-4 bottom-4 md:right-5 md:bottom-5 w-9 h-9 md:w-11 md:h-11 rounded-full bg-[#ff7a1a] grid place-items-center shadow-[0_4px_12px_rgba(255,122,26,0.35)] transition-transform duration-150 group-hover:scale-110 shrink-0">
        <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-150 group-hover:translate-x-0.5"
        >
            <path d="M9 6l6 6-6 6" />
        </svg>
    </span>
);

const RoleSelect = () => {
    return (
        <div className="role-page">
            <PageBackground />
            <InstallPrompt />

            <div className="role-content px-4 py-6 max-w-6xl mx-auto">
                <div className="flex justify-center">
                    <img className="h-30 md:h-36 lg:h-44" src={HandyLogo} alt="Handy Logo" />
                </div>

                <section className="text-center mt-3 mb-8 md:mb-10">
                    <h1 className="mb-2 text-4xl leading-tight font-bold lg:text-5xl">
                        Si dëshironi të
                        <br className="md:hidden" /> përdorni Handy?
                    </h1>
                    <p className="text-base text-balance text-gray-600 md:text-xl">
                        Punëtorë për çdo punë në shtëpi, kudo në Shqipëri
                    </p>
                </section>

                <section className="mx-auto grid gap-5 md:max-w-130 md:gap-6 lg:max-w-5xl lg:grid-cols-2 lg:gap-8">
                    <Link
                        to="/customer/login"
                        className="group relative flex items-center overflow-hidden rounded-3xl bg-[#fde3cf] shadow-[0_8px_24px_rgba(255,122,26,0.15)] transition duration-300 hover:scale-103 hover:shadow-[0_0_44px_rgba(255,122,26,0.5)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-orange-500 active:scale-98 motion-reduce:transition-none"
                    >
                        <img className="h-36 w-34 object-contain object-bottom md:h-48 md:w-46 shrink-0 self-end" src={Customer} alt="" />
                        <div className="min-w-0 flex-1 py-4 pr-14 pl-4 md:pr-18 md:pl-6">
                            <h2 className="mb-1 text-xl leading-tight font-bold md:mb-2 md:text-3xl">
                                Jam klient
                            </h2>
                            <p className="text-sm text-gray-600 md:text-lg md:leading-snug">
                                Gjej ofrues shërbimi për nevojat e tua
                            </p>
                        </div>
                        <GoCircle />
                    </Link>

                    <Link
                        to="/provider/login"
                        className="group relative flex items-center overflow-hidden rounded-3xl bg-[#e3ecf7] shadow-[0_8px_24px_rgba(30,42,56,0.08)] transition duration-300 hover:scale-103 hover:shadow-[0_0_44px_rgba(74,124,196,0.45)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-orange-500 active:scale-98 motion-reduce:transition-none"
                    >
                        <img className="h-36 w-34 object-contain object-bottom md:h-48 md:w-46 shrink-0 self-end" src={Provider} alt="" />
                        <div className="min-w-0 flex-1 py-4 pr-14 pl-4 md:pr-18 md:pl-6">
                            <h2 className="mb-1 text-xl leading-tight font-bold md:mb-2 md:text-3xl">
                                Jam ofrues shërbimi
                            </h2>
                            <p className="text-sm text-gray-600 md:text-lg md:leading-snug">
                                Regjistrohu dhe merr kërkesa nga klientët
                            </p>
                        </div>
                        <GoCircle />
                    </Link>
                </section>
            </div>
        </div>
    );
};

export default RoleSelect;
