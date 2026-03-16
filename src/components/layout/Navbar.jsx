import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Events', path: '/events' },
        { name: 'About', path: '/about' },
        { name: 'Why It Matters', path: '/why-it-matters' },
        { name: 'Collaborate', path: '/collaborate' },
    ];

    const isActive = (path) => location.pathname === path;
    const isDarkPage = ['/', '/events', '/join'].includes(location.pathname);
    const scrolledClass = scrolled ? 'glass py-4 shadow-[0_10px_40px_rgba(0,0,0,0.04)]' : 'bg-transparent py-6';
    const textColorClass = scrolled || !isDarkPage ? 'text-sukoon-brown' : 'text-white';

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 w-full ${scrolledClass}`}
        >
            <div className="container-custom flex justify-between items-center w-full">
                {/* Logo - Left */}
                <div className="flex-1 flex justify-start">
                    <Link
                        to="/"
                        className={`text-xl md:text-2xl font-serif font-black tracking-[-0.02em] group transition-all whitespace-nowrap ${textColorClass}`}
                    >
                        Sukoon <span className={`${scrolled || !isDarkPage ? 'text-sukoon-terracotta' : 'text-sukoon-beige'} italic font-normal`}>Circle</span>
                    </Link>
                </div>

                {/* Desktop Menu - Centered & Non-wrapping */}
                <div className="hidden md:flex flex-grow justify-center px-4">
                    <ul className="flex gap-8 lg:gap-12">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    className={`text-[10px] uppercase tracking-[0.3em] font-black transition-all hover:text-sukoon-terracotta relative py-1 whitespace-nowrap ${textColorClass} ${isActive(link.path) ? (scrolled || !isDarkPage ? 'text-sukoon-terracotta' : 'text-sukoon-beige') : ''}`}
                                >
                                    {link.name}
                                    {isActive(link.path) && (
                                        <motion.div
                                            layoutId="nav-underline"
                                            className={`absolute -bottom-1 left-0 w-full h-[2px] ${scrolled || !isDarkPage ? 'bg-sukoon-terracotta' : 'bg-sukoon-beige'}`}
                                        />
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* CTA - Right */}
                <div className="hidden md:flex flex-1 justify-end">
                    <Link to="/join" className={`${scrolled || !isDarkPage ? 'bg-sukoon-olive text-white' : 'bg-white text-sukoon-brown'
                        } rounded-full py-3.5 px-8 text-[9px] uppercase tracking-[0.4em] font-black hover:bg-sukoon-terracotta hover:text-white hover:scale-105 transition-all duration-500 shadow-xl shadow-black/10 whitespace-nowrap`}>
                        Join the circle
                    </Link>
                </div>

                {/* Mobile Menu Icon */}
                <button
                    className={`md:hidden p-4 focus:outline-none ${textColorClass}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 w-full bg-sukoon-beige border-t border-sukoon-brown/5 py-12 shadow-2xl md:hidden"
                    >
                        <ul className="flex flex-col items-center gap-10">
                            {navLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`text-[11px] uppercase tracking-[0.4em] font-black ${isActive(link.path) ? 'text-sukoon-terracotta' : 'text-sukoon-brown'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            <li className="mt-6 px-10 w-full max-w-xs flex justify-center">
                                <Link
                                    to="/join"
                                    onClick={() => setIsOpen(false)}
                                    className="bg-sukoon-olive text-white w-full py-5 text-center rounded-full font-black text-[10px] uppercase tracking-[0.4em]"
                                >
                                    Enter the Circle
                                </Link>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
