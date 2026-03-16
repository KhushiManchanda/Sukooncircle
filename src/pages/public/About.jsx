import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion } from 'framer-motion';
import { ArrowRight, Wind, Music, Users, TreeDeciduous } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';

const About = () => {
    const [pageContent, setPageContent] = useState({
        manifestoHeading: 'intentional rest.',
        manifestoBody: `We live in a world that prioritizes speed, output, and constant performance. Sukoon Circle was born from the realization that common social spaces—lounges, bars, networking meetups—often demand the same energy we expend at work.\n\nWe wanted to build something different. A sanctuary for culture and connection. A place where the art is exceptional, the silence is respected, and the humans are real.\n\nSukoon isn't just about relaxation; it's about a specific kind of internal peace that comes when you belong to a circle of people who value the same depth as you.`
    });

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const contentRef = doc(db, 'site_content', 'about');
                const contentSnap = await getDoc(contentRef);
                if (contentSnap.exists()) {
                    setPageContent(prev => ({ ...prev, ...contentSnap.data() }));
                }
            } catch (error) {
                console.error("Error fetching about content:", error);
            }
        };
        fetchContent();
    }, []);

    const values = [
        { title: 'Presence', icon: Wind, desc: 'We gather with intention, honoring the space and the moment.' },
        { title: 'Craft', icon: Music, desc: 'Every sound, movement, and detail is curated with care.' },
        { title: 'Connection', icon: Users, desc: 'Behind every role is a human seeking peace and belonging.' },
        { title: 'Community', icon: TreeDeciduous, desc: 'We grow slowly, building a circle rooted in trust.' },
    ];

    return (
        <div className="pb-32 bg-sukoon-beige font-sans selection:bg-sukoon-terracotta selection:text-white">
            <SEO
                title="Our Story"
                description="Discover the origin and philosophy of Sukoon Circle. We build sanctuaries for culture, connection, and slow living in a fast-paced world."
                keywords="About Sukoon Circle, community sanctuary Faridabad, intentional living origin, wellness philosophy, Khushi Sukoon Circle"
            />
            {/* Header section with image */}
            <section className="pt-32 pb-20">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center mb-24">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-[10px] uppercase tracking-[0.8em] text-sukoon-terracotta font-black mb-10 block">Origin Story</span>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-sukoon-brown mb-10 leading-tight tracking-tighter">
                                Built for <br />
                                <span className="italic font-normal">the Depth.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-sukoon-brown font-light leading-relaxed opacity-70 max-w-2xl mx-auto">
                                Born from the need for a different kind of gathering—one where we skip the screen and meet in reality.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 1.02 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5 }}
                        className="aspect-[21/9] w-full bg-sukoon-brown overflow-hidden shadow-2xl relative rounded-[40px] md:rounded-[80px]"
                    >
                        <img src="/images/hero.png" alt="Sykune Circle" className="w-full h-full object-cover" />
                        <div className="absolute inset-x-0 bottom-0 py-8 px-12 bg-sukoon-beige/95 backdrop-blur-md border-t border-sukoon-brown/5 flex justify-between items-center">
                            <p className="text-[10px] uppercase tracking-[0.4em] font-black text-sukoon-brown/40">First Circle Gathering &bull; Summer 2026</p>
                            <Link to="/join" className="text-[10px] uppercase tracking-[0.4em] font-black text-sukoon-terracotta hover:opacity-70 transition-opacity">Join our journey <ArrowRight size={14} className="inline ml-2" /></Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Philosophy Main Column */}
            <section className="bg-sukoon-olive pt-40 pb-56 relative overflow-hidden rounded-b-[60px] md:rounded-b-[120px] shadow-2xl">
                {/* Immersive elements */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
                <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-sukoon-beige opacity-10 rounded-full filter blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="container-custom relative z-10">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                            <div className="lg:col-span-12">
                                <div className="flex flex-col md:flex-row justify-between items-start gap-12">
                                    <div className="max-w-2xl">
                                        <span className="text-[10px] uppercase tracking-[0.5em] text-sukoon-beige/60 font-black mb-12 block">The Philosophy</span>
                                        <h2 className="text-4xl md:text-6xl font-serif text-white mb-12 leading-tight tracking-tight">The need for <br /><span className="text-sukoon-beige italic opacity-80">{pageContent.manifestoHeading}</span></h2>
                                        <div className="prose prose-lg text-lg text-white font-light leading-relaxed opacity-80 space-y-8">
                                            {pageContent.manifestoBody.split('\n\n').map((paragraph, i) => (
                                                <p key={i}>{paragraph}</p>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-[#FAF9F6] text-sukoon-brown p-12 md:p-16 max-w-sm relative self-stretch md:self-auto order-last md:order-none shadow-[0_40px_100px_rgba(0,0,0,0.15)] rounded-tl-[120px] rounded-br-[120px] rounded-tr-[20px] rounded-bl-[20px] border border-white/50">
                                        <div className="relative z-10">
                                            <div className="w-16 h-px bg-sukoon-terracotta mb-10"></div>
                                            <p className="font-serif italic text-2xl mb-12 leading-relaxed tracking-tight">
                                                "Your gathering shouldn't be another project. It shouldn't be another performance. It should be where you finally, slowly, become yourself again."
                                            </p>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-[0.4em] font-black text-sukoon-terracotta mb-2">Founder Vision</p>
                                                <p className="text-sm font-light opacity-60 uppercase tracking-widest">Khushi</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values grid */}
            <section className="py-40 bg-sukoon-beige relative">
                <div className="container-custom relative z-10">
                    <div className="text-center mb-28">
                        <span className="text-[10px] uppercase tracking-[0.6em] text-sukoon-terracotta font-black mb-6 block">Our Foundation</span>
                        <h2 className="text-5xl md:text-7xl font-serif text-sukoon-brown italic">The Values of the Circle</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-14">
                        {values.map((v, idx) => (
                            <motion.div
                                key={v.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.8 }}
                                className="p-12 md:p-14 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_100px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-700 group rounded-[40px] md:rounded-[60px] border border-white/50 flex flex-col items-center text-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-sukoon-beige/50 flex items-center justify-center text-sukoon-terracotta mb-10 group-hover:bg-sukoon-olive group-hover:text-white transition-all duration-700 transform group-hover:rotate-[15deg]">
                                    <v.icon size={26} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-2xl font-serif mb-6 text-sukoon-brown tracking-tight">{v.title}</h3>
                                <p className="text-base font-light leading-relaxed text-sukoon-brown text-opacity-60">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Founder contact/CTA */}
            <section className="container-custom py-48 border-t border-sukoon-brown border-opacity-5">
                <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                    <h2 className="text-5xl md:text-6xl font-serif mb-8 text-sukoon-brown">Want to help build the circle?</h2>
                    <p className="text-lg md:text-xl text-sukoon-brown font-light leading-relaxed opacity-60 mb-16 max-w-2xl">
                        We're always looking for philosophers, architects of space, and artists who share our vision of reimagined cultural life.
                    </p>
                    <div className="mt-8 pt-12 border-t border-sukoon-brown border-opacity-5 w-full max-w-sm mx-auto">
                        <p className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-6">Direct Contact</p>
                        <a href="mailto:sukooncircle.in@gmail.com" className="text-lg font-serif italic hover:text-sukoon-terracotta transition-colors block mb-4">
                            sukooncircle.in@gmail.com
                        </a>
                        <a href="tel:+918368951866" className="text-lg font-serif italic hover:text-sukoon-terracotta transition-colors block mb-16">
                            +91 83689 51866
                        </a>
                    </div>
                    <Link to="/collaborate" className="bg-sukoon-olive text-white px-12 py-6 rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-sukoon-terracotta transition-all shadow-2xl hover:scale-105">
                        Collaborate with us
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default About;
