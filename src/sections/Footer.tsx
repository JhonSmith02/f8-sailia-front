import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import logoSailia from '../assets/image.svg';
import { useLanguage } from '../context/LanguageContext';

const content = {
    es: {
        tag: '// El futuro no espera',
        titlePre: '¿Listo para que tu negocio',
        titleHighlight: 'venda solo',
        subtitle: 'Activa tu empleado digital hoy y empieza a cerrar ventas mientras tu competencia sigue durmiendo.',
        cta: 'Solicitar Demo',
        haveAccount: 'Ya tengo cuenta',
        tagline: 'Tu mejor vendedor no duerme',
        links: [
            { label: 'Soluciones', href: '#soluciones' },
            { label: 'Precios', href: '#precios' },
            { label: 'Privacidad', href: '#' },
            { label: 'Términos', href: '#' },
        ],
        rights: 'Todos los derechos reservados.',
        status: 'Todos los sistemas operativos',
    },
    en: {
        tag: "// The future doesn't wait",
        titlePre: 'Ready for your business to',
        titleHighlight: 'sell on its own',
        subtitle: 'Activate your digital employee today and start closing sales while your competition keeps sleeping.',
        cta: 'Request Demo',
        haveAccount: 'I already have an account',
        tagline: 'Your best salesperson never sleeps',
        links: [
            { label: 'Solutions', href: '#soluciones' },
            { label: 'Pricing', href: '#precios' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
        ],
        rights: 'All rights reserved.',
        status: 'All systems operational',
    },
};

interface FooterProps {
    onOpenModal: () => void;
}

export const Footer = ({ onOpenModal }: FooterProps) => {
    const { lang } = useLanguage();
    const t = content[lang];
    return (
        <footer className="relative w-full pt-24 pb-10 px-4 md:px-8 overflow-hidden">

            {/* Auroras de fondo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <div
                    className="aurora animate-aurora-a"
                    style={{
                        width: '46vw', height: '46vw',
                        bottom: '-25%', left: '25%',
                        background: 'radial-gradient(circle, rgba(30,95,191,0.22) 0%, transparent 65%)',
                    }}
                />
                <div
                    className="aurora animate-aurora-c"
                    style={{
                        width: '26vw', height: '26vw',
                        bottom: '-10%', right: '5%',
                        background: 'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 65%)',
                    }}
                />
            </div>

            <div className="max-w-6xl mx-auto relative" style={{ zIndex: 1 }}>

                {/* ── CTA FINAL ── */}
                <motion.div
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="relative glass-panel-strong rounded-[2.5rem] px-8 py-16 md:py-20 mb-16 overflow-hidden text-center"
                >
                    <span className="beam-border rounded-[2.5rem]" />
                    <span className="glass-gloss-top" />
                    <span className="glass-grain rounded-[2.5rem]" />

                    {/* Glow central */}
                    <div
                        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[70%] h-64 pointer-events-none animate-pulse-glow"
                        style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.18) 0%, rgba(139,92,246,0.08) 50%, transparent 75%)', filter: 'blur(28px)' }}
                    />

                    <div className="relative z-10 flex flex-col items-center">
                        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan mb-6">
                            {t.tag}
                        </span>
                        <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-ink leading-[1.05] mb-6 max-w-3xl">
                            {t.titlePre}{' '}
                            <span className="text-gradient">{t.titleHighlight}</span>?
                        </h2>
                        <p className="text-ink-tertiary text-lg max-w-xl mb-10 leading-relaxed">
                            {t.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <button
                                type="button"
                                onClick={onOpenModal}
                                className="group relative font-semibold px-9 py-4 rounded-full overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97]"
                                style={{
                                    background: 'linear-gradient(100deg, #1E5FBF 0%, #22D3EE 60%, #8B5CF6 130%)',
                                    boxShadow: '0 0 40px rgba(34,211,238,0.35), 0 12px 32px rgba(2,3,10,0.6)',
                                }}
                            >
                                <span className="glass-shimmer" />
                                <span className="relative z-10 flex items-center gap-2.5 text-white">
                                    {t.cta}
                                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1.5">
                                        <path d="M5 12h14" />
                                        <path d="m12 5 7 7-7 7" />
                                    </svg>
                                </span>
                            </button>
                            <Link
                                to="/login"
                                className="font-medium px-9 py-4 rounded-full glass-panel text-ink-secondary hover:text-ink transition-all duration-300 hover:-translate-y-0.5"
                            >
                                {t.haveAccount}
                            </Link>
                        </div>
                    </div>
                </motion.div>

                {/* ── BARRA INFERIOR ── */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                    {/* Logo + tagline */}
                    <div className="flex items-center gap-3">
                        <div
                            className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden p-1.5"
                            style={{
                                background: 'linear-gradient(135deg, #1E5FBF 0%, #22D3EE 100%)',
                                boxShadow: '0 0 18px rgba(34,211,238,0.35)',
                            }}
                        >
                            <img
                                src={logoSailia}
                                alt="Sailia"
                                className="w-full h-full object-contain"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display text-base font-bold text-ink tracking-tight leading-none">Sailia</span>
                            <span className="text-xs text-ink-muted mt-1">{t.tagline}</span>
                        </div>
                    </div>

                    {/* Enlaces */}
                    <nav className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-muted">
                        {t.links.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="hover:text-neon-cyan transition-colors duration-300"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                {/* Línea divisoria con energía */}
                <div
                    className="my-7 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.25) 30%, rgba(139,92,246,0.25) 70%, transparent)' }}
                />

                <div className="flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-ink-muted">
                        © {new Date().getFullYear()} Sailia. {t.rights}
                    </p>
                    <p className="text-xs text-ink-muted flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-neon-teal animate-pulse-glow" style={{ boxShadow: '0 0 8px rgba(45,212,191,0.8)' }} />
                        {t.status}
                    </p>
                </div>
            </div>
        </footer>
    );
};
