import React, { createContext, useState } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // Initialize user SYNCHRONOUSLY from localStorage so it's never null on first render.
    // This eliminates the race condition where ProtectedRoute briefly sees user=null
    // and redirects to /login before the useEffect has a chance to restore the session.
    const [user, setUser] = useState(() => {
        try {
            const stored = localStorage.getItem('user');
            if (stored) {
                const u = JSON.parse(stored);
                // Robust role normalization
                if (u.role) {
                    if (Array.isArray(u.role)) u.role = u.role[0];
                    if (typeof u.role === 'string' && !u.role.startsWith('ROLE_')) {
                        u.role = `ROLE_${u.role}`;
                    }
                }
                return u;
            }
            return null;
        } catch (err) {
            console.error('Auth context initialization error:', err);
            return null;
        }
    });
    // No async loading needed — we read synchronously above.
    const [loading, setLoading] = useState(false);


    const login = async (email, password) => {
        try {
            console.log('Logging in:', email);
            const response = await api.post('/auth/login', { email, password });

            if (response.data && response.data.token) {
                let { token, id, username, email: userEmail, role, departmentName } = response.data;

                // Robust role normalization for login response
                if (Array.isArray(role)) role = role[0];
                const normalizedRole = role ? (role.startsWith('ROLE_') ? role : `ROLE_${role}`) : 'ROLE_EMPLOYEE';

                const userObj = {
                    token,
                    id,
                    name: username,
                    email: userEmail,
                    role: normalizedRole,
                    departmentName
                };

                console.log('Login successful:', userObj.name, '| Role:', userObj.role);
                localStorage.setItem('user', JSON.stringify(userObj));
                setUser(userObj);
                return userObj;
            } else {
                throw new Error('Login failed: No token received from server.');
            }
        } catch (error) {
            console.error('Login error:', error.response?.data || error.message);
            throw error;
        }
    };

    const register = async (name, email, mobile, password, role, departmentName) => {
        return await api.post('/auth/register', {
            name,
            email,
            mobile,
            password,
            role,
            departmentName
        });
    };

    const logout = () => {
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, setUser, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
