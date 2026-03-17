import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../../components/common/SEO';

const WhyItMatters = () => {
    const [pageContent, setPageContent] = useState({
        manifestoTitle: 'Conscious Gathering.',
        principles: [
            { id: '01', title: 'Silence is a Participant.', body: 'Most social gatherings use "background music" to fill uncomfortable silence. We use silence to hold space for the sound. In the circle, we don\'t fear the quiet; we facilitate it. It\'s in the gaps between the music and the words that we find Sukoon.' },
            { id: '02', title: 'Depth Over Connection.', body: "Networking is about breadth; Sukoon is about depth. We aren't here to swap business cards or performance stats. We're here to share a shared cultural appreciation. When the focus is on the art and the moment, the connection happens naturally—and more deeply." },
            { id: '03', title: 'Aesthetic Integrity.', body: 'Beauty is not a luxury; it\'s a requirement for the soul. The way a space is lit, the texture of a chair, the clarity of a note—these things matter. They signal to our nervous system that it\'s safe to settle, safe to listen, and safe to be.' },
            { id: '04', title: 'IRL over URL.', body: 'We are the most digitally connected generation, yet the loneliest. We are building a platform that moves the community from scrolling to gathering. Real healing happens in the presence of other bodies, shared breath, and live experiences that can\'t be captured by a screen.' }
        ]
    });

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const contentRef = doc(db, 'site_content', 'principles');
                const contentSnap = await getDoc(contentRef);
                if (contentSnap.exists()) {
                    setPageContent(prev => ({ ...prev, ...contentSnap.data() }));
                }
            } catch (error) {
                console.error("Error fetching principles content:", error);
            }
        };
        fetchContent();
    }, []);
    return (
        <div className="pb-32 bg-sukoon-sage overflow-hidden">
            <SEO
                title="Why It Matters | Manifesto"
                description="Our core principles for intentional social gatherings. Understand why silence, depth, and IRL connection are essential for modern wellness."
                keywords="Sukoon Circle Manifesto, conscious gathering principles, IRL community, modern wellness social life, healing gatherings"
            />
            {/* Manifesto Header */}
            <section className="pt-40 pb-40">
                <div className="container-custom">
                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="text-center"
                        >
                            <div className="mb-12 flex justify-center">
                                <div className="w-px h-24 bg-sukoon-terracotta opacity-30"></div>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-serif text-sukoon-brown mb-12">The Manifesto for <br /><span className="italic text-sukoon-olive">Conscious Gathering.</span></h1>
                            <p className="text-xl md:text-2xl text-sukoon-brown font-light leading-relaxed max-w-4xl mx-auto opacity-70 italic">
                                "In a world that profit from our constant distraction, the most radical act is to be fully present with one another."
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Manifesto Points */}
            <section className="container-custom">
                <div className="max-w-6xl mx-auto space-y-40">
                    {pageContent.principles.map((principle, idx) => (
                        <div key={principle.id} className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
                            {/* Image Column */}
                            <div className={`md:col-span-5 ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2 md:col-start-8'}`}>
                                <div className="aspect-[4/5] bg-sukoon-charcoal overflow-hidden group rounded-[40px] md:rounded-[100px] shadow-2xl">
                                    <img
                                        src={idx === 0 ? "/images/expression.png" : idx === 1 ? "/images/movement.png" : idx === 2 ? "/images/aesthetic.png" : "/images/irl.png"}
                                        alt={principle.title}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                    />
                                </div>
                            </div>

                            {/* Text Column */}
                            <motion.div 
                                initial={{ opacity: 0, x: idx % 2 === 0 ? 20 : -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className={`md:col-span-6 ${idx % 2 === 0 ? 'md:col-start-7 md:order-2' : 'md:order-1'}`}
                            >
                                <span className="text-[10px] uppercase tracking-[0.6em] text-sukoon-terracotta font-black mb-10 block">
                                    Principle {principle.id}
                                </span>
                                <h2 className="text-4xl md:text-5xl font-serif mb-10 italic text-sukoon-brown">{principle.title}</h2>
                                <div className="prose prose-lg font-light text-sukoon-brown opacity-70 leading-relaxed text-lg text-left">
                                    <p>{principle.body}</p>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Final Thought */}
            <section className="container-custom py-60">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-5xl md:text-6xl font-serif mb-12 text-sukoon-brown">Building a movement of <br /><span className="text-sukoon-terracotta italic">intentional seekers.</span></h2>
                    <p className="text-xl md:text-2xl text-sukoon-brown font-light leading-relaxed mb-20 opacity-70 italic">
                        "If you're tired of the noise, if you're seeking the depth, if you want to find the circle—we're here."
                    </p>
                    <div className="flex flex-col md:flex-row gap-10 justify-center items-center">
                        <Link to="/join" className="bg-sukoon-olive text-white px-12 py-6 rounded-full font-black text-[11px] uppercase tracking-[0.5em] hover:bg-sukoon-terracotta transition-all shadow-2xl hover:scale-105">Become a Member</Link>
                        <Link to="/events" className="text-[11px] uppercase tracking-[0.4em] font-black text-sukoon-brown border-b border-sukoon-brown/20 pb-2 hover:text-sukoon-terracotta transition-all">View Calendar</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WhyItMatters;
