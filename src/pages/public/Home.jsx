import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import { ArrowRight, Music, Heart, MessageCircle, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { collection, query, where, orderBy, limit, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import EventCard from '../../components/ui/EventCard';
const Home = () => {
    const [featuredEvents, setFeaturedEvents] = useState([]);
    const [pageContent, setPageContent] = useState({
        heroBadge: 'A Community Platform for Live Experiences',
        heroTitleMain: 'Beyond the Screen,',
        heroTitleItalic: 'Into the Circle.',
        heroDescription: 'Sukoon Circle is where a modern generation meets reality. We organize live experiences — from poetry to disco to cardio — to give every person a creative way to connect.',
        philosophyTitle: 'Fun yet creative.',
        philosophySubtitle: 'Social life reimagined.',
        philosophyDescription: "People need healing, and we find it through gathering. Whether it's a silent disco, a poetry night, or an intentional movement session, every Sukoon event is a new experience designed to help you meet people outside the digital noise.",
        heroImage: '',
        categories: [
            { title: 'Movement', icon: 'Heart', img: '/images/movement.png', desc: 'Run • Yoga • Breathwork' },
            { title: 'Expression', icon: 'Music', img: '/images/expression.png', desc: 'Music • Poetry • Art' },
            { title: 'Circles', icon: 'MessageCircle', img: '/images/circles.png', desc: 'Community sharing' },
            { title: 'Rituals', icon: 'Users', img: '/images/rituals.png', desc: 'Meditation • Sacred practices' },
        ]
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch events
                const eventsRef = collection(db, 'events');
                const q = query(
                    eventsRef,
                    where('status', '==', 'upcoming'),
                    orderBy('date', 'asc'),
                    limit(3)
                );
                const querySnapshot = await getDocs(q);
                const eventsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setFeaturedEvents(eventsData);

                // Fetch CMS content
                const contentRef = doc(db, 'site_content', 'home');
                const contentSnap = await getDoc(contentRef);
                if (contentSnap.exists()) {
                    const data = contentSnap.data();
                    setPageContent(prev => ({ 
                        ...prev, 
                        ...data,
                        // Ensure categories stay as an array even if missing in DB
                        categories: data.categories || prev.categories 
                    }));
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                
                // Fallback: Fetch all events if the complex query fails (likely index issue)
                try {
                    const simpleQuery = query(collection(db, 'events'), limit(3));
                    const simpleSnap = await getDocs(simpleQuery);
                    setFeaturedEvents(simpleSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
                } catch (e) {
                    console.error("Simple fallback also failed", e);
                }
            }
        };

        fetchData();
    }, []);

    const categories = [
        { title: 'Movement', icon: Heart, img: '/images/movement.png', desc: 'Run • Yoga • Breathwork' },
        { title: 'Expression', icon: Music, img: '/images/expression.png', desc: 'Music • Poetry • Art' },
        { title: 'Circles', icon: MessageCircle, img: '/images/circles.png', desc: 'Community sharing' },
        { title: 'Rituals', icon: Users, img: '/images/rituals.png', desc: 'Meditation • Sacred practices' },
    ];

    return (
        <div className="overflow-hidden">
            <SEO
                title="Home"
                description="The ultimate community for intentional living and conscious gathering in Faridabad. Experience wellness, art, and connection beyond the screen."
                keywords="Sukoon Circle Home, Faridabad wellness community, intentional gatherings India, conscious living, social circles Faridabad"
            />
            {/* Hero Section */}
            <section className="relative min-h-screen">
                <div className="absolute inset-0 z-0">
                    <img
                        src={pageContent.heroImage || "/images/hero.png"}
                        alt="Sukoon Circle Gathering"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=2000&auto=format&fit=crop";
                        }}
                    />
                    {/* Immersive Overlay for Premium Contrast */}
                    <div className="absolute inset-0 bg-black/40 z-[1]"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-sukoon-brown/60 via-transparent to-transparent z-[2]"></div>
                </div>

                <div className="container-custom relative z-10 flex flex-col items-start justify-center min-h-screen pt-32 pb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-left w-full max-w-4xl"
                    >
                        <span className="inline-block text-[10px] md:text-[11px] uppercase tracking-[0.8em] font-black mb-8 text-sukoon-terracotta drop-shadow-md">
                            {pageContent.heroBadge}
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl xl:text-[8vw] font-serif mb-12 leading-[1] md:leading-[0.95] tracking-tighter text-white drop-shadow-2xl">
                            Beyond the Screen, <br />
                            <span className="italic font-normal text-sukoon-beige">Into the Circle.</span>
                        </h1>
                        <p className="text-lg md:text-xl lg:text-2xl mb-16 text-white text-opacity-90 font-light leading-relaxed tracking-wide drop-shadow-lg max-w-2xl">
                            {pageContent.heroDescription}
                        </p>
                        <div className="flex flex-col md:flex-row gap-10 justify-start items-center">
                            <Link to="/join" className="bg-sukoon-olive text-white px-12 py-6 rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-sukoon-terracotta transition-all duration-500 hover:scale-105 shadow-2xl shadow-black/20 flex items-center gap-6">
                                Enter the Circle
                                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-500" />
                            </Link>
                            <Link to="/events" className="text-[11px] uppercase tracking-[0.4em] font-black text-white hover:text-sukoon-terracotta transition-all duration-500 border-b border-white/20 pb-2 hover:border-sukoon-terracotta">
                                Explore Experiences
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll Indicator - Moved to right for better balance and no overlap */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="absolute bottom-12 right-12 md:right-24 flex flex-col items-center gap-6 text-white text-opacity-40"
                >
                    <span className="text-[9px] uppercase tracking-[0.6em] [writing-mode:vertical-lr] font-black">Scroll</span>
                    <div className="w-[1px] h-20 bg-white/20 relative overflow-hidden">
                        <motion.div
                            animate={{ y: [-20, 80] }}
                            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                            className="absolute top-0 left-0 w-full h-8 bg-sukoon-terracotta"
                        />
                    </div>
                </motion.div>
            </section>

            {/* Philosophy Teaser */}
            <section className="py-32 bg-sukoon-cream relative overflow-hidden">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-xs uppercase tracking-[0.5em] text-sukoon-terracotta font-bold mb-8 block font-sans">Our Intent</span>
                            <h2 className="heading-lg mb-10 text-sukoon-brown">
                                {pageContent.philosophyTitle} <br />
                                <span className="italic text-sukoon-olive">{pageContent.philosophySubtitle}</span>
                            </h2>
                            <p className="text-lg md:text-xl text-sukoon-brown text-opacity-80 leading-relaxed font-light mb-16 px-4">
                                {pageContent.philosophyDescription}
                            </p>
                            <Link to="/about" className="text-xs uppercase tracking-[0.3em] font-bold text-sukoon-terracotta hover:text-sukoon-olive transition-colors flex items-center justify-center gap-2">
                                Our Philosophy <ArrowRight size={14} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Experience Categories */}
            <section className="py-32 bg-white">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-sukoon-brown/5 pb-10">
                        <div className="max-w-xl">
                            <span className="text-[10px] uppercase tracking-[0.5em] text-sukoon-terracotta font-black mb-6 block">Categories</span>
                            <h2 className="text-5xl md:text-6xl font-serif leading-tight text-sukoon-brown">Gatherings designed for <span className="italic text-sukoon-olive">soul restoration.</span></h2>
                        </div>
                        <div className="hidden md:block pb-2">
                            <Link to="/events" className="text-[11px] uppercase tracking-[0.4em] font-black text-sukoon-brown hover:text-sukoon-terracotta transition-all border-b border-sukoon-brown/20 pb-2">Full Calendar</Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {pageContent.categories.map((cat, idx) => {
                            const Icon = { Music, Heart, MessageCircle, Users }[cat.icon] || Music;
                            return (
                                <motion.div
                                    key={cat.title}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                    className="group cursor-pointer relative h-[480px] overflow-hidden rounded-[40px] floating"
                                >
                                    <img
                                        src={cat.img}
                                        alt={cat.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s] ease-out"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop";
                                        }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-sukoon-charcoal/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-all duration-700"></div>
                                    <div className="absolute inset-0 p-10 flex flex-col justify-end">
                                        <div className="glass w-14 h-14 rounded-full flex items-center justify-center mb-6 scale-90 group-hover:scale-110 transition-transform duration-500 bg-white/10 backdrop-blur-md border border-white/20">
                                            <Icon size={26} className={idx % 2 === 0 ? 'text-sukoon-terracotta' : 'text-sukoon-olive'} />
                                        </div>
                                        <h3 className="text-3xl font-serif mb-4 tracking-tight text-white group-hover:text-sukoon-terracotta transition-colors duration-500 uppercase">{cat.title}</h3>
                                        <p className="text-[11px] text-white/70 font-light tracking-[0.1em] max-w-[200px] leading-relaxed transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-700">
                                            {cat.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Featured Events */}
            <section className="py-32 bg-sukoon-beige">
                <div className="container-custom">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12 border-b border-sukoon-brown/5 pb-10">
                        <div className="max-w-xl">
                            <span className="text-[10px] uppercase tracking-[0.5em] text-sukoon-terracotta font-black mb-6 block">The Calendar</span>
                            <h2 className="text-5xl md:text-6xl font-serif text-sukoon-brown">Upcoming <span className="italic text-sukoon-olive">Gatherings.</span></h2>
                        </div>
                        <div className="hidden md:block pb-2">
                            <Link to="/events" className="text-[11px] uppercase tracking-[0.4em] font-black text-sukoon-brown hover:text-sukoon-terracotta transition-all border-b border-sukoon-brown/20 pb-2">View Calendar</Link>
                        </div>
                    </div>

                    {featuredEvents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {featuredEvents.map((event, idx) => (
                                <EventCard key={event.id} event={event} index={idx} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white border border-sukoon-charcoal border-opacity-5">
                            <p className="font-serif italic text-xl text-sukoon-charcoal text-opacity-40">No gatherings announced yet.</p>
                            <Link to="/join" className="text-xs uppercase tracking-[0.2em] text-sukoon-clay mt-6 inline-block hover:underline underline-offset-8">Be the first to know</Link>
                        </div>
                    )}

                    <div className="md:hidden mt-16 flex justify-center">
                        <Link to="/events" className="btn-secondary">View Calendar</Link>
                    </div>
                </div>
            </section>

            {/* Join Section */}
            <section className="py-40 bg-sukoon-brown text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-10 left-10 text-[300px] font-serif italic select-none">S</div>
                    <div className="absolute bottom-10 right-10 text-[300px] font-serif italic select-none">C</div>
                </div>

                <div className="container-custom relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <h2 className="heading-lg mb-8 text-white">Enter the Circle</h2>
                        <p className="max-w-xl mx-auto text-lg text-white text-opacity-80 font-light mb-12">
                            Join an intentional community of thinkers, artists, and conscious livers. Receive invitations to our gatherings.
                        </p>
                        <Link to="/join" className="bg-white text-sukoon-brown px-12 py-6 rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-sukoon-olive hover:text-white transition-all shadow-2xl">
                            Join the Movement
                        </Link>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
