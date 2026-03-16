import { motion } from 'framer-motion';

const TermsOfService = () => {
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
                        <h1 className="text-5xl md:text-7xl font-serif mb-8 italic text-sukoon-beige">Terms of Service</h1>
                        <p className="max-w-2xl mx-auto text-xl text-white text-opacity-60 font-light leading-relaxed">
                            The code of conduct and principles for our intentional community.
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="container-custom py-32">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white p-12 md:p-24 shadow-[0_40px_100px_rgba(0,0,0,0.05)] rounded-[60px] border border-sukoon-brown/5 text-sukoon-brown space-y-20">
                        <div>
                            <h2 className="text-3xl font-serif mb-10 italic text-sukoon-olive">The Circle's Agreement</h2>
                            <p className="text-xl opacity-80 font-light leading-relaxed">
                                By accessing Sukoon Circle and applying for membership, you agree to respect our community's core principles of intentionality, presence, and depths.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">1. Membership & Invitations</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                Sukoon Circle is an invitation-only platform. Membership application does not guarantee acceptance. Invitations to specific gatherings are limited and granted on a first-come, first-served basis or specific curation.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">2. Code of Conduct</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                Every gathering is designed as a safe, conscious space. We maintain a strict policy of:
                            </p>
                            <ul className="space-y-6 text-lg opacity-80 font-light mt-8">
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> Respect for silence and performance.</li>
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> No recording or photography without explicit consent (Stay in the moment).</li>
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> Accountability for one's energy and interaction with others.</li>
                                <li className="flex items-start gap-4"><div className="w-1.5 h-1.5 rounded-full bg-sukoon-terracotta mt-2.5"></div> Zero tolerance for harassment or disruptive behavior.</li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">3. Bookings & Cancellations</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                Reservations for experiences are personal and non-transferable unless permitted. Cancellations must be made within the timeframe specified for each event to allow members on the waitlist to join.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-[10px] uppercase tracking-[0.5em] font-black text-sukoon-terracotta mb-8 border-b border-sukoon-brown/10 pb-4">4. Modifications</h3>
                            <p className="text-lg opacity-80 font-light leading-relaxed">
                                We reserve the right to modify these terms as the circle grows. Continued membership signifies acceptance of the updated terms. If you have questions, please contact <a href="mailto:sukooncircle.in@gmail.com" className="text-sukoon-terracotta font-black underline underline-offset-8">sukooncircle.in@gmail.com</a>.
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

export default TermsOfService;
