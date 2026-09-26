import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';

const StatItem = ({ value, label, suffix = "+" }) => {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    useEffect(() => {
        if (inView) {
            let start = 0;
            const end = parseInt(value);
            const duration = 2000;
            const increment = end / (duration / 16);

            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(timer);
        }
    }, [inView, value]);

    return (
        <div ref={ref} className="text-center p-8 bg-slate-100 rounded-3xl border border-slate-200">
            <h3 className="text-5xl md:text-6xl font-serif font-bold text-slate-900 mb-2">
                {count}{suffix}
            </h3>
            <p className="text-slate-500 font-medium uppercase tracking-[0.2em] text-xs">
                {label}
            </p>
        </div>
    );
};

const Stats = () => {
    const stats = [
        { value: '20', label: 'Years Experience' },
        { value: '500', label: 'Events Completed' },
        { value: '300', label: 'Happy Clients' },
        { value: '50', label: 'Staff Members', suffix: '' },
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <StatItem key={index} {...stat} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
