import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './lib/firebase';

const mockEvents = [
    {
        title: "Slower Rhythms at Sunset",
        description: "An intentional evening of deep listening and spoken word poetry. No phones, just the sound of the desert wind and the human voice.",
        date: "2026-04-15",
        time: "17:30 — 20:00",
        location: "Al Qudra Desert, Dubai",
        category: "The Stage",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=2070&auto=format&fit=crop",
        status: "upcoming"
    },
    {
        title: "The Midnight Disco Ritual",
        description: "A silent disco experience designed for release. Move beyond the performance of the dance floor and find your own flow.",
        date: "2026-04-22",
        time: "22:00 — 01:00",
        location: "Concrete, Alserkal Avenue",
        category: "The Vibe",
        image: "https://images.unsplash.com/photo-1514525253361-bee8718a747c?q=80&w=1964&auto=format&fit=crop",
        status: "upcoming"
    },
    {
        title: "Movement for the Modern Soul",
        description: "A rhythmic cardio session that doubles as active meditation. High energy, low ego, collective oxygen.",
        date: "2026-05-02",
        time: "08:30 — 10:00",
        location: "Kite Beach, Dubai",
        category: "The Vibe",
        image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=2070&auto=format&fit=crop",
        status: "upcoming"
    },
    {
        title: "Screen-Free Dialogue",
        description: "A circular conversation around the future of human connection. We leave our digital identities at the door.",
        date: "2026-03-20",
        time: "19:00 — 21:30",
        location: "Jameel Arts Centre",
        category: "The Circle",
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2048&auto=format&fit=crop",
        status: "upcoming"
    }
];

const mockSubscribers = [
    { name: "Zaid Ahmed", email: "zaid@example.com", city: "Dubai" },
    { name: "Layla Smith", email: "layla@example.com", city: "London" },
    { name: "Omar Rashid", email: "omar@example.com", city: "Abu Dhabi" }
];

export const seedDatabase = async () => {
    console.log("Starting to manifest mock data...");

    try {
        // Seed Events
        for (const event of mockEvents) {
            await addDoc(collection(db, 'events'), {
                ...event,
                createdAt: serverTimestamp()
            });
        }
        console.log("Experiences manifested.");

        // Seed Subscribers
        for (const sub of mockSubscribers) {
            await addDoc(collection(db, 'subscribers'), {
                ...sub,
                createdAt: serverTimestamp()
            });
        }
        console.log("Registry populated.");

        alert("Database seeded successfully! Refresh your page to see the circle in action.");
    } catch (error) {
        console.error("Error seeding database:", error);
        alert("Seeding failed. Please check your Firebase configuration and console.");
    }
};
