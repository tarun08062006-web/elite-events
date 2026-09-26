import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl">
                    <div className="grid lg:grid-cols-2">
                        {/* Contact Info */}
                        <div className="p-10 md:p-16 lg:p-20 text-white flex flex-col justify-between">
                            <div>
                                <span className="text-slate-400 font-medium uppercase tracking-[0.3em] text-xs">Get In Touch</span>
                                <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8">Let's Plan Your Next Unforgettable Event</h2>
                                <p className="text-slate-400 text-lg mb-12 max-w-md">
                                    Have a question or ready to start planning? Reach out to our expert team and let's bring your vision to life.
                                </p>

                                <div className="space-y-8">
                                    <div className="flex items-start gap-6">
                                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
                                            <Phone size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-1">Call Us</h4>
                                            <p className="text-lg">+1 (555) 123-4567</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-6">
                                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
                                            <Mail size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-1">Email Us</h4>
                                            <p className="text-lg">hello@eliteevents.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-6">
                                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
                                            <MapPin size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-1">Visit Us</h4>
                                            <p className="text-lg">123 Luxury Lane, Suite 500<br />New York, NY 10001</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-16">
                                <h4 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Follow Our Work</h4>
                                <div className="flex gap-4">
                                    {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                                        <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all duration-300">
                                            <Icon size={20} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-white p-10 md:p-16 lg:p-20">
                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-900 uppercase tracking-widest">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-900 uppercase tracking-widest">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-900 uppercase tracking-widest">Phone Number</label>
                                        <input
                                            type="tel"
                                            placeholder="+1 (555) 000-0000"
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-900 uppercase tracking-widest">Event Type</label>
                                        <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all appearance-none">
                                            <option>Wedding</option>
                                            <option>Corporate Event</option>
                                            <option>Birthday Party</option>
                                            <option>Concert / Show</option>
                                            <option>Private Event</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-900 uppercase tracking-widest">Your Message</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Tell us about your event vision..."
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 transition-all resize-none"
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group shadow-xl hover:shadow-2xl"
                                >
                                    Send Inquiry
                                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
