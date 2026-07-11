import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoSailia from '../assets/image.svg';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-6 px-4 pointer-events-none">

            <motion.nav
                initial={{ y: -24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-auto flex items-center justify-between gap-8 px-6 py-3 rounded-[2rem] transition-all duration-500 ${isScrolled ? 'liquid-glass-strong' : ''}`}
                style={!isScrolled ? { background: 'transparent', border: '1px solid transparent' } : undefined}
            >
                {/* Borde especular Liquid Glass (solo cuando hay scroll) */}
                {isScrolled && <span className="liquid-glass-edge rounded-[2rem]" />}
                {isScrolled && <span className="glass-gloss-top rounded-[2rem]" />}

                {/* LOGO */}
                <div className="flex items-center gap-2 cursor-pointer relative z-10">
                    <div
                        className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg shrink-0 overflow-hidden p-1.5 transition-transform duration-300 hover:scale-105"
                        style={{ background: 'linear-gradient(135deg, #1E5FBF 0%, #6FA8DC 60%, #C7D3DE 130%)' }}
                    >
                        <img
                            src={logoSailia}
                            alt="Sailia"
                            className="w-full h-full object-contain"
                            style={{ filter: 'brightness(0) invert(1)' }}
                        />
                    </div>
                </div>

                {/* ENLACES DESKTOP */}
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-secondary relative z-10">
                    <a href="#soluciones" className="hover:text-ink transition-colors duration-200">Soluciones</a>
                    <a href="#integraciones" className="hover:text-ink transition-colors duration-200">Integraciones</a>
                    <a href="#precios" className="hover:text-ink transition-colors duration-200">Precios</a>
                </div>

                {/* BOTÓN CTA */}
                <button className="relative group cursor-pointer z-10 hidden sm:block">
                    <div
                        className="absolute inset-0 rounded-full opacity-90 group-hover:opacity-100 transition-opacity duration-300 group-hover:blur-[2px] group-hover:scale-105"
                        style={{ background: 'linear-gradient(90deg, #1E5FBF 0%, #6FA8DC 50%, #C7D3DE 100%)' }}
                    />
                    <div className="relative flex items-center justify-center bg-white group-hover:bg-transparent transition-all duration-300 rounded-full px-5 py-2 m-[1px] shadow-sm">
                        <span className="text-sm font-medium text-ink group-hover:text-white tracking-wide transition-colors duration-300">
                            Solicitar Demo
                        </span>
                    </div>
                </button>

                {/* HAMBURGER MÓVIL */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden relative z-10 flex flex-col gap-1.5 p-2 cursor-pointer"
                    aria-label="Menú"
                >
                    <span className={`w-5 h-0.5 bg-ink rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                    <span className={`w-5 h-0.5 bg-ink rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                    <span className={`w-5 h-0.5 bg-ink rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>

                {/* MENÚ MÓVIL DESPLEGABLELiquid Glass */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.25, ease: 'easeOut' }}
                            className="absolute top-full mt-3 left-0 right-0 mx-4 liquid-glass-strong rounded-3xl p-6 flex flex-col gap-4 md:hidden"
                        >
                            <span className="liquid-glass-edge rounded-3xl" />
                            <a href="#soluciones" onClick={() => setMenuOpen(false)} className="text-ink-secondary hover:text-ink font-medium transition-colors">Soluciones</a>
                            <a href="#integraciones" onClick={() => setMenuOpen(false)} className="text-ink-secondary hover:text-ink font-medium transition-colors">Integraciones</a>
                            <a href="#precios" onClick={() => setMenuOpen(false)} className="text-ink-secondary hover:text-ink font-medium transition-colors">Precios</a>
                            <button className="relative group cursor-pointer mt-2">
                                <div className="absolute inset-0 rounded-full opacity-90" style={{ background: 'linear-gradient(90deg, #1E5FBF 0%, #6FA8DC 50%, #C7D3DE 100%)' }} />
                                <div className="relative flex items-center justify-center bg-white group-hover:bg-transparent transition-colors duration-300 rounded-full px-5 py-2.5 m-[1px]">
                                    <span className="text-sm font-medium text-ink group-hover:text-white tracking-wide transition-colors duration-300">Solicitar Demo</span>
                                </div>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </header>
    );
};