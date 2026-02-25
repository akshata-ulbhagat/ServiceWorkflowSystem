import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Activity } from 'lucide-react';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user: contextUser, loading } = useContext(AuthContext);

    // Fallback: if React context hasn't propagated yet (race condition after login),
    // read directly from localStorage so we don't wrongly redirect to /login.
    const user = contextUser || (() => {
        try {
            const stored = localStorage.getItem('user');
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    })();

    if (loading && !user) {
        return (
            <div className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center gap-6">
                <div className="w-16 h-16 bg-white/10 rounded-[2rem] flex items-center justify-center animate-pulse shadow-2xl">
                    <Activity size={32} className="text-white" />
                </div>
                <div className="flex flex-col items-center gap-2">
                    <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Loading...</p>
                    <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 w-1/2 rounded-full animate-[loading_1.5s_ease-in-out_infinite]"></div>
                    </div>
                </div>
                <style dangerouslySetInnerHTML={{
                    __html: `
                    @keyframes loading {
                        0% { transform: translateX(-100%); width: 30%; }
                        50% { width: 60%; }
                        100% { transform: translateX(250%); width: 30%; }
                    }
                `}} />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Role mismatch — redirect to their correct dashboard
        if (user.role === 'ROLE_EMPLOYEE') return <Navigate to="/employee/dashboard" replace />;
        if (user.role === 'ROLE_DEPARTMENT') return <Navigate to="/department/dashboard" replace />;
        if (user.role === 'ROLE_ADMIN') return <Navigate to="/admin/dashboard" replace />;
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
