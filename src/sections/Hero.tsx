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
            className="w-full min-h-screen text-[#14213D] flex items-center justify-center py-20 px-4 md:px-8 transition-colors duration-500"
            style={{
                background: `
                    radial-gradient(ellipse 70% 60% at 0% 0%, rgba(190, 210, 230, 0.45) 0%, transparent 60%),
                    radial-gradient(ellipse 80% 70% at 50% 12%, rgba(210, 225, 240, 0.55) 0%, rgba(225, 235, 245, 0.30) 40%, transparent 75%),
                    radial-gradient(ellipse 55% 55% at 95% 85%, rgba(180, 200, 220, 0.35) 0%, transparent 70%),
                    #F4F7FA
                `,
            }}
        >
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                {/* COLUMNA IZQUIERDA: UI del Chat, Botón y Texto secundario */}
                <div className="flex flex-col items-center lg:items-start w-full max-w-md mx-auto lg:mx-0">

                    {/* CELULAR UI — GLASSMORPHISM AZUL/PLATA */}
                    <div
                        className="w-full h-[450px] rounded-[2.5rem] p-4 md:p-6 border relative flex flex-col mb-8 overflow-hidden"
                        style={{
                            background: 'rgba(255, 255, 255, 0.55)',
                            backdropFilter: 'blur(30px)',
                            WebkitBackdropFilter: 'blur(30px)',
                            borderColor: 'rgba(150, 175, 200, 0.35)',
                            boxShadow: '0 1px 2px rgba(20,33,61,0.04), 0 12px 40px rgba(20, 33, 61, 0.08), 0 1px 0 rgba(255,255,255,0.8) inset'
                        }}
                    >
                        {/* Cabecera del Chat */}
                        <div className="flex items-center gap-3 border-b border-[#9BB3CC]/30 pb-4 mb-4 shrink-0">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={`${activeScenario.id}-avatar`}
                                    initial={{ opacity: 0, scale: 0.85 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.85 }}
                                    transition={{ duration: 0.35 }}
                                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm shrink-0"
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
                                        className="text-sm font-semibold text-[#14213D] tracking-wide"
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
                                    background: 'rgba(150, 175, 200, 0.16)',
                                    border: '1px solid rgba(150, 175, 200, 0.35)',
                                }}
                            >
                                {isWhatsapp ? 'WhatsApp' : 'Instagram'}
                            </span>
                        </div>

                        {/* Zona de Mensajes */}
                        <div className="flex flex-col gap-3 flex-1 justify-end pb-2 overflow-y-auto no-scrollbar">
                            <AnimatePresence initial={false}>
                                {visibleMessages.map((msg) => {
                                    const isAssistant = msg.role === 'assistant';
                                    return (
                                        <motion.div
                                            key={`${currentScenarioIndex}-${msg.id}`}
                                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            transition={{ duration: 0.3, ease: "easeOut" }}
                                            className={`flex w-full flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                                        >
                                            <div
                                                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm font-normal shadow-sm ${isAssistant
                                                    ? 'text-[#1C1C1A] rounded-tl-none'
                                                    : 'rounded-tr-none'
                                                }`}
                                                style={isAssistant ? {
                                                    background: 'rgba(255, 255, 255, 0.9)',
                                                    border: '1px solid rgba(150, 175, 200, 0.30)'
                                                } : {
                                                    background: platformTokens.sentBubble,
                                                    border: `1px solid ${platformTokens.sentBorder}`,
                                                    color: platformTokens.sentText,
                                                }}
                                            >
                                                {msg.text}
                                            </div>
                                            {!isAssistant && isWhatsapp && (
                                                <div className="flex items-center gap-1 mt-1 mr-1">
                                                    <DoubleCheck color="#53BDEB" />
                                                </div>
                                            )}
                                        </motion.div>
                                    );
                                })}

                                {isTyping && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="flex w-full justify-start"
                                    >
                                        <div
                                            className="rounded-2xl rounded-tl-none px-4 py-3 shadow-sm flex gap-1 items-center"
                                            style={{
                                                background: 'rgba(255, 255, 255, 0.9)',
                                                border: '1px solid rgba(150, 175, 200, 0.30)'
                                            }}
                                        >
                                            <span className="w-2 h-2 rounded-full animate-bounce" style={{ animationDelay: '0ms', background: platformTokens.dotColor }}></span>
                                            <span className="w-2 h-2 rounded-full animate-bounce" style={{ animationDelay: '150ms', background: platformTokens.dotColor }}></span>
                                            <span className="w-2 h-2 rounded-full animate-bounce" style={{ animationDelay: '300ms', background: platformTokens.dotColor }}></span>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* BOTÓN OBTENER AGENTE — AZUL APPLE */}
                    <button
                        className="w-full sm:w-auto font-medium px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all text-base mb-6 text-center cursor-pointer"
                        style={{
                            background: 'linear-gradient(135deg, #1E5FBF 0%, #2E7DE1 100%)',
                            color: '#FFFFFF',
                        }}
                    >
                        Obtener empleado digital
                    </button>

                    <p className="text-xs text-[#7A8699] text-center lg:text-left leading-relaxed">
                        Desarrollado con arquitectura moderna y optimizado para integraciones en la nube. Sailia es una infraestructura completa diseñada para automatizar flujos de trabajo B2B complejos.
                    </p>
                </div>

                {/* COLUMNA DERECHA: Copywriting */}
                <div className="flex flex-col text-center lg:text-left">
                    <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 text-[#14213D] tracking-tight leading-[1.1]">
                        Tu mejor <br className="hidden lg:block" />
                        <span
                            className="bg-clip-text text-transparent"
                            style={{ backgroundImage: 'linear-gradient(90deg, #14213D 0%, #5B7A99 55%, #A9B8C6 100%)' }}
                        >
                            vendedor
                        </span> no duerme
                    </h1>

                    <h3 className="text-xl lg:text-2xl text-[#4A5A72] font-medium mb-8">
                        Sailia atiende, cotiza y genera reservas automáticas desde WhatsApp e Instagram las 24 horas del día.
                    </h3>

                    <div className="space-y-4 text-[#6B7688] text-base lg:text-lg leading-relaxed font-normal">
                        <p>
                            Imagina tener un equipo que conoce perfectamente tu inventario, tus reglas de negocio y tus precios. Un agente que responde al instante a las 3:00 AM un domingo, consultando tu base de datos en tiempo real para cerrar una reserva o agendar una cita sin intervención humana.
                        </p>
                        <p>
                            Nuestra tecnología lee tus documentos, se conecta a tu sistema y atiende a cada prospecto con naturalidad, sea por WhatsApp o Instagram. Evita perder clientes por demoras en la atención y concentra a tu equipo humano en tareas estratégicas de alto valor.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};