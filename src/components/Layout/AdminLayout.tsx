import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';

const AdminLayout: React.FC = () => {
    return (
        <div className="flex">
            <AdminSidebar />
            <main className="flex-1 pr-64 bg-background min-h-screen">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
