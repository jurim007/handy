// features/provider/pages/Dashboard/Dashboard.jsx
import { useAuth } from '../../../auth/useAuth';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-6 lg:px-10">
            <section className="mb-6 text-center md:mb-8">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                    Përshëndetje, {user.name.split(' ')[0]}
                </h1>
                <p className="mt-2 text-base text-(--color-muted) sm:text-lg">
                    Menaxho kërkesat e klientëve dhe organizo punën tënde
                </p>
            </section>
        </div>
    );
};

export default Dashboard;
