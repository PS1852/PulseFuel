/**
 * Global Brand Identity Configuration
 * 
 * Changing these values will update the identity across the entire site
 * including Navbar, Footer, Hero, and all Meta tags.
 */

export const BRAND = {
    name: 'PulseFuel',
    namePrimary: 'Pulse',
    nameSecondary: 'Fuel',
    tagline: 'Fuel Your Unstoppable Energy',
    description: 'PulseFuel delivers science-backed, zero-sugar energy drinks engineered for peak performance. No crash. No compromise.',

    contact: {
        email: 'hello@pulsefuel.com',
        phone: '+1 310-555-0144',
        phoneFormatted: '+1 (310) 555-0144',
        address: '1200 Energy Blvd, Los Angeles, CA 90015',
        city: 'Los Angeles',
    },

    social: {
        instagram: 'https://instagram.com/pulsefuel',
        twitter: 'https://twitter.com/pulsefuel',
        facebook: 'https://facebook.com/pulsefuel',
    },

    seo: {
        keywords: 'energy drink, zero sugar, performance, focus, fitness, electrolytes',
        favicon: '/vite.svg',
    },

    copyright: `© ${new Date().getFullYear()} PulseFuel Inc. All rights reserved.`,
    disclaimer: 'Fuel Responsibly. Not recommended for children.',
};
