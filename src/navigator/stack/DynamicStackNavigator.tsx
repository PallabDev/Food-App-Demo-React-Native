import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
    DrawerContentScrollView,
    DrawerItem,
    createDrawerNavigator,
} from '@react-navigation/drawer';
import {
    NavigationContainer,
    getFocusedRouteNameFromRoute,
    type NavigatorScreenParams,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CartScreen from '../../screens/CartScreen';
import DetailScreen from '../../screens/DetailScreen';
import HelpScreen from '../../screens/HelpScreen';
import HomeScreen from '../../screens/HomeScreen';
import LoginScreen from '../../screens/LoginScreen';
import OnboardingScreen from '../../screens/OnboardingScreen';
import OrdersScreen from '../../screens/OrdersScreen';
import ProfileScreen from '../../screens/ProfileScreen';
import SearchScreen from '../../screens/SearchScreen';
import SettingsScreen from '../../screens/SettingsScreen';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export type RestaurantStackParamList = {
    HomeList: undefined;
    RestaurantDetail: { id: string; restaurantName: string; price: number };
    Cart: undefined;
};

type MainTabParamList = {
    HomeTab: NavigatorScreenParams<RestaurantStackParamList>;
    Search: undefined;
    Orders: undefined;
    ProfileTab: undefined;
};

type AppStackParamList = {
    Onboarding: undefined;
    MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
};

type LoginStackParamList = {
    Login: undefined;
};

const RestaurantStack = createNativeStackNavigator<RestaurantStackParamList>();
const RootStack = createNativeStackNavigator<AppStackParamList>();
const LoginStack = createNativeStackNavigator<LoginStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const Drawer = createDrawerNavigator();

const linking = {
    prefixes: ['foodapp://'],
    config: {
        screens: {
            MainTabs: {
                screens: {
                    HomeTab: {
                        screens: {
                            RestaurantDetail: 'restaurant/:id',
                        },
                    },
                },
            },
        },
    },
};

const headerOptions = {
    headerStyle: { backgroundColor: '#ff6b35' },
    headerTintColor: '#fff',
    headerBackTitle: 'Back',
    headerTitleStyle: { fontWeight: '800' as const },
};

function RestaurantStackNavigator() {
    return (
        <RestaurantStack.Navigator screenOptions={{ ...headerOptions, animation: 'slide_from_right' }}>
            <RestaurantStack.Screen
                name="HomeList"
                component={HomeScreen}
                options={{ title: 'FoodieGo', headerBackTitle: 'Back' }}
            />
            <RestaurantStack.Screen
                name="RestaurantDetail"
                component={DetailScreen}
                options={({ route }) => ({
                    title: route.params?.restaurantName ?? 'Restaurant',
                    headerBackTitle: 'Home',
                })}
            />
            <RestaurantStack.Screen
                name="Cart"
                component={CartScreen}
                options={{ title: 'Cart', headerBackTitle: 'Menu', animation: 'slide_from_bottom' }}
            />
        </RestaurantStack.Navigator>
    );
}

function CustomDrawerContent(props: any) {
    const { signOut } = useAuth();

    return (
        <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
            <View style={{ padding: 24, backgroundColor: '#ff6b35' }}>
                <View
                    style={{
                        width: 64,
                        height: 64,
                        borderRadius: 32,
                        backgroundColor: '#fff',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 12,
                    }}
                >
                    <Text style={{ color: '#ff6b35', fontSize: 24, fontWeight: '900' }}>AK</Text>
                </View>
                <Text style={{ color: '#fff', fontSize: 20, fontWeight: '900' }}>Aarav Kapoor</Text>
                <Text style={{ color: '#ffe8dd', marginTop: 4 }}>Premium foodie</Text>
            </View>
            <DrawerItem
                label="My Orders"
                icon={({ color, size }) => <Ionicons name="receipt-outline" color={color} size={size} />}
                onPress={() => props.navigation.navigate('My Orders')}
            />
            <DrawerItem
                label="Settings"
                icon={({ color, size }) => <Ionicons name="settings-outline" color={color} size={size} />}
                onPress={() => props.navigation.navigate('Settings')}
            />
            <DrawerItem
                label="Help"
                icon={({ color, size }) => <Ionicons name="help-circle-outline" color={color} size={size} />}
                onPress={() => props.navigation.navigate('Help')}
            />
            <View style={{ marginTop: 'auto', paddingBottom: 16 }}>
                <DrawerItem
                    label="Logout"
                    icon={({ color, size }) => <Ionicons name="log-out-outline" color={color} size={size} />}
                    onPress={signOut}
                />
            </View>
        </DrawerContentScrollView>
    );
}

function ProfileDrawerNavigator() {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                ...headerOptions,
                drawerActiveTintColor: '#ff6b35',
                drawerInactiveTintColor: '#4a5568',
            }}
        >
            <Drawer.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
            <Drawer.Screen name="My Orders" component={OrdersScreen} />
            <Drawer.Screen name="Settings" component={SettingsScreen} />
            <Drawer.Screen name="Help" component={HelpScreen} />
        </Drawer.Navigator>
    );
}

function MainTabs() {
    const { itemCount } = useCart();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: '#ff6b35',
                tabBarInactiveTintColor: '#718096',
                tabBarStyle: route.name === 'HomeTab' ? undefined : { height: 64, paddingBottom: 8, paddingTop: 8 },
                tabBarIcon: ({ color, size }) => {
                    const iconName =
                        route.name === 'HomeTab'
                            ? 'home'
                            : route.name === 'Search'
                              ? 'search'
                              : route.name === 'Orders'
                                ? 'receipt'
                                : 'person';
                    return <Ionicons name={iconName} color={color} size={size} />;
                },
            })}
        >
            <Tab.Screen
                name="HomeTab"
                component={RestaurantStackNavigator}
                options={({ route }) => {
                    const routeName = getFocusedRouteNameFromRoute(route) ?? 'HomeList';
                    const hideTabBar = routeName === 'RestaurantDetail' || routeName === 'Cart';
                    return {
                        title: 'Home',
                        tabBarStyle: hideTabBar
                            ? { display: 'none' }
                            : { height: 64, paddingBottom: 8, paddingTop: 8 },
                    };
                }}
            />
            <Tab.Screen name="Search" component={SearchScreen} />
            <Tab.Screen
                name="Orders"
                component={OrdersScreen}
                options={{ tabBarBadge: itemCount > 0 ? itemCount : undefined }}
            />
            <Tab.Screen name="ProfileTab" component={ProfileDrawerNavigator} options={{ title: 'Profile' }} />
        </Tab.Navigator>
    );
}

function LoginStackNavigator() {
    return (
        <LoginStack.Navigator screenOptions={{ ...headerOptions, animation: 'fade' }}>
            <LoginStack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        </LoginStack.Navigator>
    );
}

function AppStackNavigator() {
    const { hasOnboarded } = useAuth();

    return (
        <RootStack.Navigator
            initialRouteName={hasOnboarded ? 'MainTabs' : 'Onboarding'}
            screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
        >
            {!hasOnboarded && <RootStack.Screen name="Onboarding" component={OnboardingScreen} />}
            <RootStack.Screen name="MainTabs" component={MainTabs} />
        </RootStack.Navigator>
    );
}

export default function DynamicStackNavigator() {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fffaf7' }}>
                <ActivityIndicator color="#ff6b35" size="large" />
            </View>
        );
    }

    return (
        <NavigationContainer linking={linking as any}>
            {isAuthenticated ? <AppStackNavigator /> : <LoginStackNavigator />}
        </NavigationContainer>
    );
}
