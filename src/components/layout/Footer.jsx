import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-sukoon-brown text-white pt-32 pb-16 overflow-hidden relative">
            <div className="container-custom relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
                    {/* Logo Section */}
                    <div className="md:col-span-4 flex flex-col gap-8">
                        <Link to="/" className="text-3xl md:text-4xl font-serif font-black tracking-[-0.02em] whitespace-nowrap">
                            Sukoon <span className="text-sukoon-terracotta italic font-normal">Circle</span>
                        </Link>
                        <p className="max-w-xs text-white text-opacity-60 text-sm leading-relaxed font-light">
                            Reimagining how we gather, connect, and celebrate — without escape, excess, or performance.
                        </p>
                        <div className="flex flex-col gap-6 mt-8">
                            <a href="https://www.instagram.com/sukooncircle.in" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 hover:text-sukoon-beige transition-all group">
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-sukoon-terracotta transition-all"><Instagram size={18} /></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em]">@sukooncircle.in</span>
                            </a>
                            <a href="mailto:sukooncircle.in@gmail.com" className="flex items-center gap-4 hover:text-sukoon-beige transition-all group">
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-sukoon-terracotta transition-all"><Mail size={18} /></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em]">sukooncircle.in@gmail.com</span>
                            </a>
                            <a href="tel:+918368951866" className="flex items-center gap-4 hover:text-sukoon-beige transition-all group">
                                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-sukoon-terracotta transition-all"><Phone size={18} /></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em]">+91 83689 51866</span>
                            </a>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <div className="md:col-start-7 md:col-span-3 flex flex-col gap-8">
                        <h4 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-2">The Circle</h4>
                        <ul className="flex flex-col gap-5 text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                            <li><Link to="/events" className="hover:text-sukoon-beige transition-colors">Experiences</Link></li>
                            <li><Link to="/about" className="hover:text-sukoon-beige transition-colors">About Story</Link></li>
                            <li><Link to="/why-it-matters" className="hover:text-sukoon-beige transition-colors">Manifesto</Link></li>
                            <li><Link to="/collaborate" className="hover:text-sukoon-beige transition-colors">Partnership</Link></li>
                        </ul>
                    </div>

                    {/* Legal/Other */}
                    <div className="md:col-span-3 flex flex-col gap-8">
                        <h4 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-2">Legals</h4>
                        <ul className="flex flex-col gap-5 text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                            <li><Link to="/privacy" className="hover:text-sukoon-beige transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-sukoon-beige transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="mt-32 pt-8 border-t border-white border-opacity-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-[10px] uppercase tracking-[0.3em] font-light text-white text-opacity-40">
                        &copy; 2026 Sukoon Circle. All rights reserved.
                    </p>
                    <button
                        onClick={scrollToTop}
                        className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-medium text-white text-opacity-60 hover:text-white transition-all"
                    >
                        Back to Top
                        <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-sukoon-terracotta transition-all">
                            <ArrowUp size={14} className="group-hover:text-sukoon-terracotta transition-all" />
                        </span>
                    </button>
                </div>
            </div>

            {/* Decorative text in background */}
            <div className="absolute -bottom-20 -right-20 text-[15vw] font-serif font-black text-white text-opacity-[0.02] pointer-events-none select-none italic">
                Sukoon
            </div>
        </footer>
    );
};

export default Footer;
