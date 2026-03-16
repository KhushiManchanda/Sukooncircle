import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const EventCard = ({ event, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="group block bg-white rounded-[60px] md:rounded-[80px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_100px_rgba(0,0,0,0.12)] transition-all duration-1000 border border-sukoon-brown/5 h-full"
        >
            <Link to={`/events/${event.id}`} className="flex flex-col h-full">
                <div className="aspect-[16/11] overflow-hidden relative">
                    <img
                        src={event.image || '/images/hero.png'}
                        alt={event.title}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/images/hero.png';
                        }}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-sukoon-brown/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                </div>
                <div className="p-8 md:p-10 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-6">
                        <span className="bg-sukoon-olive/5 text-sukoon-olive px-4 py-2 rounded-full text-[9px] uppercase tracking-[0.2em] font-black border border-sukoon-olive/10 group-hover:bg-sukoon-olive group-hover:text-white transition-all duration-500">
                             {event.category}
                         </span>
                        <div className="flex items-center gap-2 text-sukoon-brown/40">
                             <Calendar size={12} className="text-sukoon-terracotta" />
                             <span className="text-[10px] uppercase tracking-[0.2em] font-black">
                                 {format(parseISO(event.date), 'MMM dd')}
                             </span>
                         </div>
                    </div>

                    <h3 className="text-3xl font-serif mb-4 group-hover:text-sukoon-terracotta transition-colors duration-700 leading-tight tracking-tight">
                         {event.title}
                     </h3>

                    <p className="text-base font-light text-sukoon-brown/60 line-clamp-2 leading-relaxed tracking-wide mb-10 flex-1">
                         {event.description}
                     </p>

                     <div className="flex items-center justify-between pt-8 border-t border-sukoon-brown/5">
                         <div className="flex items-center gap-3 text-sukoon-brown/60 italic font-serif text-sm">
                             <MapPin size={14} className="text-sukoon-terracotta" />
                             {event.venue || 'TBA'}
                         </div>
                         <div className="w-12 h-12 rounded-full bg-sukoon-cream flex items-center justify-center group-hover:bg-sukoon-olive transition-all duration-700 shadow-sm border border-sukoon-brown/5">
                             <ArrowRight size={18} className="text-sukoon-brown group-hover:text-white group-hover:translate-x-1 transition-all" />
                         </div>
                     </div>
                 </div>
            </Link>
        </motion.div>
    );
};

export default EventCard;
