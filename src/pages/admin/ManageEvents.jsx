import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Trash2, Calendar, MapPin, Eye, Search, Filter, ArrowRight, Loader2, Music, Heart, MessageCircle, Users } from 'lucide-react';
import { format, parseISO } from 'date-fns';

const ManageEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const eventsRef = collection(db, 'events');
            const q = query(eventsRef, orderBy('createdAt', 'desc'));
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

    const handleDelete = async (id) => {
        if (window.confirm("Are you certain you wish to remove this gathering from the circle?")) {
            try {
                setDeletingId(id);
                await deleteDoc(doc(db, 'events', id));
                setEvents(prev => prev.filter(event => event.id !== id));
            } catch (error) {
                console.error("Error deleting event:", error);
                alert("Failed to delete the event.");
            } finally {
                setDeletingId(null);
            }
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'upcoming' ? 'past' : 'upcoming';
        try {
            await updateDoc(doc(db, 'events', id), { status: newStatus });
            setEvents(prev => prev.map(event => event.id === id ? { ...event, status: newStatus } : event));
        } catch (error) {
            console.error("Error updating status:", error);
        }
    };

    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const categoryIcons = {
        'Music': Music,
        'Movement': Heart,
        'Conversations': MessageCircle,
        'Gatherings': Users,
    };

    return (
        <div className="space-y-12 pb-32">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <h1 className="heading-lg mb-4 italic text-sukoon-charcoal">Gathering Management</h1>
                    <p className="text-sm font-light text-sukoon-charcoal text-opacity-40 uppercase tracking-[0.3em]">Circle Content Orchestration</p>
                </div>
                <Link to="/admin/create-event" className="btn-primary !py-4 flex items-center justify-center gap-4 group">
                    Add New Experience <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white p-8 flex flex-col md:flex-row gap-6 shadow-sm border border-sukoon-charcoal border-opacity-5">
                <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-sukoon-charcoal opacity-20 group-focus-within:opacity-100 transition-opacity" size={18} />
                    <input
                        type="text"
                        placeholder="Search registry..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-sukoon-beige bg-opacity-30 border-none focus:ring-1 focus:ring-sukoon-clay py-4 pl-12 text-sm font-light font-serif tracking-wider transition-all placeholder:text-sukoon-charcoal placeholder:opacity-20"
                    />
                </div>
                <div className="flex gap-4">
                    <div className="bg-sukoon-beige bg-opacity-30 px-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-medium text-sukoon-charcoal opacity-60">
                        <Filter size={14} /> Total: {filteredEvents.length}
                    </div>
                </div>
            </div>

            {/* Events Table/List */}
            <div className="bg-white shadow-sm border border-sukoon-charcoal border-opacity-5 relative overflow-hidden">
                {loading ? (
                    <div className="p-24 text-center">
                        <Loader2 className="animate-spin mx-auto mb-6 text-sukoon-clay" size={40} />
                        <p className="font-serif italic text-xl opacity-40">Retrieving registry...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-sukoon-charcoal text-white text-[10px] uppercase tracking-[0.3em] font-bold">
                                <tr>
                                    <th className="px-8 py-6">Experience</th>
                                    <th className="px-8 py-6">Category</th>
                                    <th className="px-8 py-6">Temporal/Spatial</th>
                                    <th className="px-8 py-6 text-center">Status</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-sukoon-charcoal divide-opacity-5">
                                <AnimatePresence>
                                    {filteredEvents.map((event, idx) => {
                                        const Icon = categoryIcons[event.category] || Users;
                                        return (
                                            <motion.tr
                                                key={event.id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 10 }}
                                                transition={{ delay: idx * 0.05 }}
                                                className="group hover:bg-sukoon-beige hover:bg-opacity-20 transition-all font-sans"
                                            >
                                                <td className="px-8 py-8">
                                                    <div className="flex items-center gap-6">
                                                        <div className="w-16 h-20 bg-sukoon-charcoal overflow-hidden flex-shrink-0 relative group-hover:shadow-lg transition-all duration-700">
                                                            <img
                                                                src={event.image || '/images/hero.png'}
                                                                alt={event.title}
                                                                onError={(e) => {
                                                                    e.target.onerror = null;
                                                                    e.target.src = '/images/hero.png';
                                                                }}
                                                                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
                                                            />
                                                            <div className="absolute inset-0 bg-sukoon-clay opacity-0 group-hover:opacity-10 transition-opacity"></div>
                                                        </div>
                                                        <div>
                                                            <h4 className="font-serif text-lg text-sukoon-charcoal leading-tight mb-2 group-hover:text-sukoon-clay transition-colors">{event.title}</h4>
                                                            <p className="text-[10px] uppercase tracking-[0.2em] opacity-30 italic line-clamp-1 max-w-[200px]">{event.description}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-8">
                                                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.1em] font-medium opacity-60">
                                                        <Icon size={14} className="text-sukoon-clay" />
                                                        {event.category}
                                                    </div>
                                                </td>
                                                <td className="px-8 py-8">
                                                    <div className="space-y-2">
                                                        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.1em] font-medium opacity-60">
                                                            <Calendar size={12} className="text-sukoon-clay" />
                                                            {format(parseISO(event.date), 'MMM dd, yyyy')}
                                                        </div>
                                                        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.1em] font-medium opacity-60">
                                                            <MapPin size={12} className="text-sukoon-clay" />
                                                            {event.location}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-8 text-center">
                                                    <button
                                                        onClick={() => toggleStatus(event.id, event.status)}
                                                        className={`px-4 py-2 rounded-none text-[9px] uppercase tracking-[0.2em] font-bold border transition-all ${event.status === 'upcoming'
                                                            ? 'bg-green-50 text-green-700 border-green-100 hover:bg-green-100'
                                                            : 'bg-sukoon-charcoal bg-opacity-5 text-sukoon-charcoal text-opacity-40 border-sukoon-charcoal border-opacity-10 hover:bg-sukoon-beige'
                                                            }`}
                                                    >
                                                        {event.status}
                                                    </button>
                                                </td>
                                                <td className="px-8 py-8 text-right">
                                                    <div className="flex justify-end gap-3">
                                                        <Link
                                                            to={`/events/${event.id}`}
                                                            target="_blank"
                                                            className="p-3 text-sukoon-charcoal opacity-20 hover:opacity-100 hover:text-blue-600 transition-all"
                                                            title="View Live"
                                                        >
                                                            <Eye size={18} />
                                                        </Link>
                                                        <Link
                                                            to={`/admin/edit-event/${event.id}`}
                                                            className="p-3 text-sukoon-charcoal opacity-20 hover:opacity-100 hover:text-sukoon-clay transition-all"
                                                            title="Edit"
                                                        >
                                                            <Edit2 size={18} />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDelete(event.id)}
                                                            disabled={deletingId === event.id}
                                                            className="p-3 text-sukoon-charcoal opacity-20 hover:opacity-100 hover:text-red-600 transition-all"
                                                            title="Delete"
                                                        >
                                                            {deletingId === event.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        );
                                    })}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                )}
                {!loading && filteredEvents.length === 0 && (
                    <div className="p-24 text-center border-t border-sukoon-charcoal border-opacity-5">
                        <p className="font-serif italic text-xl opacity-30">No gatherings match your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageEvents;
