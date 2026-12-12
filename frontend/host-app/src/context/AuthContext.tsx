import React, { createContext, useState, useContext, useEffect } from 'react';

interface AuthContextType {
    token: string | null;
    username: string | null;
    login: (token: string, username: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(localStorage.getItem('jwt_token'));
    const [username, setUsername] = useState<string | null>(localStorage.getItem('jwt_username'));

    const login = (newToken: string, user: string) => {
        localStorage.setItem('jwt_token', newToken);
        localStorage.setItem('jwt_username', user);
        setToken(newToken);
        setUsername(user);
    };

    const logout = () => {
        localStorage.removeItem('jwt_token');
        localStorage.removeItem('jwt_username');
        setToken(null);
        setUsername(null);
    };

    useEffect(() => {
        (window as any).getAuthToken = () => token;
    }, [token]);

    return (
        <AuthContext.Provider value={{ token, username, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }
    return context;
}