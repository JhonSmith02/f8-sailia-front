import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import logoSailia from '../assets/image.svg';
import { useLanguage } from '../context/LanguageContext';

const content = {
    es: {
        links: [
            { label: 'Soluciones', href: '#soluciones' },
            { label: 'Integraciones', href: '#integraciones' },
            { label: 'Precios', href: '#precios' },
            { label: 'Hoja de ruta', href: '#hoja-de-ruta' },
        ],
        login: 'Iniciar Sesión',
        cta: 'Solicitar Demo',
        menuAria: 'Menú',
    },
    en: {
        links: [
            { label: 'Solutions', href: '#soluciones' },
            { label: 'Integrations', href: '#integraciones' },
            { label: 'Pricing', href: '#precios' },
            { label: 'Roadmap', href: '#hoja-de-ruta' },
        ],
        login: 'Log In',
        cta: 'Request Demo',
        menuAria: 'Menu',
    },
};

interface NavbarProps {
    onOpenModal: () => void;
}

export const Navbar = ({ onOpenModal }: NavbarProps) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { lang, setLang } = useLanguage();
    const t = content[lang];

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const LanguageToggle = ({ className = '' }: { className?: string }) => (
        <div className={`relative flex items-center rounded-full p-0.5 glass-panel ${className}`}>
            {(['es', 'en'] as const).map((option) => (
                <button
                    key={option}
                    type="button"
                    onClick={() => setLang(option)}
                    className={`relative z-10 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide transition-all duration-300 cursor-pointer ${lang === option ? 'text-void' : 'text-ink-muted hover:text-ink-secondary'}`}
                    style={lang === option ? {
                        background: 'linear-gradient(100deg, #22D3EE, #4F8CFF)',
                        boxShadow: '0 0 12px rgba(34,211,238,0.4)',
                    } : undefined}
                >
                    {option}
                </button>
            ))}
        </div>
    );

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-5 px-4 pointer-events-none">

            <motion.nav
                initial={{ y: -28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-auto relative flex items-center justify-between gap-8 px-6 py-3 rounded-full transition-all duration-500 ${isScrolled ? 'glass-panel-strong' : ''}`}
                style={!isScrolled ? { background: 'transparent', border: '1px solid transparent' } : undefined}
            >
                {isScrolled && <span className="glass-gloss-top" />}

                {/* LOGO */}
                <Link to="/" className="flex items-center gap-2.5 cursor-pointer relative z-10 group">
                    <div
                        className="relative w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden p-1.5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                        style={{
                            background: 'linear-gradient(135deg, #1E5FBF 0%, #22D3EE 100%)',
                            boxShadow: '0 0 20px rgba(34,211,238,0.4)',
                        }}
                    >
                        <img
                            src={logoSailia}
                            alt="Sailia"
                            className="w-full h-full object-contain"
                            style={{ filter: 'brightness(0) invert(1)' }}
                        />
                    </div>
                    <span className="font-display text-base font-semibold tracking-tight text-ink">
                        Sailia
                    </span>
                </Link>

                {/* ENLACES DESKTOP */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-ink-tertiary relative z-10">
                    {t.links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="relative hover:text-ink transition-colors duration-300 group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full transition-all duration-300" style={{ background: 'linear-gradient(90deg, #22D3EE, #8B5CF6)', boxShadow: '0 0 8px rgba(34,211,238,0.6)' }} />
                        </a>
                    ))}
                </div>

                {/* CTA + LOGIN + IDIOMA */}
                <div className="hidden sm:flex items-center gap-5 z-10">
                    <LanguageToggle />
                    <Link
                        to="/login"
                        className="text-sm font-medium text-ink-secondary hover:text-neon-cyan transition-colors duration-300"
                    >
                        {t.login}
                    </Link>
                    <button
                        type="button"
                        onClick={onOpenModal}
                        className="relative group cursor-pointer pointer-events-auto"
                    >
                        {/* Glow exterior */}
                        <div
                            className="absolute -inset-1 rounded-full opacity-60 group-hover:opacity-100 blur-md transition-all duration-400"
                            style={{ background: 'linear-gradient(90deg, #1E5FBF, #22D3EE, #8B5CF6)' }}
                        />
                        <div
                            className="absolute inset-0 rounded-full"
                            style={{ background: 'linear-gradient(90deg, #1E5FBF 0%, #22D3EE 60%, #8B5CF6 120%)' }}
                        />
                        <div className="relative flex items-center justify-center bg-void group-hover:bg-transparent transition-all duration-400 rounded-full px-5 py-2 m-[1.5px]">
                            <span className="text-sm font-semibold text-ink group-hover:text-white tracking-wide transition-colors duration-300">
                                {t.cta}
                            </span>
                        </div>
                    </button>
                </div>

                {/* HAMBURGER MÓVIL */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden relative z-10 flex flex-col gap-1.5 p-2 cursor-pointer"
                    aria-label={t.menuAria}
                >
                    <span className={`w-5 h-0.5 bg-ink rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                    <span className={`w-5 h-0.5 bg-ink rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                    <span className={`w-5 h-0.5 bg-ink rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>

                {/* MENÚ MÓVIL */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -12, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -12, scale: 0.96 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute top-full mt-3 left-0 right-0 mx-2 glass-panel-strong rounded-3xl p-6 flex flex-col gap-5 md:hidden overflow-hidden"
                        >
                            <span className="neon-edge rounded-3xl" />
                            {t.links.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="text-ink-secondary hover:text-ink font-medium transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <div className="h-px w-full my-1" style={{ background: 'linear-gradient(90deg, transparent, rgba(148,178,255,0.25), transparent)' }} />
                            <div className="flex items-center justify-between">
                                <Link
                                    to="/login"
                                    onClick={() => setMenuOpen(false)}
                                    className="text-neon-cyan font-medium transition-colors text-left"
                                >
                                    {t.login}
                                </Link>
                                <LanguageToggle />
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setMenuOpen(false);
                                    onOpenModal();
                                }}
                                className="relative group cursor-pointer mt-1 overflow-hidden rounded-full"
                            >
                                <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #1E5FBF 0%, #22D3EE 60%, #8B5CF6 120%)' }} />
                                <span className="glass-shimmer" />
                                <div className="relative flex items-center justify-center rounded-full px-5 py-2.5">
                                    <span className="text-sm font-semibold text-white tracking-wide">{t.cta}</span>
                                </div>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.nav>
        </header>
    );
};
