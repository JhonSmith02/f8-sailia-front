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
        accent: '#3D4F91', // índigo azulado
    },
    {
        id: 2,
        tag: "Cotizaciones Precisas",
        title: "Cero errores matemáticos",
        description: "Olvídate de calcular tarifas a mano. El agente analiza tus reglas de negocio, cantidad de personas y disponibilidad en tiempo real para entregar el precio exacto al instante.",
        metric: "Respuestas instantáneas",
        impactLabel: "Precisión en cada cotización",
        impactValue: 100,
        accent: '#2E8F8A', // teal (mismo del plan Piloto)
    },
    {
        id: 3,
        tag: "Automatización Total",
        title: "Del primer 'Hola' a la reserva confirmada",
        description: "Sailia no solo responde dudas; guía al cliente por todo el embudo. Resuelve objeciones, envía el link de pago y agenda la cita directamente en tu calendario de forma automática.",
        metric: "100% autónomo",
        impactLabel: "Del saludo al pago, sin intervención",
        impactValue: 100,
        accent: '#B8895A', // bronce (mismo del plan Enterprise)
    },
    {
        id: 4,
        tag: "Ahorro Operativo",
        title: "Libera a tu equipo humano",
        description: "Deja que la IA se encargue de las cientos de preguntas repetitivas ('¿dónde están ubicados?', '¿cuánto cuesta?'). Permite que tu personal se enfoque en dar un servicio premium a los clientes que ya compraron.",
        metric: "-80% en carga operativa",
        impactLabel: "Menos preguntas repetitivas para tu equipo",
        impactValue: 80,
        accent: '#1E5FBF', // azul principal (mismo del CTA y del plan Premium)
    }
];

const AUTOPLAY_MS = 9500;

export const ValueProps = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const startRef = useRef<number>(Date.now());

    useEffect(() => {
        startRef.current = Date.now();
        setProgress(0);

        const interval = setInterval(() => {
            const elapsed = Date.now() - startRef.current;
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
            className="w-full py-24 px-4 md:px-8 relative overflow-hidden"
            style={{
                background: `
                    radial-gradient(ellipse 65% 55% at 100% 100%, rgba(190, 210, 230, 0.35) 0%, transparent 60%),
                    radial-gradient(ellipse 60% 60% at 0% 0%, rgba(180, 200, 220, 0.28) 0%, transparent 65%),
                    #F4F7FA
                `,
            }}
        >
            {/* Cabecera de la sección */}
            <div className="max-w-7xl mx-auto mb-12 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-[#14213D] tracking-tight mb-4">
                    Diseñado para multiplicar tus ingresos
                </h2>
                <p className="text-[#5B6B80] max-w-2xl mx-auto text-lg">
                    No es solo un chatbot. Es tu mejor vendedor, recepcionista y agente de reservas, trabajando en paralelo para cada uno de tus clientes.
                </p>
            </div>

            <div
                className="max-w-7xl mx-auto relative z-10 rounded-[2.5rem] overflow-hidden"
                style={{
                    background: 'rgba(255, 255, 255, 0.55)',
                    border: '1px solid rgba(150, 175, 200, 0.30)',
                    backdropFilter: 'blur(24px)',
                    WebkitBackdropFilter: 'blur(24px)',
                    boxShadow: '0 20px 60px rgba(20, 33, 61, 0.06)',
                }}
            >
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 p-4 md:p-6 pb-0">
                    {businessBenefits.map((benefit, index) => {
                        const isActive = index === activeIndex;
                        const isDone = index < activeIndex;
                        return (
                            <button
                                key={benefit.id}
                                onClick={() => handleTabClick(index)}
                                className="group flex-1 text-left px-4 py-3 rounded-2xl transition-colors duration-300"
                                style={{
                                    background: isActive ? 'rgba(255,255,255,0.9)' : 'transparent',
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
                                {/* Barra de progreso tipo historias */}
                                <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: 'rgba(150, 175, 200, 0.25)' }}>
                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: isActive ? `${progress}%` : isDone ? '100%' : '0%',
                                            background: benefit.accent,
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
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[420px] p-4 md:p-8 pt-6"
                    >
                        {/* LADO IZQUIERDO: Copywriting de Negocios */}
                        <div className="flex flex-col justify-center p-4 md:p-6">
                            <h3 className="text-3xl md:text-5xl font-bold text-[#14213D] mb-6 leading-tight">
                                {active.title}
                            </h3>

                            <p className="text-[#5B6B80] text-lg leading-relaxed mb-8">
                                {active.description}
                            </p>

                            {/* Métrica de Impacto */}
                            <div className="mt-auto inline-block">
                                <div
                                    className="rounded-2xl p-4 inline-flex flex-col"
                                    style={{ background: `${active.accent}14`, border: `1px solid ${active.accent}33` }}
                                >
                                    <span className="text-xs text-[#8894A3] uppercase tracking-wider font-semibold mb-1">Impacto Directo</span>
                                    <span className="text-xl font-bold" style={{ color: active.accent }}>
                                        {active.metric}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* LADO DERECHO: Panel de métrica visual (en vez de un
                            placeholder de "foto pendiente"). Sirve como visual
                            real mientras no haya capturas del producto, y puede
                            reemplazarse por una imagen/mockup sin tocar el resto
                            de la estructura. */}
                        <div className="relative p-4 md:p-6 flex items-center justify-center">
                            <div
                                className="w-full h-full min-h-[300px] rounded-3xl flex flex-col items-center justify-center relative overflow-hidden p-8"
                                style={{
                                    background: `linear-gradient(160deg, ${active.accent}12 0%, rgba(255,255,255,0.4) 70%)`,
                                    border: `1px solid ${active.accent}30`,
                                }}
                            >
                                {/* Malla de puntos sutil, en tinta azul marino */}
                                <div
                                    className="absolute inset-0 opacity-40"
                                    style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(20,33,61,0.12) 1px, transparent 0)', backgroundSize: '24px 24px' }}
                                ></div>

                                <div
                                    className="relative z-10 text-xs font-bold uppercase tracking-[0.2em] mb-6"
                                    style={{ color: `${active.accent}CC` }}
                                >
                                    {String(activeIndex + 1).padStart(2, '0')} / {String(businessBenefits.length).padStart(2, '0')}
                                </div>

                                <div className="relative z-10 text-center w-full max-w-xs">
                                    <span className="text-6xl font-bold tracking-tight" style={{ color: active.accent }}>
                                        {active.impactValue}%
                                    </span>
                                    <p className="text-[#4A5A72] font-medium tracking-wide mt-3">{active.impactLabel}</p>

                                    {/* Barra de magnitud del impacto */}
                                    <div className="h-2 w-full rounded-full mt-5 overflow-hidden" style={{ background: 'rgba(150, 175, 200, 0.25)' }}>
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{ background: active.accent }}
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