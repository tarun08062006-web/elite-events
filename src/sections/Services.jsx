import { motion } from 'framer-motion';
import { Heart, Building2, PartyPopper, Mic2, GlassWater, ArrowRight } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: 'Wedding Planning',
            icon: <Heart className="w-8 h-8" />,
            desc: 'Bespoke ceremonies and receptions that celebrate your love story with timeless elegance.',
            image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop',
            color: 'bg-rose-50'
        },
        {
            title: 'Corporate Events',
            icon: <Building2 className="w-8 h-8" />,
            desc: 'From high-powered conferences to gala dinners, we handle your brand with professional care.',
            image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
            color: 'bg-blue-50'
        },
        {
            title: 'Birthday Parties',
            icon: <PartyPopper className="w-8 h-8" />,
            desc: 'Exclusive celebrations designed to surprise and delight guests of all ages.',
            image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=800&auto=format&fit=crop',
            color: 'bg-amber-50'
        },
        {
            title: 'Concerts & Shows',
            icon: <Mic2 className="w-8 h-8" />,
            desc: 'High-energy production and technical management for large-scale live entertainment.',
            image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop',
            color: 'bg-purple-50'
        },
        {
            title: 'Private Events',
            icon: <GlassWater className="w-8 h-8" />,
            desc: 'Intimate gatherings, anniversaries, and luxury home parties curated for privacy.',
            image: 'https://th.bing.com/th/id/OIP.s00Bdx6Xe4_EoYp6Fkc0iAHaE8?w=261&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
            color: 'bg-emerald-50'
        }
    ];

    return (
        <section id="services" className="py-20 lg:py-32 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-slate-500 font-medium uppercase tracking-[0.3em] text-xs">Exquisite Services</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 text-slate-900">Comprehensive Solutions for Every Occasion</h2>
                        <div className="w-20 h-1 bg-slate-900 mx-auto rounded-full"></div>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className={`absolute top-6 left-6 p-4 rounded-2xl ${service.color} text-slate-900 shadow-lg backdrop-blur-sm group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300`}>
                                    {service.icon}
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                                <p className="text-slate-600 mb-8 leading-relaxed">
                                    {service.desc}
                                </p>
                                <button className="flex items-center gap-2 font-bold text-slate-900 group/btn">
                                    Explore More
                                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
