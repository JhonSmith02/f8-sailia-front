import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Message } from '../types';

// Agrupamos los scripts por industria para cambiar el título del chat y el contexto.
const scenarios = [
    {
        id: 'tourism-sea',
        businessName: 'Agencia de Charters',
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
        script: [
            { id: 1, role: 'user', text: 'Hola, busco una habitación doble para este fin de semana.', delay: 1000 },
            { id: 2, role: 'assistant', text: '¡Hola! Sí, tenemos disponibilidad en la suite con vista al mar. $150 la noche con desayuno incluido.', delay: 2500 },
            { id: 3, role: 'user', text: 'Excelente, la tomo.', delay: 1500 },
            { id: 4, role: 'assistant', text: 'Perfecto. Te acabo de enviar el enlace para confirmar tu reserva. ¡Te esperamos!', delay: 2000 },
        ]
    }
];


export const Hero = () => {
    // ESTADOS DEL BUCLE AUTOMÁTICO
    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    const activeScenario = scenarios[currentScenarioIndex];

    useEffect(() => {
        const currentScript = activeScenario.script;

        // Si ya terminamos de mostrar todos los mensajes del escenario actual...
        if (currentStep >= currentScript.length) {
            // Esperamos 4 segundos para que el usuario lea el final, luego reiniciamos y cambiamos de escenario
            const resetTimeout = setTimeout(() => {
                setVisibleMessages([]); // Limpiamos la pantalla

                // Esperamos medio segundo con la pantalla limpia antes de empezar el siguiente
                setTimeout(() => {
                    setCurrentScenarioIndex((prev) => (prev + 1) % scenarios.length); // Pasa al siguiente (y vuelve al 0 al final)
                    setCurrentStep(0);
                }, 500);

            }, 4000);
            return () => clearTimeout(resetTimeout);
        }

        const nextMessage = currentScript[currentStep];

        // Lógica de "Escribiendo..." y aparición del mensaje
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

    return (
        <section
            className="w-full min-h-screen text-slate-100 flex items-center justify-center py-20 px-4 md:px-8"
            style={{
                background: `
                    radial-gradient(ellipse 70% 60% at 0% 0%, rgba(234, 179, 8, 0.28) 0%, transparent 60%),
                    radial-gradient(ellipse 80% 70% at 50% 40%, rgba(109, 40, 217, 0.55) 0%, rgba(79, 20, 180, 0.3) 40%, transparent 75%),
                    radial-gradient(ellipse 50% 50% at 90% 80%, rgba(30, 10, 60, 0.8) 0%, transparent 70%),
                    #07020f
                `,
            }}
        >
            {/* CONTENEDOR PRINCIPAL GRID (2 Columnas en pantallas grandes) */}
            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                {/* COLUMNA IZQUIERDA: UI del Chat, Botón y Texto secundario */}
                <div className="flex flex-col items-center lg:items-start w-full max-w-md mx-auto lg:mx-0">

                    {/* CELULAR UI (Altura fija h-[450px] para que no brinque al limpiar mensajes) */}
                    <div className="w-full h-[450px] rounded-[2.5rem] p-4 md:p-6 shadow-2xl border border-white/10 relative flex flex-col mb-8 overflow-hidden" style={{ background: 'rgba(15, 8, 35, 0.75)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', boxShadow: '0 0 0 1px rgba(139,92,246,0.15), 0 25px 60px rgba(0,0,0,0.6), 0 0 80px rgba(109,40,217,0.12)' }}>

                        {/* Cabecera del Chat Dinámica */}
                        <div className="flex items-center gap-3 border-b border-purple-900/40 pb-4 mb-4 shrink-0">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-white shadow-md">
                                S
                            </div>
                            <div className="flex flex-col">
                                <AnimatePresence mode="wait">
                                    <motion.h2
                                        key={activeScenario.id}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="text-sm font-semibold text-slate-200 tracking-wide"
                                    >
                                        Sailia AI - {activeScenario.businessName}
                                    </motion.h2>
                                </AnimatePresence>
                                <p className="text-xs text-emerald-400 font-medium animate-pulse">Escribiendo...</p>
                            </div>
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
                                            className={`flex w-full ${isAssistant ? 'justify-start' : 'justify-end'}`}
                                        >
                                            <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-md ${isAssistant
                                                    ? 'text-slate-100 rounded-tl-none'
                                                    : 'bg-emerald-600 text-white rounded-tr-none'
                                                }`} style={isAssistant ? { background: 'rgba(109,40,217,0.25)', border: '1px solid rgba(139,92,246,0.25)' } : {}}>
                                                {msg.text}
                                            </div>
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
                                        <div className="text-slate-400 rounded-2xl rounded-tl-none px-4 py-3 shadow-md flex gap-1 items-center" style={{ background: 'rgba(109,40,217,0.2)', border: '1px solid rgba(139,92,246,0.2)' }}>
                                            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                            <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* BOTÓN OBTENER AGENTE */}
                    <button className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-500/20 transform hover:scale-105 active:scale-95 transition-all text-base mb-6 text-center">
                        Obtener mi Agente de IA
                    </button>

                    {/* TEXTO PEQUEÑO (Tu Lorem Ipsum inferior) */}
                    <p className="text-xs text-slate-500 text-center lg:text-left leading-relaxed">
                        Desarrollado con arquitectura moderna y optimizado para integraciones en la nube. Sailia no es solo una IA, es una infraestructura completa diseñada para automatizar flujos de trabajo B2B complejos en los sectores de salud y turismo.
                    </p>
                </div>

                {/* COLUMNA DERECHA: Copywriting */}
                <div className="flex flex-col text-center lg:text-left">
                    <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 text-slate-100 tracking-tight leading-[1.1]">
                        Tu mejor <br className="hidden lg:block" />
                        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                            vendedor
                        </span> no duerme
                    </h1>

                    <h3 className="text-xl lg:text-2xl text-slate-300 font-medium mb-8">
                        Sailia atiende, cotiza y genera reservas automáticas desde WhatsApp las 24 horas del día.
                    </h3>

                    {/* TEXTO LARGO (Tu Lorem Ipsum de la derecha) */}
                    <div className="space-y-4 text-slate-400 text-base lg:text-lg leading-relaxed">
                        <p>
                            Imagina tener un equipo que conoce perfectamente tu inventario, tus reglas de negocio y tus precios. Un agente que responde al instante a las 3:00 AM un domingo, consultando tu base de datos en tiempo real para cerrar una reserva o agendar una cita sin intervención humana.
                        </p>
                        <p>
                            Nuestra tecnología lee tus documentos, se conecta a tu sistema y atiende a cada prospecto con naturalidad. Evita perder clientes por demoras en la atención y concentra a tu equipo humano en tareas estratégicas de alto valor.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};