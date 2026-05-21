import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import DynamicStackNavigator from './src/navigator/stack/DynamicStackNavigator';

export default function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <DynamicStackNavigator />
                <StatusBar style="light" />
            </CartProvider>
        </AuthProvider>
    );
}
