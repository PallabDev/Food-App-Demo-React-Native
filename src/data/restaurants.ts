export type Restaurant = {
    id: string;
    name: string;
    cuisine: string;
    rating: number;
    deliveryTime: string;
    price: number;
    image: string;
    featuredDish: string;
    menuItems: string[];
};

export const restaurants: Restaurant[] = [
    {
        id: '123',
        name: 'Tandoori Trails',
        cuisine: 'North Indian',
        rating: 4.8,
        deliveryTime: '25-30 min',
        price: 249,
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Butter chicken bowl',
        menuItems: ['Butter chicken bowl', 'Paneer tikka wrap', 'Dal makhani rice', 'Garlic naan combo', 'Tandoori momo'],
    },
    {
        id: '231',
        name: 'Pasta Piazza',
        cuisine: 'Italian',
        rating: 4.6,
        deliveryTime: '30-35 min',
        price: 329,
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Creamy pesto pasta',
        menuItems: ['Creamy pesto pasta', 'Margherita pizza', 'Lasagna slice', 'Bruschetta bites', 'Tiramisu cup'],
    },
    {
        id: '312',
        name: 'Sushi Social',
        cuisine: 'Japanese',
        rating: 4.7,
        deliveryTime: '35-40 min',
        price: 459,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Salmon maki platter',
        menuItems: ['Salmon maki platter', 'Veg tempura roll', 'Chicken katsu bowl', 'Miso soup', 'Matcha cheesecake'],
    },
    {
        id: '401',
        name: 'Burger Barn',
        cuisine: 'American',
        rating: 4.5,
        deliveryTime: '20-25 min',
        price: 219,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Smoky cheeseburger',
        menuItems: ['Smoky cheeseburger', 'Crispy chicken burger', 'Loaded fries', 'Onion rings', 'Chocolate shake'],
    },
    {
        id: '502',
        name: 'Biryani Box',
        cuisine: 'Hyderabadi',
        rating: 4.9,
        deliveryTime: '30-35 min',
        price: 289,
        image: 'https://images.unsplash.com/photo-1631515242808-497c3fbd3972?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Dum chicken biryani',
        menuItems: ['Dum chicken biryani', 'Veg handi biryani', 'Mutton seekh kebab', 'Mirchi salan', 'Double ka meetha'],
    },
    {
        id: '618',
        name: 'Taco Town',
        cuisine: 'Mexican',
        rating: 4.4,
        deliveryTime: '25-30 min',
        price: 199,
        image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Chipotle chicken tacos',
        menuItems: ['Chipotle chicken tacos', 'Bean burrito bowl', 'Nachos grande', 'Corn salsa cup', 'Churros'],
    },
    {
        id: '724',
        name: 'Wok Street',
        cuisine: 'Chinese',
        rating: 4.6,
        deliveryTime: '20-30 min',
        price: 239,
        image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Schezwan noodle bowl',
        menuItems: ['Schezwan noodle bowl', 'Chilli paneer', 'Veg spring rolls', 'Manchurian rice', 'Honey noodles'],
    },
    {
        id: '835',
        name: 'Green Garden',
        cuisine: 'Healthy',
        rating: 4.7,
        deliveryTime: '15-20 min',
        price: 269,
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop',
        featuredDish: 'Avocado quinoa salad',
        menuItems: ['Avocado quinoa salad', 'Mediterranean wrap', 'Protein smoothie', 'Hummus veggie box', 'Berry yogurt bowl'],
    },
];

export const getRestaurantById = (id?: string) =>
    restaurants.find((restaurant) => restaurant.id === id) ?? restaurants[0];
