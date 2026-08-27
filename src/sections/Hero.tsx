import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Message } from '../types';

type Platform = 'whatsapp' | 'instagram';

interface HeroProps {
    onOpenModal: () => void;
}

const scenarios: {
    id: string;
    businessName: string;
    platform: Platform;
    script: Message[];
}[] = [
        {
            id: 'tourism-sea',
            businessName: 'Agencia de Charters',
            platform: 'instagram',
            script: [
                { id: 1, role: 'user', text: '¡Hola! Busco alquilar el Lagoon 37 para este sábado. Somos 4.', delay: 1000 },
                { id: 2, role: 'assistant', text: '¡Hola! Claro. El Lagoon 37 está disponible. Para 4 personas, la tarifa es de $1,150 por el día completo.', delay: 2500 },
                { id: 3, role: 'user', text: '¡Perfecto! ¿Cómo reservo?', delay: 1500 },
                { id: 4, role: 'assistant', text: 'Te he generado un link de pago seguro. Soy Sailia, tu asistente 24/7. ¿Listo para zarpar?', delay: 2000 },
            ]
        },
        {
            id: 'health-dental',
            businessName: 'Clínica Odontológica',
            platform: 'whatsapp',
            script: [
                { id: 1, role: 'user', text: 'Buenos días, necesito agendar una limpieza dental para el jueves.', delay: 1000 },
                { id: 2, role: 'assistant', text: '¡Hola! Para el jueves tengo espacio a las 3:00 PM o a las 5:00 PM con la Dra. Ramírez. ¿Cuál prefieres?', delay: 2500 },
                { id: 3, role: 'user', text: 'A las 5:00 PM me queda perfecto.', delay: 1500 },
                { id: 4, role: 'assistant', text: '¡Cita confirmada! Te enviaré un recordatorio 24 horas antes. Soy Sailia, tu asistente virtual.', delay: 2000 },
            ]
        },
        {
            id: 'tourism-hotel',
            businessName: 'Reserva en Hotel',
            platform: 'whatsapp',
            script: [
                { id: 1, role: 'user', text: 'Hola, busco una habitación doble para este fin de semana.', delay: 1000 },
                { id: 2, role: 'assistant', text: '¡Hola! Sí, tenemos disponibilidad en la suite con vista al mar. $150 la noche con desayuno incluido.', delay: 2500 },
                { id: 3, role: 'user', text: 'Excelente, la tomo.', delay: 1500 },
                { id: 4, role: 'assistant', text: 'Perfecto. Te acabo de enviar el enlace para confirmar tu reserva. ¡Te esperamos!', delay: 2000 },
            ]
        }
    ];

const integrations = [
    'WhatsApp Business', 'Instagram', 'Shopify', 'HubSpot', 'Salesforce',
    'Google Calendar', 'Stripe', 'Zapier', 'Slack', 'Mercado Pago',
];

const ChatBubbleIcon = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.1-3.4A7.96 7.96 0 0 1 4 12Z" strokeLinejoin="round" />
    </svg>
);

const CameraIcon = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="6.5" width="18" height="13" rx="3" />
        <circle cx="12" cy="13" r="3.4" />
        <path d="M8.5 6.5 10 4h4l1.5 2.5" strokeLinejoin="round" />
    </svg>
);

