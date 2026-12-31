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
                    <img className="h-30 md:h-35 lg:h-60" src={HandyLogo} alt="Handy Logo" />
                </div>

                <section className="text-center mb-8 md:mb-10 mt-3">
                    <h1 className="text-4xl lg:text-6xl font-bold mb-2 leading-tight">
                        Si dëshironi të
                        <br />
                        përdorni Handy?
                    </h1>
                    <p className="text-base md:text-xl lg:text-2xl text-gray-600">
                        Zgjidhni rolin tuaj për të vazhduar
                    </p>
                </section>

                <section className="flex flex-col items-center xl:flex-row justify-center gap-6 md:gap-8 xl:gap-10">
                    <Link
                        to="/customer/login"
                        className="group role-card relative cursor-pointer w-full md:max-w-130 lg:max-w-170 xl:max-w-130 flex items-center rounded-2xl border border-orange-200 bg-[#fde3cf] shadow-[0_8px_24px_rgba(255,122,26,0.15)] transition-shadow hover:shadow-[0_10px_28px_rgba(255,122,26,0.25)] overflow-hidden"
                    >
                        <img
                            className="w-36 h-36 sm:w-45 sm:h-45 md:w-50 md:h-50 lg:w-60 lg:h-60 object-contain shrink-0"
                            src={Customer}
                            alt="Customer"
                        />
                        <div className="flex-1 min-w-0 p-3 md:p-4 lg:p-6 pl-0 pr-14 md:pr-16">
                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-3xl font-bold mb-1 md:mb-2">
                                Jam klient
                            </h2>
                            <p className="text-sm md:text-lg lg:text-xl xl:text-base text-gray-600">
                                Gjej ofrues shërbimi për nevojat e tua
                            </p>
                        </div>
                        <GoCircle />
                    </Link>

                    <Link
                        to="/provider/login"
                        className="group role-card relative cursor-pointer w-full md:max-w-130 lg:max-w-170 xl:max-w-130 flex items-center rounded-2xl border border-blue-100 bg-[#eaf0f8] shadow-[0_8px_24px_rgba(30,42,56,0.08)] transition-shadow hover:shadow-[0_10px_28px_rgba(30,42,56,0.14)] overflow-hidden"
                    >
                        <img
                            className="w-36 h-36 sm:w-45 sm:h-45 md:w-50 md:h-50 lg:w-60 lg:h-60 object-contain shrink-0"
                            src={Provider}
                            alt="Provider"
                        />
                        <div className="flex-1 min-w-0 p-3 md:p-4 lg:p-6 pl-0 pr-14 md:pr-16">
                            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-3xl font-bold mb-1 md:mb-2">
                                Jam ofrues shërbimi
                            </h2>
                            <p className="text-sm md:text-lg lg:text-xl xl:text-base text-gray-600">
                                Rregjistrohu dhe merr kërkesa nga klientë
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
