import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { Message } from '../types';
import { useLanguage } from '../context/LanguageContext';

type Platform = 'whatsapp' | 'instagram';

interface HeroProps {
    onOpenModal: () => void;
}

type Scenario = {
    id: string;
    businessName: string;
    platform: Platform;
    script: Message[];
};

const content: Record<'es' | 'en', {
    badge: string;
    headlinePre: string;
    headlineHighlight: string;
    headlinePost: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    chipResponseTime: { value: string; label: string };
    chipAlwaysOn: { value: string; label: string };
    stats: { value: string; label: string }[];
    onlineStatus: string;
    activeNowStatus: string;
    inputPlaceholder: string;
    marqueeTitle: string;
    integrations: string[];
    scenarios: Scenario[];
}> = {
    es: {
        badge: 'Sailia 2.0 · IA Generativa',
        headlinePre: 'Tu mejor',
        headlineHighlight: 'vendedor',
        headlinePost: 'no duerme',
        subtitle: 'Sailia atiende y cotiza automáticamente por WhatsApp las 24 horas del día. Un empleado digital que responde y calcula el precio exacto mientras tu equipo descansa.',
        ctaPrimary: 'Obtener empleado digital',
        ctaSecondary: 'Ver cómo funciona',
        chipResponseTime: { value: '~5s', label: 'tiempo de respuesta' },
        chipAlwaysOn: { value: '24/7', label: 'siempre activo' },
        stats: [
            { value: '24/7', label: 'atención automática' },
            { value: '~5s', label: 'tiempo de respuesta' },
        ],
        onlineStatus: 'En línea',
        activeNowStatus: 'Activo ahora',
        inputPlaceholder: 'Escribe un mensaje…',
        marqueeTitle: 'Hoy en WhatsApp. Más canales en camino',
        integrations: ['WhatsApp Business', 'Instagram · próximamente', 'Facebook Messenger · próximamente', 'Chat web · próximamente'],
        scenarios: [
            {
                id: 'tourism-sea',
                businessName: 'Agencia de Charters',
                platform: 'whatsapp',
                script: [
                    { id: 1, role: 'user', text: '¡Hola! Busco alquilar el Lagoon 37 para este sábado. Somos 4.', delay: 1000 },
                    { id: 2, role: 'assistant', text: '¡Hola! Claro. El Lagoon 37 está disponible. Para 4 personas, la tarifa es de $1,150 por el día completo.', delay: 2500 },
                    { id: 3, role: 'user', text: '¡Perfecto! ¿Cómo reservo?', delay: 1500 },
                    { id: 4, role: 'assistant', text: '¡Anotado! Te escribo en unos minutos para confirmar el pago y los detalles. Soy Sailia, tu asistente 24/7.', delay: 2000 },
                ]
            },
            {
                id: 'tourism-kids',
                businessName: 'Charter en Cartagena',
                platform: 'whatsapp',
                script: [
                    { id: 1, role: 'user', text: 'Necesito cotizar para 6 adultos y 2 niños de 5 y 12 años, 2 días, servicio privado.', delay: 1000 },
                    { id: 2, role: 'assistant', text: 'Con gusto. El de 5 años no paga, el de 12 va a tarifa completa. Para 6 adultos + 1 niño de tarifa completa, 2 días en privado, el total es $2,480.', delay: 2600 },
                    { id: 3, role: 'user', text: 'Perfecto, así lo dejamos.', delay: 1500 },
                    { id: 4, role: 'assistant', text: 'Excelente, quedas registrado. Te contacto para coordinar el pago y la salida.', delay: 2000 },
                ]
            },
            {
                id: 'tourism-shared',
                businessName: 'Operador Náutico',
                platform: 'whatsapp',
                script: [
                    { id: 1, role: 'user', text: 'Somos solo 2 personas, ¿tienen algo compartido más económico?', delay: 1000 },
                    { id: 2, role: 'assistant', text: 'Sí, tenemos cupo compartido en el Lagoon 37 por $210 por persona, día completo.', delay: 2400 },
                    { id: 3, role: 'user', text: 'Nos sirve, ¿cómo seguimos?', delay: 1500 },
                    { id: 4, role: 'assistant', text: 'Genial, te aparto el cupo y te escribo en breve para confirmar el pago.', delay: 2000 },
                ]
            }
        ],
    },
    en: {
        badge: 'Sailia 2.0 · Generative AI',
        headlinePre: 'Your best',
        headlineHighlight: 'salesperson',
        headlinePost: 'never sleeps',
        subtitle: 'Sailia answers and quotes automatically on WhatsApp, 24 hours a day. A digital employee that responds and calculates the exact price while your team rests.',
        ctaPrimary: 'Get your digital employee',
        ctaSecondary: 'See how it works',
        chipResponseTime: { value: '~5s', label: 'response time' },
        chipAlwaysOn: { value: '24/7', label: 'always active' },
        stats: [
            { value: '24/7', label: 'automated support' },
            { value: '~5s', label: 'response time' },
        ],
        onlineStatus: 'Online',
        activeNowStatus: 'Active now',
        inputPlaceholder: 'Type a message…',
        marqueeTitle: 'Live on WhatsApp today. More channels on the way',
        integrations: ['WhatsApp Business', 'Instagram · coming soon', 'Facebook Messenger · coming soon', 'Web chat · coming soon'],
        scenarios: [
            {
                id: 'tourism-sea',
                businessName: 'Charter Agency',
                platform: 'whatsapp',
                script: [
                    { id: 1, role: 'user', text: "Hi! I'm looking to rent the Lagoon 37 for this Saturday. We're 4 people.", delay: 1000 },
                    { id: 2, role: 'assistant', text: 'Hi! Sure, the Lagoon 37 is available. For 4 people, the rate is $1,150 for the full day.', delay: 2500 },
                    { id: 3, role: 'user', text: 'Perfect! How do I book it?', delay: 1500 },
                    { id: 4, role: 'assistant', text: "Got it! I'll message you shortly to confirm payment and details. I'm Sailia, your 24/7 assistant.", delay: 2000 },
                ]
            },
            {
                id: 'tourism-kids',
                businessName: 'Charter in Cartagena',
                platform: 'whatsapp',
                script: [
                    { id: 1, role: 'user', text: 'I need a quote for 6 adults and 2 kids, ages 5 and 12, 2 days, private service.', delay: 1000 },
                    { id: 2, role: 'assistant', text: 'Happy to help. The 5-year-old rides free, the 12-year-old pays full rate. For 6 adults + 1 full-rate child, 2 days private, the total is $2,480.', delay: 2600 },
                    { id: 3, role: 'user', text: "Perfect, let's go with that.", delay: 1500 },
                    { id: 4, role: 'assistant', text: "Great, you're booked in. I'll reach out to coordinate payment and departure.", delay: 2000 },
                ]
            },
            {
                id: 'tourism-shared',
                businessName: 'Boat Operator',
                platform: 'whatsapp',
                script: [
                    { id: 1, role: 'user', text: "It's just the 2 of us, do you have something shared that's cheaper?", delay: 1000 },
                    { id: 2, role: 'assistant', text: 'Yes, we have a shared spot on the Lagoon 37 for $210 per person, full day.', delay: 2400 },
                    { id: 3, role: 'user', text: 'Works for us, how do we proceed?', delay: 1500 },
                    { id: 4, role: 'assistant', text: "Great, I'll hold your spot and message you shortly to confirm payment.", delay: 2000 },
                ]
            }
        ],
    },
};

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
    const { lang } = useLanguage();
    const t = content[lang];
    const scenarios = t.scenarios;

    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    /* Invalida cualquier timer del motor de conversación que quede vivo de
       antes del cambio de idioma. No basta con el cleanup del efecto de
       abajo: si el cambio de idioma llega mientras un timeout de ese efecto
       está en vuelo, no siempre alcanza a cancelarse a tiempo, y un mensaje
       del idioma viejo se cuela después del reinicio. */
    const langGenerationRef = useRef(0);

    /* El cambio de idioma reinicia la conversación simulada al primer guion */
    useEffect(() => {
        langGenerationRef.current += 1;
        setCurrentScenarioIndex(0);
        setVisibleMessages([]);
        setCurrentStep(0);
        setIsTyping(false);
    }, [lang]);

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

    /* ── Motor de la conversación simulada ──
       Todos los timeouts (incluido el anidado dentro del de "avanzar de
       escenario") se registran y se cancelan juntos en el cleanup, y además
       cada uno se re-valida contra langGenerationRef antes de aplicarse.
       Ninguna de las dos guardas sola alcanza: el cleanup no siempre corre
       a tiempo cuando el cambio de idioma llega con un timeout en vuelo. */
    useEffect(() => {
        const myGeneration = langGenerationRef.current;
        let cancelled = false;
        const pending: ReturnType<typeof setTimeout>[] = [];
        const schedule = (fn: () => void, ms?: number) => {
            const id = setTimeout(() => {
                if (!cancelled && langGenerationRef.current === myGeneration) fn();
            }, ms);
            pending.push(id);
        };

        const currentScript = activeScenario.script;

        if (currentStep >= currentScript.length) {
            schedule(() => {
                setVisibleMessages([]);
                schedule(() => {
                    setCurrentScenarioIndex((prev) => (prev + 1) % scenarios.length);
                    setCurrentStep(0);
                }, 500);
            }, 4000);
        } else {
            const nextMessage = currentScript[currentStep];
            if (nextMessage.role === 'assistant') {
                schedule(() => setIsTyping(true), 500);
                schedule(() => {
                    setIsTyping(false);
                    setVisibleMessages((prev) => [...prev, nextMessage]);
                    setCurrentStep((prev) => prev + 1);
                }, nextMessage.delay);
            } else {
                schedule(() => {
                    setVisibleMessages((prev) => [...prev, nextMessage]);
                    setCurrentStep((prev) => prev + 1);
                }, nextMessage.delay);
            }
        }

        return () => {
            cancelled = true;
            pending.forEach(clearTimeout);
        };
        // activeScenario/scenarios se leen del closure a propósito: no deben
        // disparar este efecto por sí solos (cambian de referencia al cambiar
        // de idioma), o corre dos veces con currentStep desfasado y mezcla
        // mensajes de ambos idiomas. El efecto de arriba ya resetea
        // currentStep/currentScenarioIndex cuando cambia el idioma.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentStep, currentScenarioIndex]);

    const platformTokens = isWhatsapp
        ? {
            headerGradient: 'linear-gradient(135deg, #0B3D2E 0%, #128C5E 60%, #25D366 130%)',
            statusColor: '#25D366',
            statusText: t.onlineStatus,
            sentBubble: 'linear-gradient(135deg, rgba(18,140,94,0.35) 0%, rgba(37,211,102,0.22) 100%)',
            sentBorder: 'rgba(37,211,102,0.35)',
            sentText: '#D8FFE9',
            icon: <ChatBubbleIcon />,
            dotColor: '#25D366',
        }
        : {
            headerGradient: 'linear-gradient(135deg, #4C1D95 0%, #C13584 55%, #F59E0B 130%)',
            statusColor: '#F0ABFC',
            statusText: t.activeNowStatus,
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
                                    <p className="text-sm font-bold text-ink leading-none">{t.chipResponseTime.value}</p>
                                    <p className="text-[11px] text-ink-muted mt-1">{t.chipResponseTime.label}</p>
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
                                    <p className="text-sm font-bold text-ink leading-none">{t.chipAlwaysOn.value}</p>
                                    <p className="text-[11px] text-ink-muted mt-1">{t.chipAlwaysOn.label}</p>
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
                                    {t.inputPlaceholder}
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
                            {t.badge}
                        </span>
                    </motion.div>

                    {/* Titular gigante */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1, ease }}
                        className="font-display text-5xl md:text-6xl xl:text-[5.2rem] font-bold tracking-tight leading-[1.02] mb-7"
                    >
                        {t.headlinePre}{' '}
                        <span className="relative inline-block text-gradient">
                            {t.headlineHighlight}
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
                        {t.headlinePost}<span className="text-neon-cyan">.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.25, ease }}
                        className="text-lg md:text-xl text-ink-secondary font-normal max-w-xl leading-relaxed mb-10"
                    >
                        {t.subtitle}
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
                                {t.ctaPrimary}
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
                                {t.ctaSecondary}
                            </span>
                        </a>
                    </motion.div>

                    {/* Lo que ya hace hoy, sin cifras infladas */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.55 }}
                        className="flex items-center gap-8 md:gap-10"
                    >
                        {t.stats.map((stat, i) => (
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
                    {t.marqueeTitle}
                </p>
                <div className="fade-x overflow-hidden">
                    <div className="flex w-max animate-marquee gap-4">
                        {[...t.integrations, ...t.integrations].map((name, i) => (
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
