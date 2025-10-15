import React, { FC, useState } from 'react';
import { FiGrid, FiCreditCard, FiSend, FiUser, FiSettings, FiLogOut, FiMenu, FiX } from 'react-icons/fi';

interface NavItemProps {
  icon: React.ReactElement;
  label: string;
  active?: boolean;
  onClick: () => void;
}

const NavItem: FC<NavItemProps> = ({ icon, label, active, onClick }) => (
    <li onClick={onClick} className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-all duration-200 ${active ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}>
        {React.cloneElement(icon, { className: 'w-6 h-6 mr-4' })}
        <span className="font-medium">{label}</span>
    </li>
);


interface SidebarProps {
    activeView: string;
    setActiveView: (view: string) => void;
    onLogout: () => void;
}

const Sidebar: FC<SidebarProps> = ({ activeView, setActiveView, onLogout }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <FiGrid /> },
        { id: 'cards', label: 'My Cards', icon: <FiCreditCard /> },
        { id: 'payments', label: 'Payments', icon: <FiSend /> },
        { id: 'profile', label: 'Profile', icon: <FiUser /> },
    ];

    const handleNavClick = (view: string) => {
        setActiveView(view);
        setMobileMenuOpen(false); // Close mobile menu on navigation
    };

    const sidebarContent = (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b border-gray-700 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-white flex items-center">
                    <FiCreditCard className="mr-2 text-blue-400"/> CreditPro
                </h1>
                <button onClick={() => setMobileMenuOpen(false)} className="md:hidden text-gray-400 hover:text-white">
                    <FiX size={24} />
                </button>
            </div>
            <nav className="flex-1 p-4">
                <ul>
                    {navItems.map(item => (
                        <NavItem
                            key={item.id}
                            icon={item.icon}
                            label={item.label}
                            active={activeView === item.id}
                            onClick={() => handleNavClick(item.id)}
                        />
                    ))}
                </ul>
            </nav>
            <div className="p-4 border-t border-gray-700">
                <ul>
                    <NavItem
                        icon={<FiSettings />}
                        label="Settings"
                        onClick={() => handleNavClick('settings')}
                        active={activeView === 'settings'}
                    />
                    <NavItem icon={<FiLogOut />} label="Logout" onClick={onLogout} />
                </ul>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden fixed top-4 left-4 z-20 p-2 bg-gray-800 rounded-full text-white shadow-lg"
            >
                <FiMenu size={24} />
            </button>

            {/* Sidebar for Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-gray-800 h-screen fixed top-0 left-0">
                {sidebarContent}
            </aside>

            {/* Sidebar Drawer for Mobile */}
            <div className={`md:hidden fixed inset-0 z-30 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="w-64 bg-gray-800 h-full">
                    {sidebarContent}
                </div>
                <div className="flex-1 bg-black bg-opacity-50" onClick={() => setMobileMenuOpen(false)}></div>
            </div>
        </>
    );
};

export default Sidebar;
