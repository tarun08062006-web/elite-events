import { motion } from 'framer-motion';
import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

const Gallery = () => {
    const images = [
        { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop', category: 'Wedding', title: 'Grand Royal Wedding' },
        { url: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?q=80&w=1200&auto=format&fit=crop', category: 'Corporate', title: 'Tech Innovation Summit' },
        { url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop', category: 'Corporate', title: 'Annual Gala Dinner' },
        { url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1200&auto=format&fit=crop', category: 'Concert', title: 'Summer Music Fest' },
        { url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop', category: 'Birthday', title: 'Luxury 50th Birthday' },
        { url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3wHmi9DUgUzmMNnUp5abjANNfOjMh3PgYpg&s', category: 'Private', title: 'Private Mansion Party' },
    ];

    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section id="gallery" className="py-20 lg:py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
                    <div>
                        <span className="text-slate-500 font-medium uppercase tracking-[0.3em] text-xs">Visual Portfolio</span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 text-slate-900">Captured Moments</h2>
                    </div>
                    <div className="flex gap-4">
                        <button className="text-slate-900 font-bold border-b-2 border-slate-900 pb-1">All Work</button>
                        <button className="text-slate-400 font-bold hover:text-slate-900 transition-colors pb-1 border-b-2 border-transparent">Weddings</button>
                        <button className="text-slate-400 font-bold hover:text-slate-900 transition-colors pb-1 border-b-2 border-transparent">Corporate</button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative aspect-[4/5] rounded-3xl overflow-hidden group cursor-pointer"
                            onClick={() => setSelectedImage(image)}
                        >
                            <img
                                src={image.url}
                                alt={image.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                <span className="text-white/70 text-sm font-medium uppercase tracking-widest">{image.category}</span>
                                <h3 className="text-white text-2xl font-bold mt-2">{image.title}</h3>
                                <div className="mt-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <Maximize2 size={20} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[60] bg-slate-950/95 flex items-center justify-center p-4 md:p-10"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-10 right-10 text-white hover:text-slate-300 transition-colors"
                        onClick={() => setSelectedImage(null)}
                    >
                        <X size={40} />
                    </button>
                    <motion.img
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        src={selectedImage.url}
                        alt={selectedImage.title}
                        className="max-w-full max-h-full object-contain rounded-xl"
                    />
                </div>
            )}
        </section>
    );
};

export default Gallery;
