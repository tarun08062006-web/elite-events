import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen w-full flex items-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2000&auto=format&fit=crop"
                    alt="Luxury Event"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 pt-20">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-2 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium mb-6 uppercase tracking-widest">
                            Established Since 2004
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-bold leading-tight mb-8">
                            20+ Years of Creating <br />
                            <span className="text-secondary">Unforgettable</span> Events
                        </h1>
                        <p className="text-lg md:text-xl text-slate-100 mb-10 max-w-2xl leading-relaxed">
                            Experience the pinnacle of event management. From grand weddings to high-profile corporate galas, we bring your vision to life with precision, passion, and unparalleled expertise.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 items-center">
                            <Link to="contact" smooth={true} offset={-100} className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-100 transition-all flex items-center justify-center gap-2 group">
                                    Book an Event
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </Link>
                            <Link to="services" smooth={true} offset={-100} className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                                    View Services
                                </button>
                            </Link>

                            <div className="flex items-center gap-3 ml-0 sm:ml-6 mt-4 sm:mt-0 cursor-pointer group">
                                <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white/10 transition-all">
                                    <Play size={20} className="text-white fill-white" />
                                </div>
                                <span className="text-white font-medium text-sm border-b border-transparent group-hover:border-white transition-all">Watch Showreel</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
                <div className="w-[2px] h-12 bg-gradient-to-b from-white to-transparent"></div>
                <span className="text-white text-[10px] uppercase tracking-widest">Scroll</span>
            </div>
        </section>
    );
};

export default Hero;
