import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { authRepository } from '../api/authRepository';
import type { LoginRequest, RegisterRequest } from '../types';

interface AuthUser {
    username: string;
    role: string;
}

interface AuthContextType {
    user: AuthUser | null;
    token: string | null;
    login: (data: LoginRequest) => Promise<void>;
    register: (data: RegisterRequest) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
    const [user, setUser] = useState<AuthUser | null>(() => {
        const stored = localStorage.getItem('user');
        return stored ? JSON.parse(stored) : null;
    });

    const login = useCallback(async (data: LoginRequest) => {
        const response = await authRepository.login(data);
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify({ username: response.username, role: response.role }));
        setToken(response.token);
        setUser({ username: response.username, role: response.role });
    }, []);

    const register = useCallback(async (data: RegisterRequest) => {
        const response = await authRepository.register(data);
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify({ username: response.username, role: response.role }));
        setToken(response.token);
        setUser({ username: response.username, role: response.role });
    }, []);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    }, []);

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, isAuthenticated: !!token }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = (): AuthContextType => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};