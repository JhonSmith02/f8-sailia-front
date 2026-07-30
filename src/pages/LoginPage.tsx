import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import logoSailia from '../assets/image.svg';

/* ── Slides del panel visual (izquierda) ── */
const slides = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1400&auto=format&fit=crop',
        tag: 'IA en tiempo real',
        title: 'Tu negocio, operando mientras duermes',
        description: 'Sailia atiende, cotiza y cierra ventas por WhatsApp e Instagram las 24 horas, sin intervención humana.',
        stat: { value: '+35%', label: 'en cierre de ventas' },
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1400&auto=format&fit=crop',
        tag: 'Automatización total',
        title: 'Del primer "Hola" a la reserva confirmada',
        description: 'Agentes digitales que consultan tu inventario, calculan tarifas exactas y generan links de pago al instante.',
        stat: { value: '24/7', label: 'disponibilidad total' },
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1400&auto=format&fit=crop',
        tag: 'Infraestructura neural',
        title: 'Conectado a todos tus sistemas',
        description: 'Integraciones con CRM, calendarios y ERPs. Tu empleado digital aprende de tus documentos y reglas de negocio.',
        stat: { value: '-80%', label: 'carga operativa' },
    },
];

const SLIDE_MS = 6000;

/* ── Iconos ── */
const MailIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
);

const LockIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="10" width="16" height="11" rx="3" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
);

const EyeIcon = ({ off }: { off?: boolean }) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
        {off && <line x1="4" y1="4" x2="20" y2="20" />}
    </svg>
);

const ArrowLeftIcon = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
    </svg>
);

const GoogleIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18">
        <path fill="#EA4335" d="M12 5.04c1.62 0 3.06.56 4.2 1.64l3.12-3.12C17.46 1.8 14.96.75 12 .75 7.62.75 3.84 3.27 1.98 6.93l3.66 2.84C6.53 7.02 9.02 5.04 12 5.04Z" />
        <path fill="#4285F4" d="M23.25 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.32c-.27 1.48-1.1 2.73-2.35 3.57l3.6 2.79c2.1-1.94 3.68-4.8 3.68-8.6Z" />
        <path fill="#FBBC05" d="M5.65 14.23a7.2 7.2 0 0 1 0-4.46L1.98 6.93a11.25 11.25 0 0 0 0 10.14l3.67-2.84Z" />
        <path fill="#34A853" d="M12 23.25c3.04 0 5.6-1 7.46-2.72l-3.6-2.79c-1 .68-2.28 1.08-3.86 1.08-2.98 0-5.47-1.98-6.36-4.59l-3.66 2.84c1.86 3.66 5.64 6.18 10.02 6.18Z" />
    </svg>
);

const MicrosoftIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18">
        <rect x="1" y="1" width="10.5" height="10.5" fill="#F25022" />
        <rect x="12.5" y="1" width="10.5" height="10.5" fill="#7FBA00" />
        <rect x="1" y="12.5" width="10.5" height="10.5" fill="#00A4EF" />
        <rect x="12.5" y="12.5" width="10.5" height="10.5" fill="#FFB900" />
    </svg>
);

