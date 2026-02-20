export interface Product {
    id: string;
    name: string;
    flavor: string;
    tagline: string;
    description: string;
    price: number;
    color: string;
    gradient: string;
    caffeine: number;
    calories: number;
    sugar: number;
    volume: string;
    ingredients: string[];
    nutrition: {
        servingSize: string;
        totalFat: string;
        sodium: string;
        totalCarbs: string;
        protein: string;
        vitaminB6: string;
        vitaminB12: string;
        niacin: string;
        taurine: string;
    };
    image: string;
}

export const products: Product[] = [
    {
        id: 'volt-lime',
        name: 'Volt Lime',
        flavor: 'Citrus Surge',
        tagline: 'Electrify Your Senses',
        description: 'A zesty burst of lime and citrus that jolts your energy to the next level. Perfect for those early morning power sessions.',
        price: 3.49,
        color: '#22c55e',
        gradient: 'from-green-500 to-emerald-400',
        caffeine: 200,
        calories: 10,
        sugar: 0,
        volume: '473ml / 16 fl oz',
        ingredients: ['Carbonated Water', 'Citric Acid', 'Taurine', 'Caffeine', 'Natural Lime Flavor', 'B-Vitamins', 'Sucralose'],
        nutrition: {
            servingSize: '473ml',
            totalFat: '0g',
            sodium: '200mg',
            totalCarbs: '3g',
            protein: '0g',
            vitaminB6: '250%',
            vitaminB12: '410%',
            niacin: '150%',
            taurine: '2000mg',
        },
        image: '',
    },
    {
        id: 'blaze-berry',
        name: 'Blaze Berry',
        flavor: 'Mixed Berry Inferno',
        tagline: 'Ignite Your Performance',
        description: 'An explosive mix of blueberry, raspberry, and açaí that fuels your body and fires up your mind.',
        price: 3.49,
        color: '#a855f7',
        gradient: 'from-purple-500 to-fuchsia-500',
        caffeine: 250,
        calories: 15,
        sugar: 0,
        volume: '473ml / 16 fl oz',
        ingredients: ['Carbonated Water', 'Citric Acid', 'Taurine', 'Caffeine', 'Natural Berry Flavor', 'B-Vitamins', 'Sucralose', 'Açaí Extract'],
        nutrition: {
            servingSize: '473ml',
            totalFat: '0g',
            sodium: '210mg',
            totalCarbs: '4g',
            protein: '0g',
            vitaminB6: '300%',
            vitaminB12: '500%',
            niacin: '200%',
            taurine: '2500mg',
        },
        image: '',
    },
    {
        id: 'arctic-frost',
        name: 'Arctic Frost',
        flavor: 'Icy Mint Blast',
        tagline: 'Cool Under Pressure',
        description: 'Crisp arctic mint meets glacier-fresh coolness. The chill you need when the heat is on.',
        price: 3.49,
        color: '#06b6d4',
        gradient: 'from-cyan-500 to-sky-400',
        caffeine: 180,
        calories: 5,
        sugar: 0,
        volume: '473ml / 16 fl oz',
        ingredients: ['Carbonated Water', 'Citric Acid', 'Taurine', 'Caffeine', 'Natural Peppermint Flavor', 'B-Vitamins', 'Sucralose'],
        nutrition: {
            servingSize: '473ml',
            totalFat: '0g',
            sodium: '180mg',
            totalCarbs: '2g',
            protein: '0g',
            vitaminB6: '200%',
            vitaminB12: '350%',
            niacin: '150%',
            taurine: '1800mg',
        },
        image: '',
    },
    {
        id: 'solar-mango',
        name: 'Solar Mango',
        flavor: 'Tropical Heatwave',
        tagline: 'Radiate Pure Energy',
        description: 'Sun-kissed mango and passionfruit collide to deliver tropical energy that burns bright all day.',
        price: 3.99,
        color: '#f59e0b',
        gradient: 'from-amber-500 to-orange-400',
        caffeine: 220,
        calories: 20,
        sugar: 2,
        volume: '473ml / 16 fl oz',
        ingredients: ['Carbonated Water', 'Citric Acid', 'Taurine', 'Caffeine', 'Natural Mango Flavor', 'Passionfruit Extract', 'B-Vitamins', 'Sucralose'],
        nutrition: {
            servingSize: '473ml',
            totalFat: '0g',
            sodium: '190mg',
            totalCarbs: '5g',
            protein: '0g',
            vitaminB6: '280%',
            vitaminB12: '460%',
            niacin: '180%',
            taurine: '2200mg',
        },
        image: '',
    },
    {
        id: 'midnight-grape',
        name: 'Midnight Grape',
        flavor: 'Dark Grape Storm',
        tagline: 'Unleash the Night',
        description: 'Deep concord grape intensity meets midnight mystery. For those who own the night.',
        price: 3.99,
        color: '#ec4899',
        gradient: 'from-pink-500 to-rose-600',
        caffeine: 300,
        calories: 10,
        sugar: 0,
        volume: '473ml / 16 fl oz',
        ingredients: ['Carbonated Water', 'Citric Acid', 'Taurine', 'Caffeine', 'Natural Grape Flavor', 'B-Vitamins', 'Sucralose', 'Elderberry Extract'],
        nutrition: {
            servingSize: '473ml',
            totalFat: '0g',
            sodium: '220mg',
            totalCarbs: '3g',
            protein: '0g',
            vitaminB6: '350%',
            vitaminB12: '600%',
            niacin: '250%',
            taurine: '3000mg',
        },
        image: '',
    },
    {
        id: 'original-pulse',
        name: 'Original Pulse',
        flavor: 'Classic Energy',
        tagline: 'The OG Fuel',
        description: 'Where it all started. The original PulseFuel formula that set the standard for high-octane energy.',
        price: 2.99,
        color: '#10b981',
        gradient: 'from-emerald-500 to-teal-400',
        caffeine: 160,
        calories: 10,
        sugar: 0,
        volume: '473ml / 16 fl oz',
        ingredients: ['Carbonated Water', 'Citric Acid', 'Taurine', 'Caffeine', 'Natural Flavors', 'B-Vitamins', 'Sucralose'],
        nutrition: {
            servingSize: '473ml',
            totalFat: '0g',
            sodium: '170mg',
            totalCarbs: '3g',
            protein: '0g',
            vitaminB6: '200%',
            vitaminB12: '300%',
            niacin: '150%',
            taurine: '1600mg',
        },
        image: '',
    },
];