const DoubleCheck = ({ color = '#53BDEB' }: { color?: string }) => (
    <svg viewBox="0 0 18 12" width="15" height="10" fill="none" stroke={color} strokeWidth="1.6">
        <path d="M1 6.5 4 9.5 9 3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.5 6.5 9.5 9.5 16 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const ease = [0.22, 1, 0.36, 1] as const;

export const Hero = ({ onOpenModal }: HeroProps) => {
    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const activeScenario = scenarios[currentScenarioIndex];
    const isWhatsapp = activeScenario.platform === 'whatsapp';

    /* ── Parallax del teléfono con el mouse ── */
    const phoneRef = useRef<HTMLDivElement>(null);
    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
    const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

    const handleMouseMove = (e: React.MouseEvent) => {
        const rect = phoneRef.current?.getBoundingClientRect();
        if (!rect) return;
        mx.set((e.clientX - rect.left) / rect.width - 0.5);
        my.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const handleMouseLeave = () => { mx.set(0); my.set(0); };

    /* ── Motor de la conversación simulada ── */
    useEffect(() => {
        const currentScript = activeScenario.script;

        if (currentStep >= currentScript.length) {
            const resetTimeout = setTimeout(() => {
                setVisibleMessages([]);
                setTimeout(() => {
                    setCurrentScenarioIndex((prev) => (prev + 1) % scenarios.length);
                    setCurrentStep(0);
                }, 500);
            }, 4000);
            return () => clearTimeout(resetTimeout);
        }

        const nextMessage = currentScript[currentStep];

        if (nextMessage.role === 'assistant') {
            const typingTimeout = setTimeout(() => setIsTyping(true), 500);
            const messageTimeout = setTimeout(() => {
                setIsTyping(false);
                setVisibleMessages((prev) => [...prev, nextMessage]);
                setCurrentStep((prev) => prev + 1);
            }, nextMessage.delay);

            return () => {
                clearTimeout(typingTimeout);
                clearTimeout(messageTimeout);
            };
        } else {
            const messageTimeout = setTimeout(() => {
                setVisibleMessages((prev) => [...prev, nextMessage]);
                setCurrentStep((prev) => prev + 1);
            }, nextMessage.delay);
            return () => clearTimeout(messageTimeout);
        }
    }, [currentStep, currentScenarioIndex, activeScenario]);

    const platformTokens = isWhatsapp
        ? {
            headerGradient: 'linear-gradient(135deg, #0B3D2E 0%, #128C5E 60%, #25D366 130%)',
            statusColor: '#25D366',
            statusText: 'En línea',
            sentBubble: 'linear-gradient(135deg, rgba(18,140,94,0.35) 0%, rgba(37,211,102,0.22) 100%)',
            sentBorder: 'rgba(37,211,102,0.35)',
            sentText: '#D8FFE9',
            icon: <ChatBubbleIcon />,
            dotColor: '#25D366',
        }
        : {
            headerGradient: 'linear-gradient(135deg, #4C1D95 0%, #C13584 55%, #F59E0B 130%)',
            statusColor: '#F0ABFC',
            statusText: 'Activo ahora',
            sentBubble: 'linear-gradient(135deg, rgba(139,92,246,0.35) 0%, rgba(217,70,239,0.25) 100%)',
            sentBorder: 'rgba(139,92,246,0.4)',
            sentText: '#F3E8FF',
            icon: <CameraIcon />,
            dotColor: '#D946EF',
        };

    return (
        <section className="relative w-full min-h-screen text-ink flex flex-col items-center justify-center pt-32 pb-16 px-4 md:px-8 overflow-hidden">

            {/* Línea de escaneo ambiental */}
            <div
                className="absolute left-0 right-0 h-px animate-scanline pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(34,211,238,0.35), transparent)', boxShadow: '0 0 16px rgba(34,211,238,0.3)' }}
            />

            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-12 items-center relative" style={{ zIndex: 1 }}>

                {/* ══ COLUMNA IZQUIERDA: Copywriting ══ */}

                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.3, ease }}
                    className="relative flex justify-center order-2"
                    style={{ perspective: 1200 }}
                >
                    {/* Glow detrás del teléfono */}
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[115%] h-[105%] rounded-full pointer-events-none animate-pulse-glow"
                        style={{ background: 'radial-gradient(ellipse, rgba(34,211,238,0.16) 0%, rgba(139,92,246,0.10) 45%, transparent 70%)', filter: 'blur(30px)' }}
                    />

                    {/* TELÉFONO */}
                    <motion.div
                        ref={phoneRef}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                        className="relative w-full max-w-[400px]"
                    >
                        {/* Chips flotantes — fuera del teléfono en desktop */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.1, duration: 0.7, ease }}
                            className="hidden md:block absolute -left-36 top-14 z-20 animate-float-y"
                        >
                            <div className="glass-panel-strong rounded-2xl px-4 py-3 flex items-center gap-3 whitespace-nowrap">
                                <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(34,211,238,0.14)', border: '1px solid rgba(34,211,238,0.35)' }}>
                                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 17l6-6 4 4 8-8" />
                                        <path d="M15 7h6v6" />
                                    </svg>
                                </span>
                                <div>
                                    <p className="text-sm font-bold text-ink leading-none">+35%</p>
                                    <p className="text-[11px] text-ink-muted mt-1">ventas cerradas</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.3, duration: 0.7, ease }}
                            className="hidden md:block absolute -right-32 bottom-20 z-20 animate-float-y-slow"
                        >
                            <div className="glass-panel-strong rounded-2xl px-4 py-3 flex items-center gap-3 whitespace-nowrap">
                                <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(139,92,246,0.14)', border: '1px solid rgba(139,92,246,0.4)' }}>
                                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="9" />
                                        <path d="M12 7v5l3 3" />
                                    </svg>
                                </span>
                                <div>
                                    <p className="text-sm font-bold text-ink leading-none">24/7</p>
                                    <p className="text-[11px] text-ink-muted mt-1">siempre activo</p>
                                </div>
                            </div>
                        </motion.div>

                        <div className="glass-panel-strong relative w-full h-[480px] rounded-[2.5rem] p-4 md:p-5 flex flex-col overflow-hidden">
                            <span className="neon-edge rounded-[2.5rem]" />
                            <span className="glass-gloss-top" />
                            <span className="glass-grain rounded-[2.5rem]" />

                            {/* Notch */}
                            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 rounded-full bg-void/80 border border-white/10 z-20" />

                            {/* Cabecera del chat */}
                            <div className="flex items-center gap-3 border-b border-white/8 pb-4 pt-6 mb-4 shrink-0 relative z-10">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={`${activeScenario.id}-avatar`}
                                        initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
                                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                        exit={{ opacity: 0, scale: 0.8, rotate: 12 }}
                                        transition={{ duration: 0.35 }}
                                        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shrink-0"
                                        style={{ background: platformTokens.headerGradient, boxShadow: '0 0 18px rgba(34,211,238,0.25)' }}
                                    >
                                        {platformTokens.icon}
                                    </motion.div>
                                </AnimatePresence>
                                <div className="flex flex-col">
                                    <AnimatePresence mode="wait">
                                        <motion.h2
                                            key={activeScenario.id}
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="text-sm font-semibold text-ink tracking-wide"
                                        >
                                            Sailia AI · {activeScenario.businessName}
                                        </motion.h2>
                                    </AnimatePresence>
                                    <AnimatePresence mode="wait">
                                        <motion.p
                                            key={`${activeScenario.id}-status`}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="text-xs font-medium flex items-center gap-1.5"
                                            style={{ color: platformTokens.statusColor }}
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: platformTokens.statusColor, boxShadow: `0 0 8px ${platformTokens.statusColor}` }} />
                                            {platformTokens.statusText}
                                        </motion.p>
                                    </AnimatePresence>
                                </div>
                                <span
                                    className="ml-auto text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full text-ink-tertiary"
                                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(148,178,255,0.18)' }}
                                >
                                    {isWhatsapp ? 'WhatsApp' : 'Instagram'}
                                </span>
                            </div>

                            {/* Zona de mensajes */}
                            <div className="relative z-10 flex flex-col gap-2.5 justify-end overflow-hidden flex-1 pb-3 message-edge-fade-top">
                                <AnimatePresence mode="popLayout" initial={false}>
                                    {visibleMessages.map((msg, i) => {
                                        const isAssistant = msg.role === 'assistant';
                                        const mm = 41 + i;
                                        const timeLabel = mm < 60 ? `9:${String(mm).padStart(2, '0')}` : `10:${String(mm - 60).padStart(2, '0')}`;
                                        return (
                                            <motion.div
                                                key={`${currentScenarioIndex}-${msg.id}`}
                                                layout
                                                initial={{ opacity: 0, y: 10, x: isAssistant ? -14 : 14, scale: 0.94 }}
                                                animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.2 } }}
                                                transition={{
                                                    layout: { type: 'spring', stiffness: 280, damping: 26, mass: 0.7 },
                                                    duration: 0.45,
                                                    ease,
                                                }}
                                                className={`flex w-full flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                                            >
                                                <div
                                                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-normal ${isAssistant ? 'text-ink rounded-tl-none' : 'rounded-tr-none'}`}
                                                    style={isAssistant ? {
                                                        background: 'rgba(255,255,255,0.07)',
                                                        backdropFilter: 'blur(8px)',
                                                        border: '1px solid rgba(148,178,255,0.16)',
                                                    } : {
                                                        background: platformTokens.sentBubble,
                                                        border: `1px solid ${platformTokens.sentBorder}`,
                                                        color: platformTokens.sentText,
                                                    }}
                                                >
                                                    {msg.text}
                                                </div>
                                                <div className="flex items-center gap-1 mt-1 mr-1 select-none">
                                                    <span className="text-[10px] text-ink-muted font-medium">{timeLabel}</span>
                                                    {!isAssistant && isWhatsapp && <DoubleCheck color="#53BDEB" />}
                                                </div>
                                            </motion.div>
                                        );
                                    })}

                                    {/* Typing indicator */}
                                    {isTyping && (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, y: 10, x: -14, scale: 0.9 }}
                                            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
                                            transition={{
                                                layout: { type: 'spring', stiffness: 280, damping: 26, mass: 0.7 },
                                                duration: 0.35,
                                                ease,
                                            }}
                                            className="flex w-full justify-start"
                                        >
                                            <div
                                                className="rounded-2xl rounded-tl-none px-4 py-3 flex gap-1.5 items-center"
                                                style={{
                                                    background: 'rgba(255,255,255,0.07)',
                                                    backdropFilter: 'blur(8px)',
                                                    border: '1px solid rgba(148,178,255,0.16)',
                                                }}
                                            >
                                                <span className="typing-dot w-2 h-2 rounded-full" style={{ animationDelay: '0ms', background: platformTokens.dotColor, boxShadow: `0 0 8px ${platformTokens.dotColor}` }}></span>
                                                <span className="typing-dot w-2 h-2 rounded-full" style={{ animationDelay: '0.2s', background: platformTokens.dotColor, boxShadow: `0 0 8px ${platformTokens.dotColor}` }}></span>
                                                <span className="typing-dot w-2 h-2 rounded-full" style={{ animationDelay: '0.4s', background: platformTokens.dotColor, boxShadow: `0 0 8px ${platformTokens.dotColor}` }}></span>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Barra de input decorativa */}
                            <div className="relative z-10 shrink-0 flex items-center gap-2.5 pt-2">
                                <div className="flex-1 rounded-full px-4 py-2.5 text-xs text-ink-muted" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(148,178,255,0.14)' }}>
                                    Escribe un mensaje…
                                </div>
                                <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #1E5FBF, #22D3EE)', boxShadow: '0 0 16px rgba(34,211,238,0.4)' }}>
                                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m22 2-7 20-4-9-9-4 20-7Z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* ══ COLUMNA DERECHA: Teléfono con chat en vivo ══ */}
                <div className="flex flex-col text-center lg:text-left items-center lg:items-start order-2">

                    {/* Badge con haz de energía */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease }}
                        className="relative inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel mb-8 overflow-hidden"
                    >
                        <span className="beam-border rounded-full" />
                        <span className="relative flex w-2 h-2">
                            <span className="absolute inset-0 rounded-full bg-neon-cyan animate-pulse-ring" />
                            <span className="relative w-2 h-2 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 10px rgba(34,211,238,0.9)' }} />
                        </span>
                        <span className="text-xs font-semibold tracking-[0.14em] uppercase text-ink-secondary">
                            Sailia 2.0 · IA Generativa
                        </span>
                    </motion.div>

                    {/* Titular gigante */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease }}
                        className="font-display text-5xl md:text-6xl xl:text-[5.2rem] font-bold tracking-tight leading-[1.02] mb-7"
                    >
                        Tu mejor{' '}
                        <span className="relative inline-block text-gradient">
                            vendedor
                            {/* Subrayado de energía */}
                            <motion.span
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.9, delay: 0.9, ease }}
                                className="absolute -bottom-2 left-0 right-0 h-[3px] origin-left rounded-full"
                                style={{ background: 'linear-gradient(90deg, #22D3EE, #8B5CF6)', boxShadow: '0 0 14px rgba(34,211,238,0.6)' }}
                            />
                        </span>
                        <br />
                        no duerme<span className="text-neon-cyan">.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.25, ease }}
                        className="text-lg md:text-xl text-ink-secondary font-normal max-w-xl leading-relaxed mb-10"
                    >
                        Sailia atiende, cotiza y genera reservas automáticas desde WhatsApp e Instagram las 24 horas del día. Un empleado digital que cierra ventas mientras tu equipo descansa.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.4, ease }}
                        className="flex flex-col sm:flex-row items-center gap-4 mb-12"
                    >
                        <button
                            className="group relative w-full sm:w-auto font-semibold px-8 py-4 rounded-full overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.04] active:scale-[0.97]"
                            style={{
                                background: 'linear-gradient(100deg, #1E5FBF 0%, #22D3EE 60%, #8B5CF6 130%)',
                                boxShadow: '0 0 36px rgba(34,211,238,0.35), 0 10px 30px rgba(2,3,10,0.6)',
                            }}
                            onClick={onOpenModal}
                        >
                            <span className="glass-shimmer" />
                            <span className="relative z-10 flex items-center justify-center gap-2.5 text-white text-base">
                                Obtener empleado digital
                                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1.5">
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </span>
                        </button>

                        <a
                            href="#soluciones"
                            className="group relative w-full sm:w-auto font-medium px-8 py-4 rounded-full glass-panel text-ink-secondary hover:text-ink transition-all duration-300 hover:-translate-y-0.5 text-center"
                        >
                            <span className="flex items-center justify-center gap-2.5">
                                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" className="text-neon-cyan">
                                    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
                                </svg>
                                Ver cómo funciona
                            </span>
                        </a>
                    </motion.div>

                    {/* Métricas sociales */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                        className="flex items-center gap-8 md:gap-10"
                    >
                        {[
                            { value: '+500', label: 'empresas activas' },
                            { value: '2M+', label: 'conversaciones' },
                            { value: '99.9%', label: 'uptime' },
                        ].map((stat, i) => (
                            <div key={stat.label} className={`flex flex-col ${i > 0 ? 'border-l border-white/10 pl-8 md:pl-10' : ''}`}>
                                <span className="font-display text-2xl md:text-3xl font-bold text-gradient">{stat.value}</span>
                                <span className="text-xs text-ink-muted mt-1 tracking-wide">{stat.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </div>

            </div>

            {/* ══ MARQUEE DE INTEGRACIONES ══ */}
            <motion.div
                id="integraciones"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.9 }}
                className="relative w-full max-w-6xl mx-auto mt-20"
                style={{ zIndex: 1 }}
            >
                <p className="text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-muted mb-6">
                    Se conecta con tu ecosistema
                </p>
                <div className="fade-x overflow-hidden">
                    <div className="flex w-max animate-marquee gap-4">
                        {[...integrations, ...integrations].map((name, i) => (
                            <div
                                key={`${name}-${i}`}
                                className="flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-panel whitespace-nowrap"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px rgba(34,211,238,0.8)' }} />
                                <span className="text-sm font-medium text-ink-tertiary">{name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};
