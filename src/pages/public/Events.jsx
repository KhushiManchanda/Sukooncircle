import { useState, useEffect } from 'react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import SEO from '../../components/common/SEO';
import { format, isPast, isFuture, parseISO } from 'date-fns';
import EventCard from '../../components/ui/EventCard';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const eventsRef = collection(db, 'events');
                const q = query(eventsRef, orderBy('date', 'desc'));
                const querySnapshot = await getDocs(q);
                const eventsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setEvents(eventsData);
            } catch (error) {
                console.error("Error fetching events:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    // Split events into upcoming and past
    const upcomingEvents = events.filter(event => {
        try {
            // In a real app, 'date' should be a Timestamp or ISO string
            const eventDate = parseISO(event.date);
            return !isPast(eventDate) || format(eventDate, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd');
        } catch (e) {
            return event.status === 'upcoming';
        }
    }).sort((a, b) => new Date(a.date) - new Date(b.date));

    const pastEvents = events.filter(event => {
        try {
            const eventDate = parseISO(event.date);
            return isPast(eventDate) && format(eventDate, 'yyyy-MM-dd') !== format(new Date(), 'yyyy-MM-dd');
        } catch (e) {
            return event.status === 'past';
        }
    }).sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div className="pb-32 bg-sukoon-beige min-h-screen">
            <SEO
                title="Upcoming Circles & Events"
                description="Explore the upcoming cultural gatherings and wellness events at Sukoon Circle. From poetry nights to healing workshops in Faridabad."
                keywords="Sukoon Circle events, Faridabad gatherings, cultural calendar, yoga workshops, mindful events Faridabad"
            />
            <section className="pt-40 pb-32 bg-sukoon-olive text-white text-center rounded-b-[60px] md:rounded-b-[120px] shadow-2xl overflow-hidden relative">
                {/* Decorative grain/noise */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
                
                <div className="container-custom relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-xs uppercase tracking-[0.5em] text-white/60 font-black mb-8 block">Timeline</span>
                        <h1 className="text-6xl md:text-8xl font-serif italic mb-8">Calendar</h1>
                        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white text-opacity-80 font-light leading-relaxed px-4">
                            Curated experiences designed to foster connection, peace, and culture.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="container-custom mt-20">
                {loading ? (
                    <div className="text-center py-20 font-serif italic text-2xl text-sukoon-charcoal text-opacity-40">Loading Gathers...</div>
                ) : (
                    <>
                        {/* Upcoming Gatherings */}
                        <div className="mb-40">
                            <div className="flex items-center gap-6 mb-20 px-4">
                                <span className="text-[10px] uppercase tracking-[0.6em] text-sukoon-terracotta font-black">Upcoming Gathers</span>
                                <div className="flex-1 h-[1px] bg-sukoon-brown opacity-10"></div>
                            </div>

                            {upcomingEvents.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                                    {upcomingEvents.map((event, idx) => (
                                        <EventCard key={event.id} event={event} index={idx} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20 bg-sukoon-beige bg-opacity-30 border border-sukoon-charcoal border-opacity-5 rounded-sm">
                                    <p className="font-serif italic text-xl text-sukoon-charcoal text-opacity-40">No upcoming gatherings at the moment.</p>
                                    <Link to="/join" className="text-xs uppercase tracking-[0.2em] text-sukoon-clay mt-6 inline-block hover:underline underline-offset-8">Join the waitlist</Link>
                                </div>
                            )}
                        </div>

                        {/* Past Gatherings */}
                        <div className="bg-sukoon-cream/50 py-32 -mx-4 px-4 md:-mx-12 md:px-12 rounded-[60px] md:rounded-[120px]">
                            <div className="flex items-center gap-6 mb-20 px-4">
                                <span className="text-[10px] uppercase tracking-[0.6em] text-sukoon-brown opacity-40 font-black">Past Experiences</span>
                                <div className="flex-1 h-[1px] bg-sukoon-brown opacity-5"></div>
                            </div>

                            {pastEvents.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                    {pastEvents.map((event, idx) => (
                                        <motion.div
                                            key={event.id}
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group opacity-70 hover:opacity-100 transition-opacity"
                                        >
                                            <Link to={`/events/${event.id}`}>
                                                <div className="aspect-[3/4] overflow-hidden mb-6 bg-sukoon-charcoal">
                                                    <img
                                                        src={event.image || '/images/hero.png'}
                                                        alt={event.title}
                                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                    />
                                                </div>
                                                <div className="px-2 text-center md:text-left">
                                                    <h4 className="text-lg font-serif mb-2">{event.title}</h4>
                                                    <p className="text-[10px] uppercase tracking-[0.2em] text-sukoon-charcoal text-opacity-40">{format(parseISO(event.date), 'MMMM yyyy')}</p>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20">
                                    <p className="text-xs uppercase tracking-widest text-sukoon-charcoal text-opacity-30">Our history is just beginning.</p>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </section>
        </div>
    );
};

export default Events;
