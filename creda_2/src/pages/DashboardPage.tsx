import React, { useState, useEffect, FC } from 'react';
import Sidebar from '../components/layout/Sidebar';
import CardCarousel from '../components/dashboard/CardCarousel';
import { fetchCards, fetchProfile } from '../services/mockApi';
import { CreditCard, UserProfile } from '../types';
import QuickActions from '../components/dashboard/QuickActions';
import PaymentsHub from '../components/dashboard/PaymentsHub';
import ProfileManager from '../components/dashboard/ProfileManager';

// Define the component's props to accept the onLogout function
interface DashboardPageProps {
  onLogout: () => void;
}

const DashboardPage: FC<DashboardPageProps> = ({ onLogout }) => {
    const [activeView, setActiveView] = useState('dashboard');
    const [cards, setCards] = useState<CreditCard[]>([]);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadInitialData = async () => {
            setIsLoading(true);
            try {
                const [cardsData, profileData] = await Promise.all([fetchCards(), fetchProfile()]);
                setCards(cardsData);
                setProfile(profileData);
            } catch (error) {
                console.error("Failed to load dashboard data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadInitialData();
    }, []);

    // The handleLogout function now calls the function passed down from App.tsx
    const handleLogout = () => {
        console.log("Logging out and updating state...");
        onLogout();
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex justify-center items-center h-full">
                    <div className="text-lg text-gray-400">Loading your financial dashboard...</div>
                </div>
            );
        }

        switch (activeView) {
            case 'dashboard':
                return (
                    <div className="space-y-8 animate-fade-in">
                        <div>
                            <h2 className="text-3xl font-bold text-white mb-1">Welcome back, {profile?.firstName}!</h2>
                            <p className="text-gray-400">Here's a summary of your credit portfolio.</p>
                        </div>
                        <CardCarousel cards={cards} />
                        <QuickActions />
                    </div>
                );
            case 'payments':
                return <PaymentsHub />;
            case 'profile':
                return profile ? <ProfileManager profile={profile} /> : <div>Loading...</div>;
            default:
                return <div className="text-center text-gray-400 p-8">This view is under construction.</div>;
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 flex text-white font-sans">
            <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={handleLogout} />
            <main className="flex-1 md:ml-64 p-6 md:p-8 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

export default DashboardPage;

