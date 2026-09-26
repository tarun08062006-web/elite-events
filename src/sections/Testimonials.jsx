import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Sarah Johnson',
            role: 'Bride',
            text: 'Elite Event Management made my wedding day absolutely perfect. From the floral arrangements to the timing, everything was flawless. I couldn\'t have asked for a better team!',
            rating: 5,
            image: 'https://i.pravatar.cc/150?u=sarah'
        },
        {
            name: 'Michael Chen',
            role: 'CEO, TechFlow',
            text: 'Their attention to detail for our annual conference was remarkable. They handled 1000+ attendees without a single hitch. Truly professional and innovative in their approach.',
            rating: 5,
            image: 'https://i.pravatar.cc/150?u=michael'
        },
        {
            name: 'Elena Rodriguez',
            role: 'Marketing Director',
            text: 'Creativity at its best! They transformed our product launch into an immersive experience that our clients are still talking about. Highly recommend for any corporate branding event.',
            rating: 5,
            image: 'https://i.pravatar.cc/150?u=elena'
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    return (
        <section id="testimonials" className="py-20 lg:py-32 bg-slate-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="text-slate-500 font-medium uppercase tracking-[0.3em] text-xs">Testimonials</span>
                    <h2 className="text-4xl md:text-5xl font-bold mt-4 text-slate-900">What Our Clients Say</h2>
                </div>

                <div className="max-w-4xl mx-auto relative px-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className="bg-white rounded-[2rem] p-10 md:p-16 shadow-xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <Quote size={120} />
                            </div>

                            <div className="flex flex-col items-center text-center">
                                <div className="flex gap-1 mb-8">
                                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                        <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                                    ))}
                                </div>

                                <p className="text-xl md:text-2xl text-slate-600 italic leading-relaxed mb-10">
                                    "{testimonials[currentIndex].text}"
                                </p>

                                <div className="flex flex-col items-center">
                                    <img
                                        src={testimonials[currentIndex].image}
                                        alt={testimonials[currentIndex].name}
                                        className="w-20 h-20 rounded-full object-cover border-4 border-slate-50 mb-4"
                                    />
                                    <h4 className="text-xl font-bold text-slate-900">{testimonials[currentIndex].name}</h4>
                                    <p className="text-slate-500 font-medium uppercase tracking-widest text-xs mt-1">
                                        {testimonials[currentIndex].role}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-slate-900 hover:bg-slate-900 hover:text-white transition-all z-10"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-slate-900 hover:bg-slate-900 hover:text-white transition-all z-10"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Dots */}
                <div className="flex justify-center gap-3 mt-12">
                    {testimonials.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentIndex(i)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-slate-900 w-8' : 'bg-slate-300'
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
