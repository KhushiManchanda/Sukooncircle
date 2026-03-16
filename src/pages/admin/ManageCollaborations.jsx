import { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Search, Filter, Loader2, Mail, MessageCircle, Briefcase, Calendar, Info, Eye } from 'lucide-react';
import { format } from 'date-fns';

const ManageCollaborations = () => {
    const [collaborations, setCollaborations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [selectedProposal, setSelectedProposal] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchCollaborations();
    }, []);

    const fetchCollaborations = async () => {
        try {
            setLoading(true);
            const collabRef = collection(db, 'collaborations');
            const q = query(collabRef, orderBy('createdAt', 'desc'));
            const querySnapshot = await getDocs(q);
            const collabData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setCollaborations(collabData);
        } catch (error) {
            console.error("Error fetching collaborations:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you certain you wish to archivce this proposal permanently?")) {
            try {
                setDeletingId(id);
                await deleteDoc(doc(db, 'collaborations', id));
                setCollaborations(prev => prev.filter(col => col.id !== id));
                if (selectedProposal?.id === id) setSelectedProposal(null);
            } catch (error) {
                console.error("Error deleting collaboration:", error);
            } finally {
                setDeletingId(null);
            }
        }
    };

    const filteredCollaborations = collaborations.filter(col =>
        col.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        col.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        col.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-12 pb-32">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <h1 className="heading-lg mb-4 italic text-sukoon-charcoal">Creative Proposals</h1>
                    <p className="text-sm font-light text-sukoon-charcoal text-opacity-40 uppercase tracking-[0.3em]">Potential Circle Partners</p>
                </div>
            </div>

            <div className="bg-white p-8 flex flex-col md:flex-row gap-6 shadow-sm border border-sukoon-charcoal border-opacity-5">
                <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-sukoon-charcoal opacity-20 group-focus-within:opacity-100 transition-opacity" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, email or profession..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-sukoon-beige bg-opacity-30 border-none focus:ring-1 focus:ring-sukoon-clay py-4 pl-12 text-sm font-light font-serif tracking-wider transition-all placeholder:text-sukoon-charcoal placeholder:opacity-20"
                    />
                </div>
                <div className="bg-sukoon-beige bg-opacity-30 px-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] font-medium text-sukoon-charcoal opacity-60">
                    <Filter size={14} /> Received: {filteredCollaborations.length}
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
                {/* Proposals Table */}
                <div className={`bg-white shadow-sm border border-sukoon-charcoal border-opacity-5 relative overflow-hidden ${selectedProposal ? 'xl:col-span-7' : 'xl:col-span-12'}`}>
                    {loading ? (
                        <div className="p-24 text-center">
                            <Loader2 className="animate-spin mx-auto mb-6 text-sukoon-clay" size={40} />
                            <p className="font-serif italic text-xl opacity-40">Evaluating partnership registry...</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-sukoon-charcoal text-white text-[10px] uppercase tracking-[0.3em] font-bold">
                                    <tr>
                                        <th className="px-8 py-6">Creative Soul</th>
                                        <th className="px-8 py-6">Profession / Title</th>
                                        <th className="px-8 py-6 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-sukoon-charcoal divide-opacity-5">
                                    <AnimatePresence>
                                        {filteredCollaborations.map((col, idx) => (
                                            <motion.tr
                                                key={col.id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={{ opacity: 0, x: 10 }}
                                                transition={{ delay: idx * 0.05 }}
                                                className={`group hover:bg-sukoon-beige hover:bg-opacity-20 transition-all font-sans cursor-pointer ${selectedProposal?.id === col.id ? 'bg-sukoon-beige bg-opacity-30' : ''}`}
                                                onClick={() => setSelectedProposal(col)}
                                            >
                                                <td className="px-8 py-8">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-sukoon-clay bg-opacity-10 text-sukoon-clay rounded-none flex items-center justify-center font-serif italic text-lg transition-transform group-hover:scale-110">
                                                            {col.name?.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-serif text-lg text-sukoon-charcoal leading-tight mb-1 group-hover:text-sukoon-clay transition-colors">{col.name}</p>
                                                            <p className="text-[10px] uppercase tracking-[0.2em] opacity-30 italic truncate max-w-[150px]">{col.email}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-8">
                                                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.1em] font-medium opacity-60">
                                                        <Briefcase size={14} className="text-sukoon-clay" />
                                                        {col.title}
                                                    </div>
                                                </td>
                                                <td className="px-8 py-8 text-right">
                                                    <div className="flex justify-end gap-3" onClick={(e) => e.stopPropagation()}>
                                                        <button
                                                            onClick={() => setSelectedProposal(col)}
                                                            className="p-3 text-sukoon-charcoal opacity-20 hover:opacity-100 transition-all"
                                                            title="Read Proposal"
                                                        >
                                                            <Eye size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(col.id)}
                                                            disabled={deletingId === col.id}
                                                            className="p-3 text-sukoon-charcoal opacity-20 hover:opacity-100 hover:text-red-600 transition-all"
                                                            title="Delete Permanently"
                                                        >
                                                            {deletingId === col.id ? <Loader2 size={18} className="animate-spin" /> : <Trash2 size={18} />}
                                                        </button>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Detailed Proposal View */}
                <AnimatePresence>
                    {selectedProposal && (
                        <motion.aside
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="xl:col-span-5 bg-sukoon-charcoal text-white p-12 relative sticky top-10"
                        >
                            <button
                                onClick={() => setSelectedProposal(null)}
                                className="absolute top-8 right-8 text-white opacity-40 hover:opacity-100 transition-opacity"
                            >
                                Close View
                            </button>

                            <div className="space-y-12">
                                <div className="border-l-4 border-sukoon-clay pl-8">
                                    <span className="text-[10px] uppercase tracking-[0.4em] text-sukoon-clay font-bold mb-4 block">Proposal Detail</span>
                                    <h3 className="heading-md italic">{selectedProposal.name}</h3>
                                    <p className="text-white text-opacity-40 font-serif italic text-lg leading-relaxed">{selectedProposal.title}</p>
                                </div>

                                <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-medium opacity-60">
                                    <div className="flex items-center gap-4">
                                        <Calendar size={14} className="text-sukoon-clay" />
                                        {selectedProposal.createdAt?.seconds ? format(selectedProposal.createdAt.toDate(), 'MMM dd, yyyy') : 'Received Recently'}
                                    </div>
                                </div>

                                <div className="prose prose-invert border-t border-white border-opacity-10 pt-10">
                                    <div className="flex items-center gap-3 text-sukoon-clay mb-6">
                                        <MessageCircle size={18} />
                                        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">The Vision</span>
                                    </div>
                                    <p className="text-lg font-light font-serif leading-relaxed text-white text-opacity-80 italic italic-quoted">
                                        "{selectedProposal.message}"
                                    </p>
                                </div>

                                <div className="pt-10">
                                    <a
                                        href={`mailto:${selectedProposal.email}?subject=Regarding Your Proposal to Sukoon Circle`}
                                        className="btn-primary w-full !bg-white !text-sukoon-charcoal hover:!bg-sukoon-clay hover:!text-white flex items-center justify-center gap-4 font-bold"
                                    >
                                        Initiate Connection <Mail size={16} />
                                    </a>
                                </div>
                            </div>
                        </motion.aside>
                    )}
                </AnimatePresence>
            </div>

            {!loading && filteredCollaborations.length === 0 && (
                <div className="bg-white p-24 text-center shadow-sm border border-sukoon-charcoal border-opacity-5">
                    <p className="font-serif italic text-2xl opacity-20">The creative registry is currently quiet.</p>
                </div>
            )}
        </div>
    );
};

export default ManageCollaborations;
