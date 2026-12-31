// features/customer/components/WelcomeBanner/WelcomeBanner.jsx
import Worker from '../../../../assets/images/provider.webp';

const WelcomeBanner = ({ firstName }) => (
    <section className="relative mt-4 flex items-end justify-between rounded-3xl bg-[#1b3350] pl-5 text-white shadow-lg md:mt-10 md:pl-10 lg:pl-14">
        <div className="min-w-0 flex-1 self-center pt-5 pb-14 md:pt-8 md:pb-18">
            <h1 className="text-xl leading-tight font-bold wrap-break-word min-[360px]:text-2xl sm:text-4xl lg:text-5xl">
                Përshëndetje, <br className="sm:hidden" />
                {firstName}
            </h1>
            <p className="mt-1 text-white/80 sm:text-lg md:mt-2 lg:text-xl">
                Çfarë ju duhet sot?
            </p>
        </div>

        <div className="relative shrink-0 md:mr-10 lg:mr-16">
            <span className="absolute bottom-6 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-[#ffb03b] md:h-44 md:w-44" />
            <img className="relative -mt-7 h-36 min-[360px]:h-46 md:-mt-12 md:h-68" src={Worker} alt="" />
        </div>
    </section>
);

export default WelcomeBanner;
