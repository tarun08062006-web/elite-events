import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Calendar } from 'lucide-react';

const About = () => {
    const milestones = [
        { icon: <Award className="text-slate-900" />, title: '20+ Years Excellence', desc: 'Crafting memories since 2004 with unmatched dedication.' },
        { icon: <CheckCircle2 className="text-slate-900" />, title: 'Seamless Execution', desc: 'Precision in every detail, from concept to conclusion.' },
        { icon: <Users className="text-slate-900" />, title: 'Expert Team', desc: 'A collective of industry-leading specialists and creators.' },
        { icon: <Calendar className="text-slate-900" />, title: 'Global Reach', desc: 'Managing events across borders with local expertise.' },
    ];

    return (
        <section id="about" className="py-20 lg:py-32 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Images Grid */}
                    <div className="relative">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="grid grid-cols-2 gap-4"
                        >
                            <div className="space-y-4">
                                <img
                                    src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1000&auto=format&fit=crop"
                                    alt="Wedding Decor"
                                    className="rounded-2xl w-full h-64 object-cover shadow-2xl mt-12"
                                />
                                <img
                                    src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?q=80&w=1000&auto=format&fit=crop"
                                    alt="Corporate Stage"
                                    className="rounded-2xl w-full h-80 object-cover shadow-2xl"
                                />
                            </div>
                            <div className="space-y-4">
                                <img
                                    src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=1000&auto=format&fit=crop"
                                    alt="Event Setup"
                                    className="rounded-2xl w-full h-[400px] object-cover shadow-2xl"
                                />
                                <div className="bg-slate-900 p-8 rounded-2xl text-white">
                                    <span className="text-4xl font-serif font-bold italic">20+</span>
                                    <p className="mt-2 text-slate-300 text-sm tracking-widest uppercase">Years of Heritage</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="text-slate-500 font-medium uppercase tracking-[0.3em] text-xs">Our Story</span>
                            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight text-slate-900">
                                Redefining the Art of <br /> Event Management
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Founded two decades ago on the principles of creativity and flawless execution, Elite Event Management has grown from a boutique agency to a premier name in the international event industry.
                            </p>
                            <p className="text-lg text-slate-600 mb-12 leading-relaxed">
                                We believe every event is a unique narrative. Our team of 50+ specialists works tirelessly to ensure that every chapter of your story is told with elegance, style, and absolute perfection.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-8">
                                {milestones.map((item, index) => (
                                    <div key={index} className="flex gap-4">
                                        <div className="mt-1">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">{item.title}</h4>
                                            <p className="text-slate-500 text-sm mt-1 leading-relaxed">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
