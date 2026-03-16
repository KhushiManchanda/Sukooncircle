import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, ArrowLeft, Loader2, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';

const Join = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        city: ''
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
            const subscribersRef = collection(db, 'subscribers');
            await addDoc(subscribersRef, {
                ...formData,
                createdAt: serverTimestamp()
            });
            setStatus('success');
            setFormData({ name: '', email: '', city: '' });
        } catch (error) {
            console.error("Error joining circle:", error);
            setStatus('error');
            setErrorMessage("We couldn't process your request right now. Please try again later.");
        }
    };

    return (
        <div className="min-h-screen bg-sukoon-olive text-sukoon-beige flex flex-col justify-center items-center pt-32 pb-16 px-6 relative overflow-hidden">
            <SEO
                title="Join the Circle"
                description="Apply to become a part of Sukoon Circle. Join a community of intentional seekers, artists, and wellness practitioners in Faridabad."
                keywords="Join Sukoon Circle, community membership Faridabad, intentional living India, wellness membership"
            />
            {/* Background Decorative textures */}
            <div className="absolute top-0 right-0 w-[60vw] h-[60vw] bg-white opacity-[0.2] rounded-full filter blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-sukoon-beige opacity-[0.3] rounded-full filter blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

            <div className="container-custom max-w-4xl w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">

                    {/* Information Column */}
                    <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
                        <Link to="/" className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-sukoon-beige/60 hover:text-sukoon-beige transition-all mb-12 font-bold">
                            <ArrowLeft size={16} /> Back to Sukoon
                        </Link>
                        <h1 className="text-6xl md:text-7xl font-serif mb-10 italic text-white drop-shadow-sm">The Circle awaits.</h1>
                        <p className="text-xl text-sukoon-beige font-light leading-relaxed mb-16 opacity-80">
                            Joining the circle is an invitation-only experience for intentional living. Tell us who you are and where you are, and we'll reach out when we're gathering near you.
                        </p>
                        <div className="space-y-10">
                            <div className="flex items-center gap-8 group">
                                <div className="w-12 h-12 rounded-full border border-sukoon-terracotta flex items-center justify-center font-serif text-xs font-black text-sukoon-terracotta group-hover:bg-sukoon-terracotta group-hover:text-white transition-all duration-500">01</div>
                                <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/60 group-hover:text-white transition-colors">Invitation Priority</p>
                            </div>
                            <div className="flex items-center gap-8 group">
                                <div className="w-12 h-12 rounded-full border border-sukoon-terracotta flex items-center justify-center font-serif text-xs font-black text-sukoon-terracotta group-hover:bg-sukoon-terracotta group-hover:text-white transition-all duration-500">02</div>
                                <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/60 group-hover:text-white transition-colors">Curated Member Events</p>
                            </div>
                            <div className="flex items-center gap-8 group">
                                <div className="w-12 h-12 rounded-full border border-sukoon-terracotta flex items-center justify-center font-serif text-xs font-black text-sukoon-terracotta group-hover:bg-sukoon-terracotta group-hover:text-white transition-all duration-500">03</div>
                                <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/60 group-hover:text-white transition-colors">Behind the Circle updates</p>
                            </div>
                        </div>
                    </div>

                    {/* Form Column */}
                    <div className="lg:col-span-7">
                        <div className="bg-[#FAF9F6] p-12 md:p-20 shadow-[0_40px_100px_rgba(0,0,0,0.2)] relative text-sukoon-brown border border-white/50 rounded-tl-[120px] rounded-br-[120px] rounded-tr-[20px] rounded-bl-[20px] overflow-hidden">
                            {/* Subtle internal grain */}
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
                            <AnimatePresence mode="wait">
                                {status === 'success' ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-center py-10"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-sukoon-saffron text-white flex items-center justify-center mx-auto mb-8">
                                            <Check size={32} />
                                        </div>
                                        <h2 className="heading-md mb-6 italic text-sukoon-charcoal">The circle is wider now.</h2>
                                        <p className="text-lg text-sukoon-charcoal opacity-60 font-light mb-10 leading-relaxed">
                                            Thank you for your interest. We've added you to our community list and will reach out soon.
                                        </p>
                                        <Link to="/" className="btn-primary w-full text-center">Return home</Link>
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
                                            Membership Application
                                        </h3>

                                        <form onSubmit={handleSubmit} className="space-y-12">
                                            {/* Name Input */}
                                            <div className="group border-b border-sukoon-brown/20 focus-within:border-sukoon-olive transition-all duration-500 py-3">
                                                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-3 block transition-all group-focus-within:text-sukoon-olive">What should we call you?</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    placeholder="Enter your name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-2xl font-serif text-sukoon-brown placeholder:text-sukoon-brown/20"
                                                />
                                            </div>

                                            {/* Email Input */}
                                            <div className="group border-b border-sukoon-brown/20 focus-within:border-sukoon-olive transition-all duration-500 py-3">
                                                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-3 block transition-all group-focus-within:text-sukoon-olive">Your primary email</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    placeholder="you@example.com"
                                                    required
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-2xl font-serif text-sukoon-brown placeholder:text-sukoon-brown/20"
                                                />
                                            </div>

                                            {/* City Input */}
                                            <div className="group border-b border-sukoon-brown/20 focus-within:border-sukoon-olive transition-all duration-500 py-3">
                                                <label className="text-[10px] uppercase tracking-[0.3em] font-black text-sukoon-brown/40 mb-3 block transition-all group-focus-within:text-sukoon-olive">Current city</label>
                                                <input
                                                    type="text"
                                                    name="city"
                                                    placeholder="Where do you live?"
                                                    required
                                                    value={formData.city}
                                                    onChange={handleChange}
                                                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-2xl font-serif text-sukoon-brown placeholder:text-sukoon-brown/20"
                                                />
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

                                            <div className="pt-12">
                                                <button
                                                    type="submit"
                                                    disabled={status === 'loading'}
                                                    className="bg-sukoon-olive text-white w-full py-6 text-center flex items-center justify-center gap-6 group transition-all rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-sukoon-terracotta hover:scale-[1.02] active:scale-95 shadow-xl shadow-sukoon-olive/20"
                                                >
                                                    {status === 'loading' ? (
                                                        <><Loader2 className="animate-spin" size={20} /> Processing...</>
                                                    ) : (
                                                        <>Submit Application <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform duration-500" /></>
                                                    )}
                                                </button>
                                            </div>

                                            <p className="text-[9px] text-center uppercase tracking-[0.4em] text-sukoon-brown/40 mt-10 leading-loose">
                                                By submitting, you agree to our privacy policy <br /> and the values of the circle.
                                            </p>
                                        </form>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Join;
