import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

const Layout = () => {
    return (
        <div className="dashboard-grid h-screen overflow-hidden font-sans bg-[#f4f7fe] text-[#1b2559]">
            <Sidebar />
            <div className="flex flex-col min-w-0 h-screen relative">
                <TopNav />
                <main className="flex-1 overflow-y-auto p-4 md:p-8 relative custom-scrollbar z-10 transition-colors duration-500">
                    <div className="max-w-[1400px] mx-auto w-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};



export default Layout;
