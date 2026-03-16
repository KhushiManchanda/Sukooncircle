import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
    return (
        <div className="pb-32 bg-sukoon-beige min-h-screen">
            <section className="pt-40 pb-24 bg-sukoon-olive text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }}></div>
                <div className="container-custom relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-serif mb-8 italic text-sukoon-beige">Privacy Policy</h1>
                        <p className="max-w-2xl mx-auto text-xl text-white text-opacity-60 font-light leading-relaxed">
                            How we protect the information you share within the circle.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="container-custom py-32">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white p-12 md:p-24 shadow-[0_40px_100px_rgba(0,0,0,0.05)] rounded-[60px] border border-sukoon-brown/5 text-sukoon-brown space-y-20">
                        <div>
                            <h2 className="text-3xl font-serif mb-10 italic text-sukoon-olive">Our Intent</h2>
                            <p className="text-xl opacity-80 font-light leading-relaxed">
                                At Sukoon Circle, we respect your privacy as much as your presence. We collect only what is necessary to build a conscious community and organize intentional gatherings.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">1. Data Collection</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                When you join the circle or apply for membership, we collect your name, email address, and city. For event organizers or collaborators, we may collect professional titles and vision statements.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">2. Use of Information</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                We use your data exclusively to:
                            </p>
                            <ul className="space-y-6 text-lg opacity-80 font-light mt-8">
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> Send invitation-only links to upcoming gatherings.</li>
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> Maintain our community member directory.</li>
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> Review collaboration and membership applications.</li>
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> Inform you about changes to the platform.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">3. Data Security</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                Your information is stored securely via Firebase. We implement industry-standard security measures to prevent unauthorized access or disclosure. We do not sell, rent, or trade your personal data with third parties.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">4. Your Rights</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                You can request to be removed from the circle at any time. To delete your data or unsubscribe from updates, please reach out to us at <a href="mailto:sukooncircle.in@gmail.com" className="text-sukoon-terracotta font-black underline underline-offset-8">sukooncircle.in@gmail.com</a>.
                            </p>
                        </div>

                        <div className="pt-20 border-t border-sukoon-brown/10">
                            <p className="text-[10px] uppercase tracking-[0.4em] font-black opacity-30">
                                Last updated: March 2026
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
