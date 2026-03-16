import { useState, useEffect } from 'react';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../lib/firebase';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, Loader2, Info, Edit, Calendar, MapPin, Clock, Tag, Upload, X } from 'lucide-react';

const EditEvent = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        image: '',
        category: 'Music',
        status: 'upcoming'
    });
    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [useUrl, setUseUrl] = useState(false);

    const categories = ['Music', 'Movement', 'Conversations', 'Gatherings'];

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const docRef = doc(db, 'events', id);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setFormData({ ...docSnap.data() });
                } else {
                    navigate('/admin/manage-events');
                }
            } catch (error) {
                console.error("Error fetching event:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Reset progress and start uploading
        setIsUploading(true);
        setUploadProgress(0);

        const storageRef = ref(storage, `experiences/${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(Math.round(progress));
            },
            (error) => {
                console.error("Upload failed", error);
                setIsUploading(false);
                setErrorMessage("Image upload failed. Please try again.");
            },
            () => {
                getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                    setFormData(prev => ({ ...prev, image: downloadURL }));
                    setIsUploading(false);
                });
            }
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isUploading) return;
        setStatus('loading');

        try {
            const docRef = doc(db, 'events', id);
            await updateDoc(docRef, {
                ...formData,
                updatedAt: serverTimestamp()
            });
            setStatus('success');
            setTimeout(() => {
                navigate('/admin/manage-events');
            }, 1500);
        } catch (error) {
            console.error("Error updating event:", error);
            setStatus('error');
            setErrorMessage("Failed to update the experience. Please verify your connection.");
        }
    };

    if (loading) return (
        <div className="flex h-[60vh] items-center justify-center font-serif italic text-2xl opacity-40">
            Retrieving experience details...
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto space-y-12 pb-32">
            <div className="flex justify-between items-end mb-16">
                <div>
                    <h1 className="heading-lg mb-4 italic text-sukoon-charcoal">Edit Experience</h1>
                    <p className="text-sm font-light text-sukoon-charcoal text-opacity-40 uppercase tracking-[0.3em]">Gathering Refinement</p>
                </div>
                <Link to="/admin/manage-events" className="group flex items-center gap-4 text-xs uppercase tracking-[0.3em] font-medium text-sukoon-charcoal hover:text-sukoon-clay transition-all pb-4">
                    <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
                    Return to List
                </Link>
            </div>

            <div className="bg-white p-12 md:p-20 shadow-sm border border-sukoon-charcoal border-opacity-5 relative text-sukoon-charcoal">
                <div className="absolute top-0 left-0 w-2 h-full bg-sukoon-clay opacity-30"></div>

                <AnimatePresence mode="wait">
                    {status === 'success' ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-24"
                        >
                            <div className="w-24 h-24 rounded-full bg-sukoon-clay text-white flex items-center justify-center mx-auto mb-10">
                                <Check size={40} />
                            </div>
                            <h2 className="heading-md italic text-sukoon-charcoal mb-6 text-opacity-[0.8]">The manifestation is updated.</h2>
                            <p className="text-sm uppercase tracking-[0.2em] opacity-40">Syncing with registry...</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-12">
                            {/* Basic Details */}
                            <div className="space-y-10">
                                <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-sukoon-clay mb-10 border-b border-sukoon-charcoal border-opacity-10 pb-4 flex items-center gap-4">
                                    <Edit size={14} /> Refine Identity
                                </h3>

                                <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Gathering title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        required
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g. Slower Rhythms at Sunset"
                                        className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-charcoal placeholder:text-sukoon-charcoal placeholder:opacity-20 translate-z"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Experience category</label>
                                        <select
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif text-sukoon-charcoal translate-z"
                                        >
                                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                        </select>
                                    </div>

                                    <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Current status</label>
                                        <select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif text-sukoon-charcoal translate-z"
                                        >
                                            <option value="upcoming">Upcoming</option>
                                            <option value="past">Past</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Detailed description</label>
                                    <textarea
                                        name="description"
                                        required
                                        rows="5"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Tell the story of this gathering..."
                                        className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif text-sukoon-charcoal placeholder:text-sukoon-charcoal placeholder:opacity-20 translate-z resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            {/* Logistics Section */}
                            <div className="space-y-10 pt-10">
                                <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-sukoon-clay mb-10 border-b border-sukoon-charcoal border-opacity-10 pb-4 flex items-center gap-4">
                                    <Calendar size={14} /> Update Logistics
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Date of occurrence</label>
                                        <input
                                            type="date"
                                            name="date"
                                            required
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-mono text-sukoon-charcoal translate-z"
                                        />
                                    </div>

                                    <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Time of gathering</label>
                                        <input
                                            type="text"
                                            name="time"
                                            required
                                            value={formData.time}
                                            onChange={handleChange}
                                            placeholder="e.g. 18:30 — 21:00"
                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif text-sukoon-charcoal translate-z"
                                        />
                                    </div>
                                </div>

                                <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                    <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Gathering location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        required
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="e.g. Alserkal Avenue, Dubai"
                                        className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-charcoal placeholder:text-sukoon-charcoal placeholder:opacity-20 translate-z"
                                    />
                                </div>
                            </div>

                            {/* Visual Identity */}
                            <div className="space-y-10 pt-10">
                                <h3 className="text-xs uppercase tracking-[0.4em] font-bold text-sukoon-clay mb-10 border-b border-sukoon-charcoal border-opacity-10 pb-4 flex items-center gap-4">
                                    <Tag size={14} /> Update Visual Narrative
                                </h3>

                                <div className="space-y-6">
                                    <div className="flex justify-between items-center mb-2">
                                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 block">Experience Visual</label>
                                        <button
                                            type="button"
                                            onClick={() => setUseUrl(!useUrl)}
                                            className="text-[9px] uppercase tracking-widest font-bold text-sukoon-clay hover:opacity-70 transition-all border-b border-sukoon-clay border-opacity-20"
                                        >
                                            {useUrl ? "Switch to Upload" : "Use Image URL"}
                                        </button>
                                    </div>

                                    {useUrl ? (
                                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                                            <input
                                                type="text"
                                                name="image"
                                                value={formData.image}
                                                onChange={handleChange}
                                                placeholder="https://images.unsplash.com/..."
                                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif text-sukoon-charcoal placeholder:text-sukoon-charcoal placeholder:opacity-20 translate-z"
                                            />
                                            {formData.image && (
                                                <div className="mt-4 aspect-video w-full overflow-hidden bg-sukoon-beige relative">
                                                    <img 
                                                        src={formData.image} 
                                                        alt="URL Preview" 
                                                        className="w-full h-full object-cover filter brightness-90" 
                                                        onError={(e) => {
                                                            e.target.onerror = null;
                                                            e.target.src = 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=2000&auto=format&fit=crop';
                                                        }}
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                                                        className="absolute top-4 right-4 bg-white p-2 rounded-full text-sukoon-charcoal shadow-lg"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <>
                                            {!formData.image && !isUploading ? (
                                                <div className="relative group">
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={handleImageUpload}
                                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                    />
                                                    <div className="border-2 border-dashed border-sukoon-charcoal border-opacity-10 py-16 flex flex-col items-center justify-center gap-4 group-hover:border-sukoon-clay transition-all bg-sukoon-beige bg-opacity-10">
                                                        <Upload size={32} className="text-sukoon-charcoal opacity-20 group-hover:text-sukoon-clay group-hover:opacity-100 transition-all" />
                                                        <p className="text-xs uppercase tracking-[0.2em] font-medium opacity-40 group-hover:opacity-100 transition-all text-center">
                                                            Click to replace editorial photography<br />
                                                            <span className="text-[10px] lowercase italic opacity-60">(supports jpg, png, webp)</span>
                                                        </p>
                                                    </div>
                                                </div>
                                            ) : isUploading ? (
                                                <div className="border border-sukoon-charcoal border-opacity-5 py-16 flex flex-col items-center justify-center gap-6 bg-white">
                                                    <div className="w-48 h-1 bg-sukoon-beige relative overflow-hidden">
                                                        <motion.div
                                                            className="absolute top-0 left-0 h-full bg-sukoon-clay"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${uploadProgress}%` }}
                                                        />
                                                    </div>
                                                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-clay animate-pulse">
                                                        Uploading... {uploadProgress}%
                                                    </p>
                                                </div>
                                            ) : (
                                                <div className="relative aspect-video w-full overflow-hidden bg-sukoon-beige border border-sukoon-charcoal border-opacity-5 group">
                                                    <img
                                                        src={formData.image}
                                                        alt="Manifested Preview"
                                                        className="w-full h-full object-cover filter brightness-[0.85] group-hover:scale-105 transition-transform duration-[2s]"
                                                    />
                                                    <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <div className="flex gap-4">
                                                            <div className="relative">
                                                                <input
                                                                    type="file"
                                                                    accept="image/*"
                                                                    onChange={handleImageUpload}
                                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                                />
                                                                <button
                                                                    type="button"
                                                                    className="bg-white text-sukoon-charcoal p-4 rounded-full shadow-xl hover:bg-sukoon-clay hover:text-white transition-all transform hover:scale-110 duration-500"
                                                                >
                                                                    <Upload size={24} />
                                                                </button>
                                                            </div>
                                                            <button
                                                                type="button"
                                                                onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                                                                className="bg-white text-sukoon-charcoal p-4 rounded-full shadow-xl hover:bg-red-50 hover:text-red-500 transition-all transform hover:rotate-90 duration-500"
                                                            >
                                                                <X size={24} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="absolute bottom-6 left-6 text-[9px] bg-white bg-opacity-90 px-4 py-2 uppercase tracking-widest font-bold text-sukoon-charcoal">
                                                        Live Experience Imagery
                                                    </div>
                                                </div>
                                            )}
                                        </>
                                    )}

                                    <div className="flex items-center gap-3 opacity-30 mt-4">
                                        <Info size={12} className="text-sukoon-clay" />
                                        <p className="text-[9px] uppercase tracking-[0.2em] italic">Tip: High-contrast, cinematic visuals work best for the cultural narrative.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-20 border-t border-sukoon-charcoal border-opacity-5">
                                {status === 'error' && (
                                    <div className="mb-8 p-4 bg-red-50 border border-red-100 flex items-center gap-4 text-red-600 text-xs font-medium">
                                        <Info size={16} /> {errorMessage}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    disabled={status === 'loading'}
                                    className="btn-primary w-full py-6 text-xl tracking-[0.2em] font-serif transition-all flex items-center justify-center gap-8 group"
                                >
                                    {status === 'loading' ? (
                                        <><Loader2 className="animate-spin" size={24} /> Saving Changes...</>
                                    ) : (
                                        <>Update Experience <ArrowRight size={24} className="group-hover:translate-x-4 transition-transform duration-500 text-sukoon-beige" /></>
                                    )}
                                </button>
                            </div>
                        </form>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default EditEvent;
