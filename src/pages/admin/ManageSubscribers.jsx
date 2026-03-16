import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Search, Filter, Loader2, Mail, MapPin, User, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const ManageSubscribers = () => {
    const [subscribers, setSubscribers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchSubscribers();
    }, []);

    const fetchSubscribers = async () => {
        try {
            setLoading(true);
            const subRef = collection(db, 'subscribers');
            const q = query(subRef, orderBy('createdAt', 'desc'));
            const querySnapshot = await getDocs(q);
            const subData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setSubscribers(subData);
        } catch (error) {
            console.error("Error fetching subscribers:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to remove this member from the registry?")) {
            try {
                setDeletingId(id);
                await deleteDoc(doc(db, 'subscribers', id));
                setSubscribers(prev => prev.filter(sub => sub.id !== id));
            } catch (error) {
                console.error("Error deleting subscriber:", error);
            } finally {
                setDeletingId(null);
            }
        }
    };

    const filteredSubscribers = subscribers.filter(sub =>
        sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.city.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-12 pb-32">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <h1 className="heading-lg mb-4 italic text-sukoon-charcoal">Member Registry</h1>
                    <p className="text-sm font-light text-sukoon-charcoal text-opacity-40 uppercase tracking-[0.3em]">Circle Community Management</p>
                </div>
            </div>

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
                <div className="bg-sukoon-beige bg-opacity-30 px-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-medium text-sukoon-charcoal opacity-60">
                    <Filter size={14} /> Total: {filteredSubscribers.length}
                </div>
            </div>

            <div className="bg-white shadow-sm border border-sukoon-charcoal border-opacity-5 relative overflow-hidden">
                {loading ? (
                    <div className="p-24 text-center">
                        <Loader2 className="animate-spin mx-auto mb-6 text-sukoon-clay" size={40} />
                        <p className="font-serif italic text-xl opacity-40">Retrieving community data...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-sukoon-charcoal text-white text-[10px] uppercase tracking-[0.3em] font-bold">
                                <tr>
                                    <th className="px-8 py-6">Member Identity</th>
                                    <th className="px-8 py-6">Communication</th>
                                    <th className="px-8 py-6">Geography</th>
                                    <th className="px-8 py-6">Joined Date</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-sukoon-charcoal divide-opacity-5">
                                <AnimatePresence>
                                    {filteredSubscribers.map((sub, idx) => (
                                        <motion.tr
                                            key={sub.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="group hover:bg-sukoon-beige hover:bg-opacity-20 transition-all font-sans"
                                        >
                                            <td className="px-8 py-8">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 bg-sukoon-clay bg-opacity-10 text-sukoon-clay rounded-full flex items-center justify-center font-serif italic text-lg transition-transform group-hover:scale-110">
                                                        {sub.name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-serif text-lg text-sukoon-charcoal leading-tight mb-1 group-hover:text-sukoon-clay transition-colors">{sub.name}</p>
                                                        <p className="text-[10px] uppercase tracking-[0.2em] opacity-30 italic flex items-center gap-1"><User size={10} /> Member ID: {sub.id.substring(0, 8)}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-8">
                                                <a href={`mailto:${sub.email}`} className="flex items-center gap-3 text-xs opacity-60 hover:opacity-100 hover:text-sukoon-clay transition-all">
                                                    <Mail size={14} />
                                                    {sub.email}
                                                </a>
                                            </td>
                                            <td className="px-8 py-8 text-xs opacity-60">
                                                <div className="flex items-center gap-3 tracking-wider font-medium">
                                                    <MapPin size={14} className="text-sukoon-clay" />
                                                    {sub.city}
                                                </div>
                                            </td>
                                            <td className="px-8 py-8 text-[10px] opacity-40 uppercase tracking-widest font-medium">
                                                <div className="flex items-center gap-3">
                                                    <Calendar size={14} />
                                                    {sub.createdAt?.seconds ? format(sub.createdAt.toDate(), 'MMM dd, yyyy') : 'Recently'}
                                                </div>
                                            </td>
                                            <td className="px-8 py-8 text-right">
                                                <button
                                                    onClick={() => handleDelete(sub.id)}
                                                    disabled={deletingId === sub.id}
                                                    className="p-3 text-sukoon-charcoal opacity-20 hover:opacity-100 hover:text-red-600 transition-all"
                                                    title="Remove from Registry"
                                                >
                                                    {deletingId === sub.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageSubscribers;
