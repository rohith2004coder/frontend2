import React, { FC } from 'react';
import { UserProfile } from '../../types';
import { FiEdit, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const ProfileManager: FC<{ profile: UserProfile }> = ({ profile }) => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold text-white mb-2">My Profile</h2>
                <p className="text-gray-400">Manage your personal information and settings.</p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8">
                <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                    {/* CIBIL Score Section */}
                    <div className="flex flex-col items-center justify-center p-6 border-4 border-green-500 rounded-full w-48 h-48">
                        <p className="text-gray-400 text-lg">CIBIL Score</p>
                        <p className="text-5xl font-bold text-green-400">{profile.cibilScore}</p>
                        <p className="text-green-500 font-semibold">Excellent</p>
                    </div>

                    {/* User Details Section */}
                    <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-center">
                            <h3 className="text-2xl font-bold text-white">{profile.firstName} {profile.lastName}</h3>
                            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-semibold transition">
                                <FiEdit />
                                <span>Edit Profile</span>
                            </button>
                        </div>
                        <div className="text-gray-300 space-y-3">
                            <p className="flex items-center"><FiMail className="mr-3 text-gray-400" /> {profile.email}</p>
                            <p className="flex items-center"><FiPhone className="mr-3 text-gray-400" /> {profile.phoneNumber}</p>
                            <p className="flex items-center"><FiMapPin className="mr-3 text-gray-400" /> {profile.address}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileManager;
