import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Loader2, Check, Info, Layout, Type, Image as ImageIcon, Sparkles, Eye, Share2 } from 'lucide-react';

const ManageContent = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [content, setContent] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState('idle'); // idle, success, error

    const tabs = [
        { id: 'home', label: 'Home Page', icon: Layout },
        { id: 'about', label: 'About Page', icon: Type },
        { id: 'principles', label: 'Principles', icon: Sparkles },
        { id: 'collaborate', label: 'Collaborate', icon: Share2 },
    ];

    useEffect(() => {
        const fetchContent = async () => {
            setLoading(true);
            try {
                const docRef = doc(db, 'site_content', activeTab);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setContent(docSnap.data());
                } else {
                    // Initialize with default or empty
                    setContent({});
                }
            } catch (error) {
                console.error("Error fetching content:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchContent();
    }, [activeTab]);

    const handleChange = (field, value) => {
        setContent(prev => ({ ...prev, [field]: value }));
    };

    const handleCategoryChange = (index, field, value) => {
        const newCategories = [...(content.categories || [])];
        if (newCategories[index]) {
            newCategories[index] = { ...newCategories[index], [field]: value };
            handleChange('categories', newCategories);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const docRef = doc(db, 'site_content', activeTab);
            await setDoc(docRef, {
                ...content,
                updatedAt: serverTimestamp()
            });
            setSaveStatus('success');
            setTimeout(() => setSaveStatus('idle'), 3000);
        } catch (error) {
            console.error("Error saving content:", error);
            setSaveStatus('error');
        } finally {
            setSaving(false);
        }
    };

    const renderEditor = () => {
        if (activeTab === 'home') {
            return (
                <div className="space-y-12">
                    <section className="space-y-8">
                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-sukoon-clay block border-b border-sukoon-charcoal border-opacity-5 pb-4">Hero Narrative</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Hero Badge Text</label>
                                <input
                                    type="text"
                                    value={content.heroBadge || ''}
                                    onChange={(e) => handleChange('heroBadge', e.target.value)}
                                    placeholder="A Community Platform for Live Experiences"
                                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif"
                                />
                            </div>
                            <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Hero Title Main</label>
                                <input
                                    type="text"
                                    value={content.heroTitleMain || ''}
                                    onChange={(e) => handleChange('heroTitleMain', e.target.value)}
                                    placeholder="Beyond the Screen,"
                                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif"
                                />
                            </div>
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Hero Title Italic</label>
                            <input
                                type="text"
                                value={content.heroTitleItalic || ''}
                                onChange={(e) => handleChange('heroTitleItalic', e.target.value)}
                                placeholder="Into the Circle."
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif italic"
                            />
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Hero Description</label>
                            <textarea
                                value={content.heroDescription || ''}
                                onChange={(e) => handleChange('heroDescription', e.target.value)}
                                rows="3"
                                placeholder="Sukoon Circle is where a modern generation meets reality..."
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif resize-none"
                            ></textarea>
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Hero Background Image URL</label>
                            <input
                                type="text"
                                value={content.heroImage || ''}
                                onChange={(e) => handleChange('heroImage', e.target.value)}
                                placeholder="https://images.unsplash.com/..."
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif"
                            />
                            {content.heroImage && (
                                <div className="mt-4 aspect-video w-full overflow-hidden bg-sukoon-beige relative border border-sukoon-charcoal border-opacity-10">
                                    <img 
                                        src={content.heroImage} 
                                        alt="Hero Preview" 
                                        className="w-full h-full object-cover filter brightness-90" 
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = "https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=2000&auto=format&fit=crop";
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    </section>

                    <section className="space-y-8">
                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-sukoon-clay block border-b border-sukoon-charcoal border-opacity-5 pb-4">Philosophy Section</label>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Philosophy Title</label>
                            <input
                                type="text"
                                value={content.philosophyTitle || ''}
                                onChange={(e) => handleChange('philosophyTitle', e.target.value)}
                                placeholder="Fun yet creative."
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif"
                            />
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Philosophy Description</label>
                            <textarea
                                value={content.philosophyDescription || ''}
                                onChange={(e) => handleChange('philosophyDescription', e.target.value)}
                                rows="4"
                                placeholder="People need healing, and we find it through gathering..."
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif resize-none"
                            ></textarea>
                        </div>
                    </section>

                    <section className="space-y-8">
                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-sukoon-clay block border-b border-sukoon-charcoal border-opacity-5 pb-4">Experience Categories</label>
                        <div className="grid grid-cols-1 gap-12">
                            {(content.categories || [
                                { title: 'The Stage', icon: 'Music', img: '', desc: '' },
                                { title: 'The Vibe', icon: 'Heart', img: '', desc: '' },
                                { title: 'The Circle', icon: 'MessageCircle', img: '', desc: '' },
                                { title: 'The Ritual', icon: 'Users', img: '', desc: '' },
                            ]).map((cat, idx) => (
                                <div key={idx} className="bg-sukoon-beige bg-opacity-10 p-8 border border-sukoon-charcoal border-opacity-5 space-y-6">
                                    <h4 className="text-xs font-serif italic opacity-40">Category {idx + 1}: {cat.title}</h4>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-2">
                                            <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 block">Title</label>
                                            <input
                                                type="text"
                                                value={cat.title}
                                                onChange={(e) => handleCategoryChange(idx, 'title', e.target.value)}
                                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif"
                                            />
                                        </div>
                                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-2">
                                            <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 block">Icon</label>
                                            <select
                                                value={cat.icon}
                                                onChange={(e) => handleCategoryChange(idx, 'icon', e.target.value)}
                                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm font-sans uppercase tracking-widest font-bold"
                                            >
                                                <option value="Music">Music (The Stage)</option>
                                                <option value="Heart">Heart (The Vibe)</option>
                                                <option value="MessageCircle">Chat (The Circle)</option>
                                                <option value="Users">Group (The Ritual)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-2">
                                        <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 block">Description</label>
                                        <textarea
                                            value={cat.desc}
                                            onChange={(e) => handleCategoryChange(idx, 'desc', e.target.value)}
                                            rows="2"
                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm font-serif resize-none"
                                        ></textarea>
                                    </div>

                                    <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-2">
                                        <label className="text-[9px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 block">Image URL</label>
                                        <input
                                            type="text"
                                            value={cat.img}
                                            onChange={(e) => handleCategoryChange(idx, 'img', e.target.value)}
                                            placeholder="https://images.unsplash.com/..."
                                            className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm font-serif"
                                        />
                                    </div>

                                    {cat.img && (
                                        <div className="aspect-[21/9] w-full overflow-hidden border border-sukoon-charcoal border-opacity-10">
                                            <img 
                                                src={cat.img} 
                                                alt="Category Preview" 
                                                className="w-full h-full object-cover filter brightness-90" 
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1000&auto=format&fit=crop";
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            );
        }

        if (activeTab === 'about') {
            return (
                <div className="space-y-12">
                    <section className="space-y-8">
                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-sukoon-clay block border-b border-sukoon-charcoal border-opacity-5 pb-4">About Story</label>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Manifesto Heading</label>
                            <input
                                type="text"
                                value={content.manifestoHeading || ''}
                                onChange={(e) => handleChange('manifestoHeading', e.target.value)}
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif"
                            />
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Manifesto Body</label>
                            <textarea
                                value={content.manifestoBody || ''}
                                onChange={(e) => handleChange('manifestoBody', e.target.value)}
                                rows="8"
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif resize-none"
                            ></textarea>
                        </div>
                    </section>
                </div>
            );
        }

        if (activeTab === 'collaborate') {
            return (
                <div className="space-y-12">
                    <section className="space-y-8">
                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-sukoon-clay block border-b border-sukoon-charcoal border-opacity-5 pb-4">Hero Section</label>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Hero Title</label>
                            <input
                                type="text"
                                value={content.heroTitle || "Let's build together."}
                                onChange={(e) => handleChange('heroTitle', e.target.value)}
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-xl font-serif italic"
                            />
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">Hero Subtitle</label>
                            <textarea
                                value={content.heroSubtitle || ''}
                                onChange={(e) => handleChange('heroSubtitle', e.target.value)}
                                rows="3"
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif resize-none"
                            ></textarea>
                        </div>
                    </section>

                    <section className="space-y-8">
                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold text-sukoon-clay block border-b border-sukoon-charcoal border-opacity-5 pb-4">Synergy Pillars</label>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">For Artists (Description)</label>
                            <textarea
                                value={content.artistText || ''}
                                onChange={(e) => handleChange('artistText', e.target.value)}
                                rows="2"
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif resize-none"
                            ></textarea>
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">For Thinkers (Description)</label>
                            <textarea
                                value={content.thinkerText || ''}
                                onChange={(e) => handleChange('thinkerText', e.target.value)}
                                rows="2"
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif resize-none"
                            ></textarea>
                        </div>
                        <div className="group border-b border-sukoon-charcoal border-opacity-10 focus-within:border-sukoon-clay transition-all py-3">
                            <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-sukoon-charcoal text-opacity-30 mb-2 block">For Spaces (Description)</label>
                            <textarea
                                value={content.spaceText || ''}
                                onChange={(e) => handleChange('spaceText', e.target.value)}
                                rows="2"
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-lg font-serif resize-none"
                            ></textarea>
                        </div>
                    </section>
                </div>
            );
        }

        return <div className="py-20 text-center text-xs uppercase tracking-widest opacity-30">Selection placeholder</div>;
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-32">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-sukoon-charcoal border-opacity-5 pb-12">
                <div>
                    <h1 className="heading-lg mb-4 italic text-sukoon-charcoal">Narrative Engine</h1>
                    <p className="text-sm font-light text-sukoon-charcoal text-opacity-40 uppercase tracking-[0.3em]">Configure static site manifestations</p>
                </div>

                <div className="flex bg-sukoon-beige bg-opacity-30 p-1 border border-sukoon-charcoal border-opacity-5">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-bold transition-all ${activeTab === tab.id
                                ? 'bg-white text-sukoon-clay shadow-sm'
                                : 'text-sukoon-charcoal text-opacity-40 hover:text-opacity-100'
                                }`}
                        >
                            <tab.icon size={14} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Editor Column */}
                <div className="lg:col-span-2 bg-white p-12 md:p-16 shadow-sm border border-sukoon-charcoal border-opacity-5 relative">
                    <div className="absolute top-0 left-0 w-1 h-full bg-sukoon-clay"></div>

                    {loading ? (
                        <div className="py-24 flex flex-col items-center gap-4 text-xs tracking-widest uppercase opacity-30">
                            <Loader2 className="animate-spin" size={24} />
                            Retrieving narrative...
                        </div>
                    ) : (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                transition={{ duration: 0.3 }}
                            >
                                {renderEditor()}

                                <div className="mt-16 pt-12 border-t border-sukoon-charcoal border-opacity-5 flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        {saveStatus === 'success' ? (
                                            <div className="flex items-center gap-2 text-green-600 text-[10px] uppercase tracking-widest font-bold bg-green-50 px-4 py-2">
                                                <Check size={14} /> Synced to cloud
                                            </div>
                                        ) : saveStatus === 'error' ? (
                                            <div className="flex items-center gap-2 text-red-600 text-[10px] uppercase tracking-widest font-bold bg-red-50 px-4 py-2">
                                                <Info size={14} /> Sync failed
                                            </div>
                                        ) : null}
                                    </div>

                                    <button
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="btn-primary py-4 px-12 text-sm tracking-[0.2em] flex items-center gap-4 group"
                                    >
                                        {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} className="group-hover:scale-110 transition-transform" />}
                                        {saving ? 'Syncing...' : 'Sync Manifestation'}
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    )}
                </div>

                {/* Info Column */}
                <div className="space-y-8">
                    <div className="bg-sukoon-charcoal text-white p-10 space-y-6">
                        <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-sukoon-clay">Live Preview Context</h4>
                        <p className="text-sm font-light leading-relaxed opacity-70">
                            Changes saved here will manifest instantly for the audience. Use editorial photography and conscious language to maintain the Sukoon Circle aesthetic.
                        </p>
                        <div className="pt-4 flex gap-4">
                            <button
                                onClick={() => {
                                    const path = activeTab === 'home' ? '/' : activeTab === 'principles' ? '/why-it-matters' : `/${activeTab}`;
                                    window.open(path, '_blank');
                                }}
                                className="flex-1 border border-white border-opacity-20 py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-sukoon-charcoal transition-all flex items-center justify-center gap-3"
                            >
                                <Eye size={14} /> Preview
                            </button>
                            <button className="flex-1 border border-white border-opacity-20 py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-sukoon-charcoal transition-all flex items-center justify-center gap-3">
                                <Share2 size={14} /> Share
                            </button>
                        </div>
                    </div>

                    <div className="bg-sukoon-beige bg-opacity-30 p-10 border border-sukoon-charcoal border-opacity-5 space-y-4">
                        <div className="flex items-center gap-4 mb-4">
                            <Info size={16} className="text-sukoon-clay" />
                            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold">Editorial Guide</h4>
                        </div>
                        <ul className="space-y-4 text-xs font-light opacity-60 italic">
                            <li>• Use HSL curated colors in descriptions.</li>
                            <li>• Avoid generic wellness industry buzzwords.</li>
                            <li>• Focus on human-to-human interaction.</li>
                            <li>• Keep text segments short and impactful.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageContent;
