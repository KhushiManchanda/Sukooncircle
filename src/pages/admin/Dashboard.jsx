import { useState, useEffect } from 'react';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion } from 'framer-motion';
import { Calendar, Users, Briefcase, TrendingUp, ArrowRight, Music, Heart, MessageCircle, ShieldAlert, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { seedDatabase } from '../../seed';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        events: 0,
        upcomingEvents: 0,
        subscribers: 0,
        collaborations: 0
    });
    const [recentEvents, setRecentEvents] = useState([]);
    const [recentCollabs, setRecentCollabs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Fetch Stats in parallel
                const [eventsSnap, subscribersSnap, collabSnap] = await Promise.all([
                    getDocs(collection(db, 'events')),
                    getDocs(collection(db, 'subscribers')),
                    getDocs(collection(db, 'collaborations'))
                ]);

                // Filter and sort events in-memory to avoid composite index requirement
                const allEvents = eventsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                const upcomingEvents = allEvents
                    .filter(event => event.status === 'upcoming')
                    .sort((a, b) => new Date(a.date) - new Date(b.date));

                setStats({
                    events: eventsSnap.size,
                    upcomingEvents: upcomingEvents.length,
                    subscribers: subscribersSnap.size,
                    collaborations: collabSnap.size
                });

                // Fetch Recent Activity
                setRecentEvents(upcomingEvents.slice(0, 2));
                setRecentCollabs(collabSnap.docs.slice(0, 3).map(doc => ({ id: doc.id, ...doc.data() })));

            } catch (err) {
                console.error("Error fetching stats:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const statCards = [
        { name: 'Total Gatherings', value: stats.events, icon: Calendar, color: 'text-sukoon-clay', path: '/admin/manage-events' },
        { name: 'Upcoming Circles', value: stats.upcomingEvents, icon: TrendingUp, color: 'text-green-600', path: '/admin/manage-events' },
        { name: 'Total Subscribers', value: stats.subscribers, icon: Users, color: 'text-sukoon-charcoal', path: '/admin/manage-subscribers' },
        { name: 'Collaboration Proposals', value: stats.collaborations, icon: Briefcase, color: 'text-blue-600', path: '/admin/manage-collaborations' },
    ];

    return (
        <div className="space-y-12 pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <h1 className="heading-lg mb-4 italic text-sukoon-charcoal">Sukoon Control Center</h1>
                    <p className="text-sm font-light text-sukoon-charcoal text-opacity-40 uppercase tracking-[0.3em]">System Overview & Live Manifestations</p>
                </motion.div>
                <div className="flex gap-4">
                    <button
                        onClick={seedDatabase}
                        className="text-[10px] uppercase tracking-[0.3em] font-medium border border-sukoon-charcoal border-opacity-10 px-6 py-4 hover:border-sukoon-clay hover:text-sukoon-clay transition-all"
                    >
                        Seed Mock Data
                    </button>
                    <Link to="/admin/create-event" className="btn-primary !py-4 flex items-center justify-center gap-4 group shadow-xl">
                        Create New Gathering <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-40 bg-white shadow-sm border border-sukoon-charcoal border-opacity-5 animate-pulse"></div>
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {statCards.map((stat, idx) => (
                        <motion.div
                            key={stat.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-8 shadow-sm border border-sukoon-charcoal border-opacity-5 hover:border-sukoon-clay transition-all relative group overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-2 h-full bg-sukoon-clay opacity-0 group-hover:opacity-20 transition-opacity"></div>
                            <div className="flex items-center gap-6 mb-4">
                                <div className={`p-4 bg-opacity-5 bg-sukoon-charcoal flex items-center justify-center rounded-none`}>
                                    <stat.icon size={22} className={stat.color} />
                                </div>
                                <div>
                                    <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-1">{stat.name}</h3>
                                    <p className="text-4xl font-serif">{stat.value}</p>
                                </div>
                            </div>
                            <Link to={stat.path} className="text-[10px] uppercase tracking-[0.3em] font-medium text-sukoon-clay opacity-0 group-hover:opacity-100 transition-all flex items-center gap-2 mt-4 ml-1">
                                View details <ArrowRight size={12} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-20">
                {/* Recent Experience Previews */}
                <section className="lg:col-span-8 space-y-12">
                    <div className="bg-white p-12 shadow-sm border border-sukoon-charcoal border-opacity-5 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-sukoon-clay"></div>
                        <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-sukoon-charcoal mb-12 flex justify-between items-center group cursor-pointer">
                            Incoming Experiences
                            <Link to="/admin/manage-events" className="text-[9px] font-bold text-sukoon-clay border-b border-sukoon-clay border-opacity-20 opacity-0 group-hover:opacity-100 transition-all">VIEW ALL GATHERINGS</Link>
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {recentEvents.length > 0 ? recentEvents.map(event => (
                                <div key={event.id} className="group">
                                    <div className="aspect-[16/10] overflow-hidden bg-sukoon-beige mb-6 relative">
                                        <img
                                            src={event.image || '/images/hero.png'}
                                            alt={event.title}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = '/images/hero.png';
                                            }}
                                            className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-[2s]"
                                        />
                                        <div className="absolute top-4 left-4 bg-white px-3 py-1 text-[8px] font-bold uppercase tracking-widest text-sukoon-charcoal">
                                            {event.category}
                                        </div>
                                    </div>
                                    <h3 className="font-serif text-lg mb-2 opacity-80 group-hover:text-sukoon-clay transition-colors">{event.title}</h3>
                                    <p className="text-[10px] uppercase tracking-widest opacity-40">{event.date} &bull; {event.venue}</p>
                                </div>
                            )) : (
                                <div className="md:col-span-2 py-10 border border-dashed border-sukoon-charcoal border-opacity-10 text-center">
                                    <p className="font-serif italic text-sukoon-charcoal opacity-30">No upcoming gatherings manifested yet.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-white p-12 shadow-sm border border-sukoon-charcoal border-opacity-5">
                        <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-sukoon-charcoal mb-12 border-b border-sukoon-charcoal border-opacity-10 pb-4">
                            Recent Soul Manifestations
                        </h2>
                        <div className="space-y-8">
                            {recentCollabs.length > 0 ? recentCollabs.map(collab => (
                                <div key={collab.id} className="flex items-center gap-8 py-4 border-b border-sukoon-charcoal border-opacity-5 group hover:bg-sukoon-beige hover:bg-opacity-20 transition-all px-4 cursor-default">
                                    <div className="w-12 h-12 bg-sukoon-charcoal text-white flex items-center justify-center italic font-serif text-lg group-hover:scale-110 transition-transform">
                                        {collab.name?.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium font-serif">{collab.name}</p>
                                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-40">{collab.title}</p>
                                    </div>
                                    <Link to="/admin/manage-collaborations" className="text-[10px] font-bold text-sukoon-clay opacity-0 group-hover:opacity-100 transition-all">VIEW PROPOSAL</Link>
                                </div>
                            )) : (
                                <p className="text-center py-10 font-serif italic opacity-30">The registry is presently quiet.</p>
                            )}
                        </div>
                    </div>
                </section>

                {/* Vertical Sidebar Resources */}
                <aside className="lg:col-span-4 space-y-8">
                    <div className="bg-sukoon-charcoal text-white p-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><ShieldAlert size={80} /></div>
                        <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-sukoon-clay mb-10 border-b border-white border-opacity-10 pb-4">Curation Ops</h2>
                        <ul className="space-y-8">
                            <li>
                                <Link to="/admin/manage-content" className="group flex flex-col gap-2">
                                    <span className="text-xs font-serif italic text-white text-opacity-90 group-hover:text-sukoon-clay transition-colors">Manifesto Engine</span>
                                    <span className="text-[9px] uppercase tracking-[0.3em] text-white text-opacity-40">Manage Narrative Content</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/manage-subscribers" className="group flex flex-col gap-2">
                                    <span className="text-xs font-serif italic text-white text-opacity-90 group-hover:text-sukoon-clay transition-colors">Soul Registry</span>
                                    <span className="text-[9px] uppercase tracking-[0.3em] text-white text-opacity-40">Growth & Influence</span>
                                </Link>
                            </li>
                            <li>
                                <div className="pt-8 border-t border-white border-opacity-5">
                                    <p className="text-[9px] uppercase tracking-[0.4em] text-white text-opacity-20 mb-6">Status</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                        <span className="text-[10px] tracking-widest font-bold">CORE ONLINE</span>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-sukoon-beige bg-opacity-30 p-12 border border-sukoon-charcoal border-opacity-5 space-y-6">
                        <div className="flex items-center gap-4 mb-4">
                            <Info size={16} className="text-sukoon-clay" />
                            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">System Directive</h4>
                        </div>
                        <p className="text-xs font-light font-serif leading-relaxed italic opacity-70">
                            "True culture is built in the circles we create, not the algorithms we consume."
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default AdminDashboard;