export const storeLocations = [
    { id: 1, name: 'PulseFuel HQ Store', address: '1200 Energy Blvd, Los Angeles, CA 90015', lat: 34.0407, lng: -118.2468, hours: '6AM – 10PM', phone: '(310) 555-0101' },
    { id: 2, name: 'Downtown Pulse Hub', address: '450 Adrenaline Ave, New York, NY 10001', lat: 40.7484, lng: -73.9967, hours: '7AM – 11PM', phone: '(212) 555-0202' },
    { id: 3, name: 'Bay Area Fuel Station', address: '888 Boost St, San Francisco, CA 94103', lat: 37.7749, lng: -122.4194, hours: '6AM – 9PM', phone: '(415) 555-0303' },
    { id: 4, name: 'Miami Pulse Point', address: '321 Voltage Ln, Miami, FL 33131', lat: 25.7617, lng: -80.1918, hours: '7AM – 10PM', phone: '(305) 555-0404' },
    { id: 5, name: 'Chicago Energy Depot', address: '700 Power Dr, Chicago, IL 60601', lat: 41.8781, lng: -87.6298, hours: '6AM – 9PM', phone: '(312) 555-0505' },
    { id: 6, name: 'Austin Fuel Zone', address: '155 Charged Creek Rd, Austin, TX 78701', lat: 30.2672, lng: -97.7431, hours: '7AM – 10PM', phone: '(512) 555-0606' },
];
