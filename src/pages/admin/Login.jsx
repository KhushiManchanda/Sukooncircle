import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import { Loader2, ArrowLeft, ShieldAlert, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, currentUser, isAdmin } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || "/admin/dashboard";

    useEffect(() => {
        if (currentUser && isAdmin) {
            navigate(from, { replace: true });
        }
    }, [currentUser, isAdmin, navigate, from]);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setError("");
            setLoading(true);
            await login(email, password);
            // Admin check happens in useAuth hook
        } catch (err) {
            setError("Failed to log in. Please check your credentials.");
            console.error(err);
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-sukoon-charcoal flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Decorative text in background */}
            <div className="absolute top-10 left-10 text-[20vw] font-serif font-black text-white text-opacity-[0.02] select-none italic">Admin</div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-md w-full"
            >
                <Link to="/" className="inline-flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-white text-opacity-40 hover:text-white transition-all mb-12">
                    <ArrowLeft size={16} /> Return to Public Site
                </Link>

                <div className="bg-white p-12 md:p-16 shadow-2xl relative">
                    <div className="absolute top-0 right-0 w-2 h-full bg-sukoon-clay"></div>

                    <div className="mb-12">
                        <h1 className="heading-md mb-4 italic text-sukoon-charcoal">Secure Access</h1>
                        <p className="text-sm font-light text-sukoon-charcoal text-opacity-40 uppercase tracking-widest">Sukoon Circle Dashboard</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 bg-red-50 border border-red-100 flex items-center gap-4 text-red-600 text-xs font-medium">
                            <ShieldAlert size={16} /> {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-10">
                        {/* Email Field */}
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                            <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Admin email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="admin@sukooncircle.com"
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-charcoal placeholder:text-sukoon-charcoal placeholder:opacity-20"
                            />
                        </div>

                        {/* Password Field */}
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all duration-500 py-3">
                            <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block transition-all group-focus-within:text-sukoon-clay">Access password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif text-sukoon-charcoal placeholder:text-sukoon-charcoal placeholder:opacity-20"
                            />
                        </div>

                        <div className="pt-8">
                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full py-5 text-center flex items-center justify-center gap-4 group transition-all !bg-sukoon-charcoal hover:!bg-sukoon-clay"
                            >
                                {loading ? (
                                    <><Loader2 className="animate-spin" size={20} /> Authorizing...</>
                                ) : (
                                    <>Enter Dashboard <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" /></>
                                )}
                            </button>
                        </div>

                        <p className="text-[9px] text-center uppercase tracking-[0.4em] text-sukoon-charcoal opacity-30 mt-8">
                            Authorized access only. Logins are monitored.
                        </p>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
