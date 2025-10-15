import React, { FC } from 'react';
import { FiSmartphone, FiMonitor, FiZap, FiHome, FiHeart, FiFilm, FiShield } from 'react-icons/fi';

const PaymentCategory: FC<{ icon: React.ReactElement; label: string; }> = ({ icon, label }) => (
    <div className="flex flex-col items-center p-6 bg-gray-800 rounded-2xl cursor-pointer hover:scale-105 hover:bg-gray-700 transition-transform">
         {React.cloneElement(icon, { className: 'w-10 h-10 mb-3 text-blue-400' })}
        <span className="font-semibold text-white text-center">{label}</span>
    </div>
);

const PaymentsHub: FC = () => {
    return (
        <div className="space-y-8 animate-fade-in">
             <div>
                <h2 className="text-3xl font-bold text-white mb-2">Pay Bills & Recharge</h2>
                <p className="text-gray-400">Your one-stop solution for all payments.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                <PaymentCategory icon={<FiSmartphone />} label="Mobile Recharge" />
                <PaymentCategory icon={<FiMonitor />} label="DTH Recharge" />
                <PaymentCategory icon={<FiZap />} label="Electricity" />
                <PaymentCategory icon={<FiHome />} label="Rent Payment" />
                <PaymentCategory icon={<FiShield />} label="Insurance" />
                <PaymentCategory icon={<FiFilm />} label="OTT Subscription" />
                {/* Add more payment categories as needed */}
            </div>
        </div>
    );
};

export default PaymentsHub;
