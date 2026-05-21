# FoodieGo - Food Delivery App

FoodieGo is an Expo SDK 55 React Native food delivery demo app. It focuses on nested navigation, route params, persisted mock auth, cart state, searchable restaurant data, demo orders, and populated screens for a complete assignment flow.

## Tech Stack

- Expo SDK 55
- React 19.2.0
- React Native 0.83.6
- TypeScript
- React Navigation
- AsyncStorage
- Expo Vector Icons
- React Native Reanimated
- React Native Worklets
- React Native Gesture Handler
- React Native Screens
- React Native Safe Area Context
- React Native Masked View

## Packages Used

```json
{
  "@react-native-async-storage/async-storage": "2.2.0",
  "@react-native-masked-view/masked-view": "0.3.2",
  "@react-navigation/bottom-tabs": "^7.16.1",
  "@react-navigation/drawer": "^7.10.2",
  "@react-navigation/elements": "^2.9.18",
  "@react-navigation/native": "^7.2.4",
  "@react-navigation/native-stack": "^7.15.1",
  "@react-navigation/stack": "^7.9.2",
  "expo": "~55.0.25",
  "expo-status-bar": "~55.0.6",
  "react": "19.2.0",
  "react-native": "0.83.6",
  "react-native-gesture-handler": "~2.30.0",
  "react-native-reanimated": "4.2.1",
  "react-native-safe-area-context": "~5.6.2",
  "react-native-screens": "~4.23.0",
  "react-native-worklets": "0.7.4"
}
```

Note: `react-native-worklets` is pinned to `0.7.4` because Expo SDK 55 uses this compatible version with Reanimated `4.2.1`. This avoids the `installTurboModule` runtime crash.

## App Features

- Mock login flow with auth state persisted using AsyncStorage.
- Onboarding screen before entering the main app.
- Bottom tab navigation for Home, Search, Orders, and Profile.
- Home screen with 8 demo restaurants.
- Restaurant detail screen with 5 menu items per restaurant.
- Cart screen with checkout flow and food suggestions when empty.
- Search screen that filters restaurants by name, cuisine, featured dish, and menu items.
- Orders screen with 6 demo orders.
- Profile drawer with custom drawer content.
- Settings screen with multiple demo toggles.
- Help screen with support topic cards.
- Deep linking support with the `foodapp://` scheme.
- Orders tab badge when cart items exist.
- Tab bar hidden on Restaurant Detail and Cart screens.

## Navigation Structure

```text
NavigationContainer
|-- LoginStack
|   `-- Login
`-- AppStack
    |-- Onboarding
    `-- MainTabs
        |-- HomeTab
        |   `-- RestaurantStack
        |       |-- HomeList
        |       |-- RestaurantDetail
        |       `-- Cart
        |-- Search
        |-- Orders
        `-- ProfileTab
            `-- ProfileDrawer
                |-- Profile
                |-- My Orders
                |-- Settings
                `-- Help
```

## Project Structure

```text
src
|-- context
|   |-- AuthContext.tsx
|   `-- CartContext.tsx
|-- data
|   `-- restaurants.ts
|-- navigator
|   `-- stack
|       `-- DynamicStackNavigator.tsx
`-- screens
    |-- CartScreen.tsx
    |-- DetailScreen.tsx
    |-- HelpScreen.tsx
    |-- HomeScreen.tsx
    |-- LoginScreen.tsx
    |-- OnboardingScreen.tsx
    |-- OrdersScreen.tsx
    |-- ProfileScreen.tsx
    |-- SearchScreen.tsx
    `-- SettingsScreen.tsx
```

## Important Files

- `App.tsx` - wraps the app with providers and navigation.
- `index.ts` - registers the Expo root component.
- `src/navigator/stack/DynamicStackNavigator.tsx` - contains all stack, tab, drawer, and linking configuration.
- `src/context/AuthContext.tsx` - handles mock login, logout, onboarding, and AsyncStorage persistence.
- `src/context/CartContext.tsx` - handles cart items, item count, totals, add to cart, and clear cart.
- `src/data/restaurants.ts` - demo restaurants, images, prices, cuisines, and menu items.

## Demo Data

- 8 restaurants.
- 5 menu items per restaurant.
- 6 demo order history cards.
- 6 profile information rows.
- 6 settings options.
- 6 help topics.
- Search fallback suggestions so the screen is never empty.

## Deep Linking

The app uses this URL scheme:

```text
foodapp://
```

Example restaurant link:

```text
foodapp://restaurant/123
```

## Run The App

Install dependencies:

```bash
bun install
```

Start Expo:

```bash
npx expo start --clear
```

Run on Android:

```bash
npx expo start --android
```

Run on iOS:

```bash
npx expo start --ios
```

Run on web:

```bash
npx expo start --web
```

## Type Check

```bash
npx tsc --noEmit
```

## Assignment Concepts Covered

- Stack navigation
- Bottom tab navigation
- Drawer navigation
- Nested navigators
- Route params
- `navigate`
- `goBack`
- `replace`
- `CommonActions.reset`
- Custom drawer content
- Tab badges
- Conditional tab bar visibility
- AsyncStorage persistence
- Context API for auth and cart state
- Deep linking
- FlatList rendering
- Search/filter UI
- Demo data driven screens
