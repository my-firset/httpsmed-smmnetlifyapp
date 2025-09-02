import React from 'react';
import { Outlet } from 'react-router-dom';
import UserSidebar from './UserSidebar';
import UserHeader from './UserHeader';

const UserLayout: React.FC = () => {
    return (
        <div className="flex">
            <UserSidebar />
            <div className="flex-1 pr-64 bg-background min-h-screen">
                <UserHeader />
                <main>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default UserLayout;
