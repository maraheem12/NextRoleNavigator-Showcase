"use client";

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import toast from 'react-hot-toast';

const AdminAuthContext = createContext({
    isAdmin: false,
    loading: true,
    login: () => {},
    logout: () => {},
    checkAuth: async () => {}
});

export const AdminAuthProvider = ({ children }) => {
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    const checkAuth = useCallback(async () => {
        try {
            const res = await fetch('/api/admin/check-auth');
            if (res.ok) {
                const data = await res.json();
                setIsAdmin(data.authenticated);
            } else {
                setIsAdmin(false);
            }
        } catch (error) {
            console.error("Admin auth check failed:", error);
            setIsAdmin(false);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        checkAuth();
    }, [checkAuth, pathname]);

    const logout = async () => {
        try {
            await fetch('/api/admin/logout', { method: 'POST' });
            // Clear client-side cookie just in case
            document.cookie = 'admin_token=; Max-Age=0; path=/;';
            setIsAdmin(false);
            toast.success("Logged out successfully");
            router.push('/');
        } catch (error) {
            console.error("Logout failed:", error);
            toast.error("Logout failed");
        }
    };

    return (
        <AdminAuthContext.Provider value={{ isAdmin, loading, logout, checkAuth }}>
            {children}
        </AdminAuthContext.Provider>
    );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
