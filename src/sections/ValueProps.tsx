import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const businessBenefits = [
    {
        id: 1,
        tag: "Disponibilidad 24/7",
        title: "Captura ventas mientras duermes",
        description: "El 65% de los clientes buscan información fuera del horario laboral. Sailia atiende, cotiza y cierra reservas a las 3:00 AM por WhatsApp. No vuelvas a perder un cliente porque tu equipo estaba descansando.",
        metric: "+35% en cierre de ventas",
        impactLabel: "Aumento en ventas cerradas",
        impactValue: 35,
        accent: '#3D4F91',
    },
    {
        id: 2,
        tag: "Cotizaciones Precisas",
        title: "Cero errores matemáticos",
        description: "Olvídate de calcular tarifas a mano. El agente analiza tus reglas de negocio, cantidad de personas y disponibilidad en tiempo real para entregar el precio exacto al instante.",
        metric: "Respuestas instantáneas",
        impactLabel: "Precisión en cada cotización",
        impactValue: 100,
        accent: '#2E8F8A',
    },
    {
        id: 3,
        tag: "Automatización Total",
        title: "Del primer 'Hola' a la reserva confirmada",
        description: "Sailia no solo responde dudas; guía al cliente por todo el embudo. Resuelve objeciones, envía el link de pago y agenda la cita directamente en tu calendario de forma automática.",
        metric: "100% autónomo",
        impactLabel: "Del saludo al pago, sin intervención",
        impactValue: 100,
        accent: '#B8895A',
    },
    {
        id: 4,
        tag: "Ahorro Operativo",
        title: "Libera a tu equipo humano",
        description: "Deja que tu empleado digital se encargue de las cientos de preguntas repetitivas ('¿dónde están ubicados?', '¿cuánto cuesta?'). Permite que tu personal se enfoque en dar un servicio premium a los clientes que ya compraron.",
        metric: "-80% en carga operativa",
        impactLabel: "Menos preguntas repetitivas para tu equipo",
        impactValue: 80,
        accent: '#1E5FBF',
    }
];

const AUTOPLAY_MS = 9500;

