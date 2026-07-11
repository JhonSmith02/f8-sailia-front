import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Message } from '../types';

type Platform = 'whatsapp' | 'instagram';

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

export const Hero = () => {
    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const activeScenario = scenarios[currentScenarioIndex];
    const isWhatsapp = activeScenario.platform === 'whatsapp';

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
              headerGradient: 'linear-gradient(135deg, #1F6B4C 0%, #25D366 100%)',
              statusColor: '#1F8A56',
              statusText: 'En línea',
              sentBubble: 'linear-gradient(135deg, #E3F6E8 0%, #CFEFD8 100%)',
              sentBorder: 'rgba(150, 175, 200, 0.35)',
              sentText: '#0F3B24',
              icon: <ChatBubbleIcon />,
              dotColor: '#1F8A56',
          }
        : {
              headerGradient: 'linear-gradient(135deg, #6C3BB5 0%, #C13584 55%, #E39A4D 100%)',
              statusColor: '#B4497A',
              statusText: 'Activo ahora',
              sentBubble: 'linear-gradient(135deg, #6C3BB5 0%, #C13584 60%, #E39A4D 100%)',
              sentBorder: 'rgba(150, 175, 200, 0.35)',
              sentText: '#FBFBFB',
              icon: <CameraIcon />,
              dotColor: '#B4497A',
          };

    return (
        <section
            className="relative w-full min-h-screen text-ink flex items-center justify-center py-24 px-4 md:px-8 overflow-hidden"
        >
            {/* Orbes líquidos locales del Hero — z-index:0 para visibilidad */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <div
                    className="glass-orb animate-float-medium"
                    style={{
                        width: '32vw', height: '38vh',
                        top: '5%', left: '55%',
                        background: 'radial-gradient(circle, rgba(30,95,191,0.35) 0%, transparent 65%)',
                    }}
                />
                <div
                    className="glass-orb animate-float-slow"
                    style={{
                        width: '26vw', height: '32vh',
                        bottom: '10%', left: '5%',
                        background: 'radial-gradient(circle, rgba(199,211,222,0.55) 0%, transparent 65%)',
                        animationDelay: '4s',
                    }}
                />
            </div>

            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative" style={{ zIndex: 1 }}>

                {/* COLUMNA IZQUIERDA: UI del Chat */}
                <div className="flex flex-col items-center lg:items-start w-full max-w-md mx-auto lg:mx-0">

                    {/* CELULAR UI — LIQUID GLASS */}
                    <div className="liquid-glass-strong relative w-full h-[450px] rounded-[2.5rem] p-4 md:p-6 flex flex-col mb-8 overflow-hidden">
                        <span className="liquid-glass-edge rounded-[2.5rem]" />
                        <span className="glass-gloss-top rounded-[2.5rem]" />

                        {/* Cabecera del Chat */}
                        <div className="flex items-center gap-3 border-b border-[#9BB3CC]/25 pb-4 mb-4 shrink-0 relative z-10">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${activeScenario.id}-avatar`}
                                    initial={{ opacity: 0, scale: 0.85 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.85 }}
                                    transition={{ duration: 0.35 }}
                                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-md shrink-0"
                                    style={{ background: platformTokens.headerGradient }}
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
                                        className="text-xs font-medium"
                                        style={{ color: platformTokens.statusColor }}
                                    >
                                        {platformTokens.statusText}
                                    </motion.p>
                                </AnimatePresence>
                            </div>
                            <span
                                className="ml-auto text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full"
                                style={{
                                    color: '#4A6785',
                                    background: 'rgba(150, 175, 200, 0.14)',
                                    border: '1px solid rgba(150, 175, 200, 0.30)',
                                }}
                            >
                                {isWhatsapp ? 'WhatsApp' : 'Instagram'}
                            </span>
                        </div>

                        {/* Zona de Mensajes — overflow-hidden + mask + layout para scroll fluido sin barra */}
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
                                            initial={{
                                                opacity: 0,
                                                y: 10,
                                                x: isAssistant ? -14 : 14,
                                                scale: 0.94,
                                            }}
                                            animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.2 } }}
                                            transition={{
                                                layout: { type: 'spring', stiffness: 280, damping: 26, mass: 0.7 },
                                                duration: 0.45,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className={`flex w-full flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                                        >
                                            <div
                                                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-normal shadow-sm ${isAssistant
                                                    ? 'text-[#1C1C1A] rounded-tl-none'
                                                    : 'rounded-tr-none'
                                                }`}
                                                style={isAssistant ? {
                                                    background: 'rgba(255, 255, 255, 0.88)',
                                                    backdropFilter: 'blur(8px)',
                                                    border: '1px solid rgba(150, 175, 200, 0.25)'
                                                } : {
                                                    background: platformTokens.sentBubble,
                                                    border: `1px solid ${platformTokens.sentBorder}`,
                                                    color: platformTokens.sentText,
                                                }}
                                            >
                                                {msg.text}
                                            </div>
                                            {/* Timestamp + ticks (WhatsApp) */}
                                            <div className="flex items-center gap-1 mt-1 mr-1 select-none">
                                                <span className="text-[10px] text-[#8894A3] font-medium">{timeLabel}</span>
                                                {!isAssistant && isWhatsapp && <DoubleCheck color="#53BDEB" />}
                                            </div>
                                        </motion.div>
                                    );
                                })}

                                {/* Typing indicator — onda suave */}
                                {isTyping && (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, y: 10, x: -14, scale: 0.9 }}
                                        animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
                                        transition={{
                                            layout: { type: 'spring', stiffness: 280, damping: 26, mass: 0.7 },
                                            duration: 0.35,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="flex w-full justify-start"
                                    >
                                        <div
                                            className="rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex gap-1.5 items-center"
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.88)',
                                                backdropFilter: 'blur(8px)',
                                                border: '1px solid rgba(150, 175, 200, 0.25)'
                                            }}
                                        >
                                            <span className="typing-dot w-2 h-2 rounded-full" style={{ animationDelay: '0ms', background: platformTokens.dotColor }}></span>
                                            <span className="typing-dot w-2 h-2 rounded-full" style={{ animationDelay: '0.2s', background: platformTokens.dotColor }}></span>
                                            <span className="typing-dot w-2 h-2 rounded-full" style={{ animationDelay: '0.4s', background: platformTokens.dotColor }}></span>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* BOTÓN OBTENER AGENTE */}
                    <button
                        className="group relative w-full sm:w-auto font-medium px-8 py-3.5 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98] transition-all text-base mb-6 text-center cursor-pointer overflow-hidden"
                        style={{
                            background: 'linear-gradient(135deg, #1E5FBF 0%, #2E7DE1 100%)',
                            color: '#FFFFFF',
                            boxShadow: '0 8px 24px rgba(30, 95, 191, 0.3)',
                        }}
                    >
                        <span className="glass-shimmer animate-shimmer" />
                        <span className="relative z-10">Obtener empleado digital</span>
                    </button>

                    <p className="text-xs text-ink-muted text-center lg:text-left leading-relaxed">
                        Desarrollado con arquitectura moderna y optimizado para integraciones en la nube. Sailia es una infraestructura completa diseñada para automatizar flujos de trabajo B2B complejos.
                    </p>
                </div>

                {/* COLUMNA DERECHA: Copywriting */}
                <div className="flex flex-col text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 text-ink tracking-tight leading-[1.05]">
                            Tu mejor <br className="hidden lg:block" />
                            <span
                                className="bg-clip-text text-transparent"
                                style={{ backgroundImage: 'linear-gradient(135deg, #14213D 0%, #1E5FBF 40%, #6FA8DC 75%, #C7D3DE 100%)' }}
                            >
                                vendedor
                            </span> no duerme
                        </h1>
                    </motion.div>

                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-xl lg:text-2xl text-ink-secondary font-medium mb-8"
                    >
                        Sailia atiende, cotiza y genera reservas automáticas desde WhatsApp e Instagram las 24 horas del día.
                    </motion.h3>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4 text-ink-tertiary text-base lg:text-lg leading-relaxed font-normal"
                    >
                        <p>
                            Imagina tener un equipo que conoce perfectamente tu inventario, tus reglas de negocio y tus precios. Un agente que responde al instante a las 3:00 AM un domingo, consultando tu base de datos en tiempo real para cerrar una reserva o agendar una cita sin intervención humana.
                        </p>
                        <p>
                            Nuestra tecnología lee tus documentos, se conecta a tu sistema y atiende a cada prospecto con naturalidad, sea por WhatsApp o Instagram. Evita perder clientes por demoras en la atención y concentra a tu equipo humano en tareas estratégicas de alto valor.
                        </p>
                    </motion.div>
                </div>

            </div>
        </section>
    );
};