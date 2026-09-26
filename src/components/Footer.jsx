import { Link } from 'react-scroll';
import { Instagram, Facebook, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-50 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    <div className="lg:col-span-2">
                        <Link to="home" smooth={true} className="cursor-pointer inline-block mb-6">
                            <div className="flex flex-col">
                                <span className="text-3xl font-serif font-bold tracking-tight text-slate-900">ELITE</span>
                                <span className="text-[10px] tracking-[0.4em] font-sans text-slate-500 -mt-1 uppercase">Event Management</span>
                            </div>
                        </Link>
                        <p className="text-slate-500 text-lg leading-relaxed max-w-md mb-8">
                            With over 20 years of experience, we specialize in creating extraordinary experiences that leave a lasting impression. From intimate weddings to global summits, we are your partner in excellence.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={item.toLowerCase()}
                                        smooth={true}
                                        offset={-100}
                                        className="text-slate-500 hover:text-slate-900 font-medium transition-colors cursor-pointer"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-slate-900 font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
                        <p className="text-slate-500 text-sm mb-6">Subscribe to get event inspiration and company updates.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-slate-900 text-sm"
                            />
                            <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-400 text-sm">
                        © {currentYear} Elite Event Management. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-slate-400">
                        <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
                        <p className="flex items-center gap-1">
                            Made with <Heart size={14} className="text-rose-500 fill-rose-500" /> by Elite Team
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