export const ValueProps = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const startRef = useRef<number>(0);

    useEffect(() => {
        const startTime = Date.now();
        startRef.current = startTime;

        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const pct = Math.min((elapsed / AUTOPLAY_MS) * 100, 100);
            setProgress(pct);
            if (pct >= 100) {
                setActiveIndex((prev) => (prev + 1) % businessBenefits.length);
            }
        }, 40);

        return () => clearInterval(interval);
    }, [activeIndex]);

    const active = businessBenefits[activeIndex];

    const handleTabClick = (index: number) => {
        if (index === activeIndex) return;
        setActiveIndex(index);
    };

    return (
        <section
            id="soluciones"
            className="relative w-full py-24 px-4 md:px-8 overflow-hidden"
        >
            {/* Orbe de acento dinámico que sigue el tab activo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <motion.div
                    className="glass-orb"
                    animate={{
                        background: `radial-gradient(circle, ${active.accent}40 0%, transparent 65%)`,
                    }}
                    transition={{ duration: 1 }}
                    style={{
                        width: '28vw', height: '35vh',
                        top: '30%', right: '3%',
                    }}
                />
            </div>

            {/* Cabecera */}
            <div className="max-w-7xl mx-auto mb-12 text-center relative" style={{ zIndex: 1 }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-ink tracking-tight mb-4"
                >
                    Diseñado para multiplicar tus ingresos
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-ink-tertiary max-w-2xl mx-auto text-lg"
                >
                    No es solo un agente. Es tu mejor vendedor, recepcionista y agente de reservas, trabajando en paralelo para cada uno de tus clientes.
                </motion.p>
            </div>

            {/* CONTENEDOR PRINCIPAL — LIQUID GLASS */}
            <div className="max-w-7xl mx-auto relative liquid-glass-strong rounded-[2.5rem] overflow-hidden" style={{ zIndex: 1 }}>
                <span className="liquid-glass-edge rounded-[2.5rem]" />
                <span className="glass-gloss-top rounded-[2.5rem]" />
                <span className="glass-grain rounded-[2.5rem]" />

                {/* Tabs */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 p-4 md:p-6 pb-0 relative" style={{ zIndex: 1 }}>
                    {businessBenefits.map((benefit, index) => {
                        const isActive = index === activeIndex;
                        const isDone = index < activeIndex;
                        return (
                            <button
                                key={benefit.id}
                                onClick={() => handleTabClick(index)}
                                className="group flex-1 text-left px-4 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden"
                                style={{
                                    background: isActive ? 'rgba(255,255,255,0.7)' : 'transparent',
                                    boxShadow: isActive ? 'inset 0 1px 1px rgba(255,255,255,0.5), 0 2px 8px rgba(20,33,61,0.04)' : 'none',
                                }}
                            >
                                <div className="flex items-center gap-2 mb-2">
                                    <span
                                        className="text-xs font-bold uppercase tracking-widest transition-colors duration-300"
                                        style={{ color: isActive ? benefit.accent : '#8894A3' }}
                                    >
                                        {benefit.tag}
                                    </span>
                                </div>
                                <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: 'rgba(150, 175, 200, 0.20)' }}>
                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: isActive ? `${progress}%` : isDone ? '100%' : '0%',
                                            background: `linear-gradient(90deg, ${benefit.accent}, ${benefit.accent}cc)`,
                                            boxShadow: isActive ? `0 0 8px ${benefit.accent}66` : 'none',
                                            transition: isActive ? 'none' : 'width 0.3s ease',
                                        }}
                                    />
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* CONTENIDO ACTIVO */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[420px] p-4 md:p-8 pt-6 relative"
                        style={{ zIndex: 1 }}
                    >
                        {/* LADO IZQUIERDO */}
                        <div className="flex flex-col justify-center p-4 md:p-6">
                            <motion.h3
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 }}
                                className="text-3xl md:text-5xl font-bold text-ink mb-6 leading-tight"
                            >
                                {active.title}
                            </motion.h3>

                            <motion.p
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.15 }}
                                className="text-ink-tertiary text-lg leading-relaxed mb-8"
                            >
                                {active.description}
                            </motion.p>

                            <div className="mt-auto inline-block">
                                <div
                                    className="relative rounded-2xl p-4 inline-flex flex-col overflow-hidden"
                                    style={{
                                        background: `${active.accent}10`,
                                        backdropFilter: 'blur(12px)',
                                        border: `1px solid ${active.accent}30`,
                                        boxShadow: `inset 0 1px 1px ${active.accent}15`,
                                    }}
                                >
                                    <span className="text-xs text-ink-faint uppercase tracking-wider font-semibold mb-1">Impacto Directo</span>
                                    <span className="text-xl font-bold" style={{ color: active.accent }}>
                                        {active.metric}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* LADO DERECHO: Panel de métrica visual */}
                        <div className="relative p-4 md:p-6 flex items-center justify-center">
                            <div
                                className="relative w-full h-full min-h-[300px] rounded-3xl flex flex-col items-center justify-center overflow-hidden p-8"
                                style={{
                                    background: `linear-gradient(160deg, ${active.accent}14 0%, rgba(255,255,255,0.35) 70%)`,
                                    backdropFilter: 'blur(16px)',
                                    border: `1px solid ${active.accent}28`,
                                }}
                            >
                                <span
                                    className="absolute top-0 left-[10%] right-[10%] h-px"
                                    style={{ background: `linear-gradient(90deg, transparent, ${active.accent}66, transparent)` }}
                                />

                                {/* Malla de puntos */}
                                <div
                                    className="absolute inset-0 opacity-40"
                                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(20,33,61,0.10) 1px, transparent 0)', backgroundSize: '24px 24px' }}
                                />

                                <motion.div
                                    key={`counter-${active.id}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.4 }}
                                    className="relative text-xs font-bold uppercase tracking-[0.2em] mb-6"
                                    style={{ color: `${active.accent}CC` }}
                                >
                                    {String(activeIndex + 1).padStart(2, '0')} / {String(businessBenefits.length).padStart(2, '0')}
                                </motion.div>

                                <div className="relative text-center w-full max-w-xs">
                                    <motion.span
                                        key={`pct-${active.id}`}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5, ease: 'easeOut' }}
                                        className="text-6xl font-bold tracking-tight"
                                        style={{
                                            color: active.accent,
                                            textShadow: `0 0 40px ${active.accent}30`,
                                        }}
                                    >
                                        {active.impactValue}%
                                    </motion.span>
                                    <p className="text-ink-secondary font-medium tracking-wide mt-3">{active.impactLabel}</p>

                                    <div className="h-2 w-full rounded-full mt-5 overflow-hidden relative" style={{ background: 'rgba(150, 175, 200, 0.20)' }}>
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{
                                                background: `linear-gradient(90deg, ${active.accent}, ${active.accent}aa)`,
                                                boxShadow: `0 0 12px ${active.accent}55`,
                                            }}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${active.impactValue}%` }}
                                            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};