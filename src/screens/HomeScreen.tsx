import React from 'react';
import { FlatList, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { restaurants } from '../data/restaurants';
import type { RestaurantStackParamList } from '../navigator/stack/DynamicStackNavigator';

type HomeNavigation = NativeStackNavigationProp<RestaurantStackParamList, 'HomeList'>;

export default function HomeScreen() {
    const navigation = useNavigation<HomeNavigation>();

    return (
        <View style={styles.container}>
            <View style={styles.hero}>
                <Text style={styles.eyebrow}>Delivering now</Text>
                <Text style={styles.title}>Fresh meals near you</Text>
                <Text style={styles.subtitle}>Pick a restaurant and send its name and price through route params.</Text>
            </View>

            <FlatList
                data={restaurants}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <Pressable
                        style={styles.card}
                        onPress={() =>
                            navigation.navigate('RestaurantDetail', {
                                id: item.id,
                                restaurantName: item.name,
                                price: item.price,
                            })
                        }
                    >
                        <ImageBackground source={{ uri: item.image }} style={styles.image} imageStyle={styles.imageRadius}>
                            <View style={styles.rating}>
                                <Ionicons name="star" size={14} color="#ffb703" />
                                <Text style={styles.ratingText}>{item.rating}</Text>
                            </View>
                        </ImageBackground>
                        <View style={styles.cardBody}>
                            <View style={styles.cardCopy}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.meta}>{item.cuisine} - {item.deliveryTime}</Text>
                            </View>
                            <Text style={styles.price}>Rs {item.price}</Text>
                        </View>
                    </Pressable>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fffaf7',
    },
    hero: {
        padding: 20,
        paddingBottom: 12,
    },
    eyebrow: {
        color: '#ff6b35',
        fontWeight: '800',
        textTransform: 'uppercase',
    },
    title: {
        color: '#1f2937',
        fontSize: 30,
        fontWeight: '900',
        marginTop: 8,
    },
    subtitle: {
        color: '#64748b',
        lineHeight: 21,
        marginTop: 8,
    },
    list: {
        padding: 20,
        paddingTop: 8,
        gap: 18,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#f0e3da',
    },
    image: {
        height: 168,
        justifyContent: 'flex-start',
        alignItems: 'flex-end',
        padding: 12,
    },
    imageRadius: {
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    rating: {
        backgroundColor: '#fff',
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 6,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    ratingText: {
        color: '#1f2937',
        fontWeight: '900',
    },
    cardBody: {
        padding: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    cardCopy: { flex: 1 },
    name: {
        color: '#1f2937',
        fontSize: 18,
        fontWeight: '900',
    },
    meta: {
        color: '#64748b',
        marginTop: 4,
    },
    price: {
        color: '#0f766e',
        fontSize: 18,
        fontWeight: '900',
    },
});