/* ── Partículas estelares del fondo ── */
const stars = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${(i * 37 + 13) % 100}%`,
    top: `${(i * 53 + 7) % 100}%`,
    size: (i % 3) + 1.5,
    delay: `${(i * 0.43) % 3.4}s`,
}));

export const LoginPage = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [progress, setProgress] = useState(0);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    /* Autoplay del carrusel visual */
    useEffect(() => {
        const start = Date.now();
        const interval = setInterval(() => {
            const pct = Math.min(((Date.now() - start) / SLIDE_MS) * 100, 100);
            setProgress(pct);
            if (pct >= 100) setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 50);
        return () => clearInterval(interval);
    }, [activeSlide]);

    const current = slides[activeSlide];

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-void font-sans text-ink antialiased">

            {/* ══ FONDO GLOBAL — auroras + grid + estrellas ══ */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="cyber-grid absolute inset-0 opacity-60" style={{ maskImage: 'radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 40%, black 30%, transparent 75%)' }} />
                <div className="aurora animate-aurora-a" style={{ width: '46vw', height: '46vw', top: '-18%', right: '-10%', background: 'radial-gradient(circle, rgba(79,140,255,0.22) 0%, transparent 65%)' }} />
                <div className="aurora animate-aurora-b" style={{ width: '36vw', height: '36vw', bottom: '-12%', right: '18%', background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 65%)' }} />
                <div className="aurora animate-aurora-c" style={{ width: '30vw', height: '30vw', top: '30%', left: '-8%', background: 'radial-gradient(circle, rgba(34,211,238,0.14) 0%, transparent 65%)' }} />
                {stars.map((s) => (
                    <span
                        key={s.id}
                        className="absolute rounded-full bg-white animate-twinkle"
                        style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
                    />
                ))}
            </div>

            <div className="relative z-10 grid grid-cols-1 min-h-screen lg:grid-cols-[1.15fr_1fr]">

                {/* ════════════ COLUMNA IZQUIERDA — PANEL VISUAL ════════════ */}
                <div className="relative hidden lg:flex flex-col justify-between overflow-hidden p-12 xl:p-16">

                    {/* Imágenes con crossfade + Ken Burns */}
                    <AnimatePresence mode="popLayout">
                        <motion.div
                            key={current.id}
                            initial={{ opacity: 0, scale: 1.08 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute inset-0"
                        >
                            <motion.img
                                src={current.image}
                                alt={current.title}
                                initial={{ scale: 1 }}
                                animate={{ scale: 1.1 }}
                                transition={{ duration: SLIDE_MS / 1000 + 1.5, ease: 'linear' }}
                                className="h-full w-full object-cover"
                            />
                        </motion.div>
                    </AnimatePresence>

                    {/* Veladuras cinematográficas */}
                    <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(115deg, rgba(2,3,10,0.92) 0%, rgba(2,3,10,0.45) 45%, rgba(2,3,10,0.8) 100%)' }} />
                    <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(2,3,10,0.97) 0%, rgba(2,3,10,0.55) 30%, transparent 55%)' }} />
                    <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-overlay" style={{ background: 'linear-gradient(160deg, rgba(34,211,238,0.25) 0%, transparent 40%, rgba(139,92,246,0.25) 100%)' }} />

                    {/* Línea de escaneo */}
                    <div className="absolute left-0 right-0 h-px animate-scanline pointer-events-none" style={{ background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.6), transparent)', boxShadow: '0 0 20px rgba(34,211,238,0.5)' }} />

                    {/* Haz de energía en la unión con el formulario */}
                    <div className="absolute top-0 bottom-0 right-0 w-px pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, rgba(34,211,238,0.5) 30%, rgba(139,92,246,0.5) 70%, transparent)', boxShadow: '0 0 18px rgba(34,211,238,0.35)' }} />

                    {/* Logo superior */}
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 flex items-center gap-3"
                    >
                        <div className="relative w-11 h-11 rounded-2xl flex items-center justify-center overflow-hidden p-2" style={{ background: 'linear-gradient(135deg, #1E5FBF 0%, #22D3EE 100%)', boxShadow: '0 0 28px rgba(34,211,238,0.45)' }}>
                            <img src={logoSailia} alt="Sailia" className="w-full h-full object-contain" style={{ filter: 'brightness(0) invert(1)' }} />
                        </div>
                        <span className="font-display text-xl font-semibold tracking-tight">Sailia</span>
                    </motion.div>

                    {/* Contenido inferior: copy + stats + progreso */}
                    <div className="relative z-10 max-w-xl">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={current.id}
                                initial={{ opacity: 0, y: 28 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            >
                                {/* Tag con pulso */}
                                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel mb-7">
                                    <span className="relative flex w-2 h-2">
                                        <span className="absolute inset-0 rounded-full bg-neon-cyan animate-pulse-ring" />
                                        <span className="relative w-2 h-2 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 10px rgba(34,211,238,0.9)' }} />
                                    </span>
                                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-neon-cyan">{current.tag}</span>
                                </div>

                                <h1 className="font-display text-4xl xl:text-5xl font-bold leading-[1.08] tracking-tight mb-5">
                                    {current.title}
                                </h1>
                                <p className="text-ink-secondary text-lg leading-relaxed mb-10 max-w-lg">
                                    {current.description}
                                </p>

                                {/* Stat destacada */}
                                <div className="flex items-center gap-5 mb-12">
                                    <span className="font-display text-5xl font-bold text-gradient">{current.stat.value}</span>
                                    <span className="text-sm text-ink-tertiary leading-snug border-l border-white/15 pl-5">{current.stat.label}</span>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {/* Barras de progreso del carrusel */}
                        <div className="flex gap-2.5">
                            {slides.map((s, i) => (
                                <button
                                    key={s.id}
                                    onClick={() => setActiveSlide(i)}
                                    className="group relative h-1 flex-1 max-w-24 rounded-full overflow-hidden cursor-pointer"
                                    style={{ background: 'rgba(255,255,255,0.14)' }}
                                    aria-label={`Ir a slide ${i + 1}`}
                                >
                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: i === activeSlide ? `${progress}%` : i < activeSlide ? '100%' : '0%',
                                            background: 'linear-gradient(90deg, #22D3EE, #8B5CF6)',
                                            boxShadow: '0 0 10px rgba(34,211,238,0.6)',
                                        }}
                                    />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ════════════ COLUMNA DERECHA — FORMULARIO ════════════ */}
                <div className="relative flex items-center justify-center px-5 py-10 sm:px-10">

                    {/* Volver */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute top-6 left-6 sm:top-8 sm:left-10"
                    >
                        <Link
                            to="/"
                            className="group inline-flex items-center gap-2 text-sm text-ink-muted hover:text-neon-cyan transition-colors duration-300"
                        >
                            <span className="transition-transform duration-300 group-hover:-translate-x-1"><ArrowLeftIcon /></span>
                            Volver al inicio
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 32, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="relative w-full max-w-md"
                    >
                        {/* Tarjeta glass con borde de energía */}
                        <div className="relative glass-panel-strong rounded-[2rem] p-8 sm:p-10 overflow-hidden">
                            <span className="beam-border rounded-[2rem]" />
                            <span className="glass-gloss-top" />
                            <span className="glass-grain rounded-[2rem]" />

                            {/* Glow interno superior */}
                            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full pointer-events-none" style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.16) 0%, transparent 70%)', filter: 'blur(20px)' }} />

                            <div className="relative z-10">
                                {/* Logo móvil (solo visible cuando el panel visual está oculto) */}
                                <div className="flex lg:hidden items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden p-2" style={{ background: 'linear-gradient(135deg, #1E5FBF 0%, #22D3EE 100%)', boxShadow: '0 0 22px rgba(34,211,238,0.4)' }}>
                                        <img src={logoSailia} alt="Sailia" className="w-full h-full object-contain" style={{ filter: 'brightness(0) invert(1)' }} />
                                    </div>
                                    <span className="font-display text-lg font-semibold">Sailia</span>
                                </div>

                                {/* Encabezado */}
                                <div className="mb-9">
                                    <motion.h2
                                        initial={{ opacity: 0, y: 14 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.15, duration: 0.6 }}
                                        className="font-display text-3xl font-bold tracking-tight mb-2.5"
                                    >
                                        Accede al <span className="text-gradient">futuro</span>
                                    </motion.h2>
                                    <motion.p
                                        initial={{ opacity: 0, y: 14 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.22, duration: 0.6 }}
                                        className="text-ink-tertiary text-sm leading-relaxed"
                                    >
                                        Inicia sesión para comandar tu flota de empleados digitales.
                                    </motion.p>
                                </div>

                                {/* Formulario */}
                                <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>

                                    {/* Email */}
                                    <motion.div
                                        initial={{ opacity: 0, x: 18 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.28, duration: 0.5 }}
                                        className="flex flex-col gap-2"
                                    >
                                        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">
                                            Correo electrónico
                                        </label>
                                        <div className="relative group">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted group-focus-within:text-neon-cyan transition-colors duration-300 pointer-events-none">
                                                <MailIcon />
                                            </span>
                                            <input
                                                id="email"
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="tu@empresa.com"
                                                className="input-neon rounded-xl pl-11 pr-4 py-3.5 text-sm"
                                            />
                                        </div>
                                    </motion.div>

                                    {/* Password */}
                                    <motion.div
                                        initial={{ opacity: 0, x: 18 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.34, duration: 0.5 }}
                                        className="flex flex-col gap-2"
                                    >
                                        <div className="flex justify-between items-center ml-1">
                                            <label htmlFor="password" className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary">
                                                Contraseña
                                            </label>
                                            <a href="#" className="text-xs font-medium text-neon-cyan/80 hover:text-neon-cyan transition-colors duration-200">
                                                ¿La olvidaste?
                                            </a>
                                        </div>
                                        <div className="relative group">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted group-focus-within:text-neon-cyan transition-colors duration-300 pointer-events-none">
                                                <LockIcon />
                                            </span>
                                            <input
                                                id="password"
                                                type={showPassword ? 'text' : 'password'}
                                                required
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="••••••••"
                                                className="input-neon rounded-xl pl-11 pr-12 py-3.5 text-sm"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink transition-colors duration-200 cursor-pointer"
                                                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                                            >
                                                <EyeIcon off={showPassword} />
                                            </button>
                                        </div>
                                    </motion.div>

                                    {/* Recordarme */}
                                    <motion.label
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.4 }}
                                        className="flex items-center gap-3 ml-1 cursor-pointer select-none group w-fit"
                                    >
                                        <input type="checkbox" className="checkbox-neon" defaultChecked />
                                        <span className="text-sm text-ink-tertiary group-hover:text-ink-secondary transition-colors">Mantener sesión iniciada</span>
                                    </motion.label>

                                    {/* Botón submit */}
                                    <motion.button
                                        initial={{ opacity: 0, y: 14 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.46, duration: 0.5 }}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        className="relative mt-2 w-full rounded-xl px-5 py-4 overflow-hidden cursor-pointer group"
                                        style={{
                                            background: 'linear-gradient(100deg, #1E5FBF 0%, #22D3EE 55%, #8B5CF6 115%)',
                                            boxShadow: '0 0 30px rgba(34,211,238,0.30), 0 8px 24px rgba(2,3,10,0.5)',
                                        }}
                                    >
                                        <span className="glass-shimmer" />
                                        <span className="relative z-10 flex items-center justify-center gap-2.5 text-sm font-bold tracking-wide text-white">
                                            Entrar a mi cuenta
                                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1">
                                                <path d="M5 12h14" />
                                                <path d="m12 5 7 7-7 7" />
                                            </svg>
                                        </span>
                                    </motion.button>
                                </form>

                                {/* Divider */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.52 }}
                                    className="flex items-center gap-4 my-7"
                                >
                                    <span className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(148,178,255,0.22))' }} />
                                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ink-muted">o continúa con</span>
                                    <span className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(148,178,255,0.22), transparent)' }} />
                                </motion.div>

                                {/* Sociales */}
                                <motion.div
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.58, duration: 0.5 }}
                                    className="grid grid-cols-2 gap-3"
                                >
                                    {[
                                        { name: 'Google', icon: <GoogleIcon /> },
                                        { name: 'Microsoft', icon: <MicrosoftIcon /> },
                                    ].map((provider) => (
                                        <button
                                            key={provider.name}
                                            type="button"
                                            className="flex items-center justify-center gap-2.5 rounded-xl py-3 text-sm font-medium text-ink-secondary hover:text-ink cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(148,178,255,0.16)' }}
                                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(34,211,238,0.5)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(34,211,238,0.12)'; }}
                                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(148,178,255,0.16)'; e.currentTarget.style.boxShadow = 'none'; }}
                                        >
                                            {provider.icon}
                                            {provider.name}
                                        </button>
                                    ))}
                                </motion.div>

                                {/* Registro */}
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.64 }}
                                    className="mt-8 text-center text-sm text-ink-muted"
                                >
                                    ¿Aún no tienes cuenta?{' '}
                                    <Link to="/#precios" className="font-semibold text-neon-cyan hover:text-white transition-colors duration-200">
                                        Empieza gratis
                                    </Link>
                                </motion.p>
                            </div>
                        </div>

                        {/* Sello de seguridad */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.75 }}
                            className="flex items-center justify-center gap-2 mt-6 text-xs text-ink-muted"
                        >
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-3.6 8-10V5.5L12 2 4 5.5V12c0 6.4 8 10 8 10Z" />
                                <path d="m8.5 11.5 2.5 2.5 4.5-4.5" />
                            </svg>
                            Conexión cifrada de extremo a extremo · SOC 2
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
