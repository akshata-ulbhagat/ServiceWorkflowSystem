import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import EmployeeDashboard from './pages/EmployeeDashboard';
import DepartmentDashboard from './pages/DepartmentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Landing from './pages/Landing';
import Profile from './pages/Profile';
import { Toaster } from 'react-hot-toast';

function App() {
    return (
        <Router>
            <AuthProvider>
                <Toaster
                    position="top-center"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: '#ffffff',
                            color: '#1b2559',
                            borderRadius: '1.5rem',
                            padding: '16px 24px',
                            fontSize: '12px',
                            fontWeight: '700',
                            border: '1px solid #e9edf7',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                        },
                        success: {
                            iconTheme: {
                                primary: '#05cd99',
                                secondary: '#fff',
                            },
                        },
                        error: {
                            iconTheme: {
                                primary: '#ef4444',
                                secondary: '#fff',
                            },
                        },
                    }}
                />
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />

                    {/* All Authenticated Routes */}
                    <Route element={<ProtectedRoute allowedRoles={['ROLE_EMPLOYEE', 'ROLE_DEPARTMENT', 'ROLE_ADMIN']} />}>
                        <Route element={<Layout />}>
                            <Route path="/profile" element={<Profile />} />
                        </Route>
                    </Route>

                    {/* Employee Routes */}
                    <Route element={<ProtectedRoute allowedRoles={['ROLE_EMPLOYEE']} />}>
                        <Route element={<Layout />}>
                            <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
                            <Route path="/employee/create-request" element={<EmployeeDashboard />} />
                            <Route path="/employee/requests" element={<EmployeeDashboard />} />
                        </Route>
                    </Route>


                    {/* Department Routes */}
                    <Route element={<ProtectedRoute allowedRoles={['ROLE_DEPARTMENT']} />}>
                        <Route element={<Layout />}>
                            <Route path="/department/dashboard" element={<DepartmentDashboard />} />
                            <Route path="/department/services" element={<DepartmentDashboard />} />
                            <Route path="/department/requests" element={<DepartmentDashboard />} />
                        </Route>
                    </Route>

                    {/* Admin Routes */}
                    <Route element={<ProtectedRoute allowedRoles={['ROLE_ADMIN']} />}>
                        <Route element={<Layout />}>
                            <Route path="/admin/dashboard" element={<AdminDashboard />} />
                            <Route path="/admin/users" element={<AdminDashboard />} />
                        </Route>
                    </Route>

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </AuthProvider>
        </Router>
    );
}

export default App;
