import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, ArrowLeft, Share2, Music, Heart, MessageCircle, Users } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const eventRef = doc(db, 'events', id);
                const eventSnap = await getDoc(eventRef);

                if (eventSnap.exists()) {
                    setEvent({ id: eventSnap.id, ...eventSnap.data() });
                }
            } catch (error) {
                console.error("Error fetching event details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-sukoon-beige">
            <div className="font-serif italic text-2xl text-sukoon-brown text-opacity-40 animate-pulse">Gathering details...</div>
        </div>
    );

    if (!event) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-sukoon-beige px-4 text-center">
            <h2 className="text-3xl font-serif mb-10 italic text-sukoon-brown opacity-60">Gathering not found.</h2>
            <Link to="/events" className="bg-sukoon-olive text-white px-10 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.4em]">Return to Calendar</Link>
        </div>
    );

    const categoryIcons = {
        'Music': Music,
        'Movement': Heart,
        'Conversations': MessageCircle,
        'Gatherings': Users,
    };
    const Icon = categoryIcons[event.category] || Users;

    return (
        <div className="pb-32 bg-sukoon-beige">
            {/* Header section with category and navigation */}
            <section className="pt-24 pb-12">
                <div className="container-custom">
                    <div className="flex justify-between items-center mb-16">
                        <Link to="/events" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] font-black text-sukoon-brown hover:text-sukoon-terracotta transition-all">
                            <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                            Back to Calendar
                        </Link>
                        <button className="text-sukoon-brown/40 hover:text-sukoon-terracotta transition-colors flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] font-black">
                            Share <Share2 size={16} />
                        </button>
                    </div>

                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex justify-center mb-10">
                                <div className="w-16 h-16 rounded-full border border-sukoon-terracotta/20 flex items-center justify-center text-sukoon-terracotta bg-sukoon-terracotta/5 shadow-xl shadow-sukoon-terracotta/10">
                                    <Icon size={24} />
                                </div>
                            </div>
                            <span className="text-[10px] uppercase tracking-[0.8em] text-sukoon-terracotta font-black mb-8 block">
                                {event.category}
                            </span>
                            <h1 className="text-6xl md:text-8xl font-serif text-sukoon-brown mb-10 tracking-tight">{event.title}</h1>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Hero Image Section */}
            <section className="container-custom mb-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="aspect-video w-full overflow-hidden bg-sukoon-brown shadow-2xl relative rounded-[40px] md:rounded-[80px]"
                >
                    <img
                        src={event.image || '/images/hero.png'}
                        alt={event.title}
                        className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sukoon-brown/40 to-transparent"></div>
                </motion.div>
            </section>

            {/* Main Info Section */}
            <section className="container-custom">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                        {/* Sidebar Details */}
                        <div className="lg:col-span-4 order-2 lg:order-1">
                            <div className="bg-white p-12 shadow-[0_40px_100px_rgba(0,0,0,0.08)] border border-sukoon-brown/5 relative rounded-[60px]">
                                <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-brown mb-12 border-b border-sukoon-brown/10 pb-6 flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 rounded-full bg-sukoon-olive"></div>
                                    The Logisticals
                                </h3>

                                <div className="space-y-12">
                                    <div className="flex items-start gap-8">
                                        <div className="w-10 h-10 rounded-full border border-sukoon-olive/10 flex items-center justify-center text-sukoon-olive bg-sukoon-olive/5"><Calendar size={16} /></div>
                                        <div>
                                            <p className="text-[9px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-2">When we gather</p>
                                            <p className="text-sm font-serif italic text-sukoon-brown">
                                                {format(parseISO(event.date), 'MMMM dd, yyyy')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-8">
                                        <div className="w-10 h-10 rounded-full border border-sukoon-olive/10 flex items-center justify-center text-sukoon-olive bg-sukoon-olive/5"><Clock size={16} /></div>
                                        <div>
                                            <p className="text-[9px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-2">The timing</p>
                                            <p className="text-sm font-serif italic text-sukoon-brown">{event.time}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-8">
                                        <div className="w-10 h-10 rounded-full border border-sukoon-olive/10 flex items-center justify-center text-sukoon-olive bg-sukoon-olive/5"><MapPin size={16} /></div>
                                        <div>
                                            <p className="text-[9px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-2">Where to find us</p>
                                            <p className="text-sm font-serif italic text-sukoon-brown">{event.location}</p>
                                        </div>
                                    </div>

                                    <div className="mt-12 pt-12 border-t border-sukoon-brown/10 space-y-6">
                                        <Link to="/join" className="bg-sukoon-olive text-white w-full block text-center py-6 px-4 rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-sukoon-terracotta transition-all shadow-xl shadow-sukoon-olive/20">
                                            Reserve Invitation
                                        </Link>
                                        <p className="text-[10px] text-center mt-6 text-sukoon-brown/40 uppercase tracking-[0.3em] font-bold leading-loose px-2">
                                            Members only. <br />
                                            Join the movement to attend.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="lg:col-span-8 order-1 lg:order-2">
                            <div className="prose prose-lg max-w-none">
                                <h3 className="text-4xl md:text-5xl font-serif mb-12 text-sukoon-brown leading-[1.1] tracking-tight">
                                    The Essence of <br />
                                    <span className="italic text-sukoon-terracotta">{event.title}</span>
                                </h3>

                                <div className="text-xl md:text-2xl text-sukoon-brown font-light leading-relaxed mb-16 whitespace-pre-line opacity-70">
                                    {event.description}
                                </div>

                                {/* Additional content block */}
                                <div className="my-24 p-1 bg-sukoon-olive/5 rounded-[60px]">
                                    <div className="border border-sukoon-olive/10 p-16 md:p-24 rounded-[60px] bg-white/50 backdrop-blur-sm shadow-xl shadow-sukoon-olive/5">
                                        <p className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-olive mb-10">Shared Presence</p>
                                        <p className="italic font-serif text-3xl md:text-4xl text-sukoon-brown leading-relaxed tracking-tight">
                                            "A night of quiet presence, where the music doesn't demand focus, but invites it. Where conversations start without questions about what you do, and end with who you are."
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer background decorative text */}
            <div className="mt-48 border-t border-sukoon-brown/5 pt-20">
                <div className="container-custom flex justify-center">
                    <div className="text-8xl md:text-[15vw] font-serif font-black text-sukoon-brown text-opacity-[0.03] select-none italic">Experience</div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
