import { useEffect, useState } from 'react';
import { collection, addDoc, serverTimestamp, doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, Loader2, Info, Share2, Globe, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';

const Collaborate = () => {
    const [pageContent, setPageContent] = useState({
        heroTitle: "Let's build together.",
        heroSubtitle: "We're always looking for artists, thinkers, and spaces that share our vision of reimagined cultural life.",
        artistText: "Musicians, poets, painters, and performers who seek a focused, appreciative audience.",
        thinkerText: "Philosophers, scientists, and educators who value connection over noise.",
        spaceText: "Architecturally significant or natural spaces that can hold a circle's energy."
    });

    useEffect(() => {
        const fetchContent = async () => {
            const contentRef = doc(db, 'site_content', 'collaborate');
            const contentSnap = await getDoc(contentRef);
            if (contentSnap.exists()) {
                setPageContent(prev => ({ ...prev, ...contentSnap.data() }));
            }
        };
        fetchContent();
    }, []);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        title: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const collabsRef = collection(db, 'collaborations');
            await addDoc(collabsRef, {
                ...formData,
                createdAt: serverTimestamp()
            });
            setStatus('success');
            setFormData({ name: '', email: '', title: '', message: '' });
        } catch (error) {
            console.error("Error submitting collaboration:", error);
            setStatus('error');
            setErrorMessage("We couldn't process your request right now. Please try again later.");
        }
    };

    return (
        <div 
            className="pb-32 bg-sukoon-cream relative overflow-hidden"
        >
            <SEO
                title="Collaborate with Us"
                description="Are you an artist, thinker, or space owner? Collaborate with Sukoon Circle to build meaningful cultural experiences in Faridabad."
                keywords="Collaborate Sukoon Circle, partnership Faridabad, artist collaboration, cultural space Faridabad, co-create wellness"
            />
            {/* Header section with image */}
            <section className="pt-32 pb-12">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-[10px] uppercase tracking-[0.8em] text-sukoon-terracotta font-black mb-8 block">Synergy</span>
                            <h1 className="text-6xl md:text-8xl font-serif text-sukoon-brown mb-12 italic">{pageContent.heroTitle}</h1>
                            <p className="text-xl md:text-2xl text-sukoon-brown font-light leading-relaxed opacity-60 mb-12 max-w-2xl mx-auto">
                                {pageContent.heroSubtitle}
                            </p>
                        </motion.div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Left Info Column */}
                        <div className="lg:col-span-5">
                            <div className="space-y-12">
                                <div className="p-12 bg-white/60 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.06)] transition-all duration-700 group rounded-[40px] md:rounded-[60px] border border-white/50">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-black text-sukoon-terracotta mb-6 block">For Artists</span>
                                    <p className="text-xl font-serif italic mb-6 leading-relaxed text-sukoon-brown">{pageContent.artistText}</p>
                                </div>

                                <div className="p-12 bg-white/60 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.06)] transition-all duration-700 group rounded-[40px] md:rounded-[60px] border border-white/50">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-black text-sukoon-terracotta mb-6 block">For Thinkers</span>
                                    <p className="text-xl font-serif italic mb-6 leading-relaxed text-sukoon-brown">{pageContent.thinkerText}</p>
                                </div>

                                <div className="p-12 bg-white/60 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.06)] transition-all duration-700 group rounded-[40px] md:rounded-[60px] border border-white/50">
                                    <span className="text-[10px] uppercase tracking-[0.4em] font-black text-sukoon-terracotta mb-6 block">For Spaces</span>
                                    <p className="text-xl font-serif italic mb-6 leading-relaxed text-sukoon-brown">{pageContent.spaceText}</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Form Column */}
                        <div className="lg:col-span-7 relative">
                            {/* Decorative "Stamp" */}
                            <div className="absolute -top-8 -right-8 w-28 h-28 bg-sukoon-olive rounded-full flex items-center justify-center border border-white/20 shadow-2xl z-20 hidden md:flex rotate-12">
                                <span className="text-[11px] font-serif italic text-white opacity-90 text-center leading-tight">Co-Create<br/>2026</span>
                            </div>
                            
                            <div className="bg-[#FAF9F6] p-12 md:p-20 shadow-[0_40px_100px_rgba(0,0,0,0.15)] rounded-tl-[120px] rounded-br-[120px] rounded-tr-[20px] rounded-bl-[20px] relative text-sukoon-brown border border-white/50 overflow-hidden">
                                {/* Subtle internal grain for the "paper" feel */}
                                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
                                
                                <AnimatePresence mode="wait">
                                    {status === 'success' ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-center py-10"
                                        >
                                            <div className="w-20 h-20 rounded-full bg-sukoon-olive text-white flex items-center justify-center mx-auto mb-8">
                                                <Check size={32} />
                                            </div>
                                            <h2 className="text-3xl font-serif italic mb-6 text-sukoon-brown text-opacity-80">A seed is planted.</h2>
                                            <p className="text-lg text-sukoon-brown opacity-60 font-light mb-10 leading-relaxed">
                                                Your proposal has been received. Our team will review and get in touch if our visions align.
                                            </p>
                                            <Link to="/" className="bg-sukoon-olive text-white px-10 py-5 rounded-full inline-block font-black text-[11px] uppercase tracking-[0.4em]">Return home</Link>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="form"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-16 border-b border-sukoon-brown/10 pb-6 flex items-center gap-4">
                                                <div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta"></div>
                                                Collaboration Proposal
                                            </h3>

                                            <form onSubmit={handleSubmit} className="space-y-12">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                                    <div className="group border-b border-sukoon-brown/20 focus-within:border-sukoon-olive transition-all duration-500 py-3">
                                                        <label className="text-[10px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-2 block transition-all group-focus-within:text-sukoon-olive">Full name</label>
                                                        <input
                                                            type="text"
                                                            required
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={handleChange}
                                                            placeholder="Your name"
                                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-brown placeholder:text-sukoon-brown/20 translate-z"
                                                        />
                                                    </div>

                                                    <div className="group border-b border-sukoon-brown/20 focus-within:border-sukoon-olive transition-all duration-500 py-3">
                                                        <label className="text-[10px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-2 block transition-all group-focus-within:text-sukoon-olive">Primary email</label>
                                                        <input
                                                            type="email"
                                                            required
                                                            name="email"
                                                            value={formData.email}
                                                            onChange={handleChange}
                                                            placeholder="email@example.com"
                                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-brown placeholder:text-sukoon-brown/20 translate-z"
                                                        />
                                                    </div>
                                                </div>

                                                <div className="group border-b border-sukoon-brown/20 focus-within:border-sukoon-olive transition-all duration-500 py-3">
                                                    <label className="text-[10px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-2 block transition-all group-focus-within:text-sukoon-olive">Your profession / Space title</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        name="title"
                                                        value={formData.title}
                                                        onChange={handleChange}
                                                        placeholder="Tell us what you do"
                                                        className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-brown placeholder:text-sukoon-brown/20 translate-z"
                                                    />
                                                </div>

                                                <div className="group border-b border-sukoon-brown/20 focus-within:border-sukoon-olive transition-all duration-500 py-3">
                                                    <label className="text-[10px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-2 block transition-all group-focus-within:text-sukoon-olive">Your vision for collaboration</label>
                                                    <textarea
                                                        rows="4"
                                                        required
                                                        name="message"
                                                        value={formData.message}
                                                        onChange={handleChange}
                                                        placeholder="What kind of circle do you envision building?"
                                                        className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-brown placeholder:text-sukoon-brown/20 translate-z resize-none"
                                                    ></textarea>
                                                </div>

                                                    {status === 'error' && (
                                                        <motion.div
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            className="p-4 bg-red-50 border border-red-100 flex items-center gap-3 text-red-600 text-xs font-medium"
                                                        >
                                                            <Info size={16} /> {errorMessage}
                                                        </motion.div>
                                                    )}

                                                    <div className="pt-10">
                                                    <button
                                                        type="submit"
                                                        disabled={status === 'loading'}
                                                        className="bg-sukoon-olive text-white w-full py-6 text-center flex items-center justify-center gap-4 group transition-all rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-sukoon-terracotta hover:scale-[1.02] active:scale-95 shadow-xl shadow-sukoon-olive/20"
                                                    >
                                                        {status === 'loading' ? (
                                                            <><Loader2 className="animate-spin" size={20} /> Sending Proposal...</>
                                                        ) : (
                                                            <>Submit Proposal <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-500" /></>
                                                        )}
                                                    </button>
                                                </div>

                                                <p className="text-[9px] text-center uppercase tracking-[0.3em] text-sukoon-brown/30 mt-8">
                                                    By submitting, you agree to our privacy policy and the values of the circle.
                                                </p>
                                            </form>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Decorative text in background */}
            <div className="mt-20 border-t border-white/10 pt-10">
                <div className="container-custom flex justify-center">
                    <div className="text-8xl md:text-[15vw] font-serif font-black text-white text-opacity-[0.05] select-none italic">Co-Create</div>
                </div>
            </div>
        </div>
    );
};

export default Collaborate;
