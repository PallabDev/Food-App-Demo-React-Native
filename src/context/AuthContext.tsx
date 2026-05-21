import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type AuthContextValue = {
    isAuthenticated: boolean;
    hasOnboarded: boolean;
    isLoading: boolean;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
    finishOnboarding: () => Promise<void>;
};

const AUTH_KEY = 'foodapp:auth';
const ONBOARDING_KEY = 'foodapp:onboarded';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [hasOnboarded, setHasOnboarded] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function restoreSession() {
            const [storedAuth, storedOnboarding] = await Promise.all([
                AsyncStorage.getItem(AUTH_KEY),
                AsyncStorage.getItem(ONBOARDING_KEY),
            ]);

            setIsAuthenticated(storedAuth === 'true');
            setHasOnboarded(storedOnboarding === 'true');
            setIsLoading(false);
        }

        restoreSession();
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({
            isAuthenticated,
            hasOnboarded,
            isLoading,
            async signIn() {
                await AsyncStorage.setItem(AUTH_KEY, 'true');
                setIsAuthenticated(true);
            },
            async signOut() {
                await Promise.all([AsyncStorage.removeItem(AUTH_KEY), AsyncStorage.removeItem(ONBOARDING_KEY)]);
                setIsAuthenticated(false);
                setHasOnboarded(false);
            },
            async finishOnboarding() {
                await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
                setHasOnboarded(true);
            },
        }),
        [hasOnboarded, isAuthenticated, isLoading],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }
    return context;
}
