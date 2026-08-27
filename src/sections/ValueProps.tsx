import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const businessBenefitsByLang = {
    es: [
        {
            id: 1,
            tag: "Disponibilidad 24/7",
            title: "Responde mientras duermes",
            description: "El 65% de los clientes buscan información fuera del horario laboral. Sailia atiende y cotiza a las 3:00 AM por WhatsApp. No vuelvas a perder un cliente porque tu equipo estaba descansando.",
            metric: "Siempre disponible",
            impactLabel: "Disponibilidad para responder",
            impactValue: 100,
            accent: '#8B5CF6',
        },
        {
            id: 2,
            tag: "Cotizaciones Precisas",
            title: "Cero errores matemáticos",
            description: "Olvídate de calcular tarifas a mano. El agente analiza tus reglas de negocio, cantidad de personas y disponibilidad en tiempo real para entregar el precio exacto al instante.",
            metric: "Respuestas instantáneas",
            impactLabel: "Precisión en cada cotización",
            impactValue: 100,
            accent: '#2DD4BF',
        },
        {
            id: 3,
            tag: "Cotización Autónoma",
            title: "Del primer 'Hola' a la cotización lista",
            description: "Sailia no solo responde dudas; guía al cliente por todo el embudo. Entiende cuántas personas viajan, sus edades y el tipo de servicio, y calcula el precio exacto al instante, sin que tengas que intervenir.",
            metric: "100% autónomo",
            impactLabel: "Del saludo a la cotización, sin intervención",
            impactValue: 100,
            accent: '#F59E0B',
        },
        {
            id: 4,
            tag: "Ahorro Operativo",
            title: "Libera a tu equipo humano",
            description: "Deja que tu empleado digital se encargue de las cientos de preguntas repetitivas ('¿dónde están ubicados?', '¿cuánto cuesta?'). Permite que tu personal se enfoque en dar un servicio premium a los clientes que ya compraron.",
            metric: "-80% en carga operativa",
            impactLabel: "Menos preguntas repetitivas para tu equipo",
            impactValue: 80,
            accent: '#22D3EE',
        }
    ],
    en: [
        {
            id: 1,
            tag: "24/7 Availability",
            title: "Responds while you sleep",
            description: "65% of customers look for information outside business hours. Sailia responds and quotes at 3:00 AM over WhatsApp. Stop losing customers because your team was resting.",
            metric: "Always available",
            impactLabel: "Availability to respond",
            impactValue: 100,
            accent: '#8B5CF6',
        },
        {
            id: 2,
            tag: "Accurate Quotes",
            title: "Zero math errors",
            description: "Forget calculating rates by hand. The agent analyzes your business rules, headcount and real-time availability to deliver the exact price instantly.",
            metric: "Instant responses",
            impactLabel: "Accuracy on every quote",
            impactValue: 100,
            accent: '#2DD4BF',
        },
        {
            id: 3,
            tag: "Autonomous Quoting",
            title: "From the first 'Hi' to a ready quote",
            description: "Sailia doesn't just answer questions; it guides the customer through the whole funnel. It understands how many people are traveling, their ages and the type of service, and calculates the exact price instantly, without you having to step in.",
            metric: "100% autonomous",
            impactLabel: "From hello to quote, no intervention",
            impactValue: 100,
            accent: '#F59E0B',
        },
        {
            id: 4,
            tag: "Operational Savings",
            title: "Frees up your human team",
            description: "Let your digital employee handle the hundreds of repetitive questions ('where are you located?', 'how much does it cost?'). Let your staff focus on premium service for customers who already bought.",
            metric: "-80% operational load",
            impactLabel: "Fewer repetitive questions for your team",
            impactValue: 80,
            accent: '#22D3EE',
        }
    ],
};

const AUTOPLAY_MS = 9500;

export const ValueProps = () => {
    const { lang } = useLanguage();
    const businessBenefits = businessBenefitsByLang[lang];
    const [activeIndex, setActiveIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const startRef = useRef<number>(0);

    /* El cambio de idioma vuelve al primer tab para no mezclar índices */
    useEffect(() => {
        setActiveIndex(0);
    }, [lang]);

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
            className="relative w-full py-28 px-4 md:px-8 overflow-hidden"
        >
            {/* Orbe de acento dinámico que sigue el tab activo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <motion.div
                    className="aurora"
                    animate={{
                        background: `radial-gradient(circle, ${active.accent}26 0%, transparent 65%)`,
                    }}
                    transition={{ duration: 1.2 }}
                    style={{
                        width: '32vw', height: '40vh',
                        top: '25%', right: '2%',
                    }}
                />
            </div>

            {/* Cabecera */}
            <div className="max-w-7xl mx-auto mb-14 text-center relative" style={{ zIndex: 1 }}>
                <motion.span
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-neon-cyan mb-5"
                >
                    {lang === 'es' ? '// Soluciones' : '// Solutions'}
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.05 }}
                    className="font-display text-4xl md:text-5xl xl:text-6xl font-bold text-ink tracking-tight mb-5"
                >
                    {lang === 'es'
                        ? <>Diseñado para <span className="text-gradient">multiplicar</span> tus ingresos</>
                        : <>Built to <span className="text-gradient">multiply</span> your revenue</>}
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="text-ink-tertiary max-w-2xl mx-auto text-lg"
                >
                    {lang === 'es'
                        ? 'No es solo un agente. Es tu mejor vendedor, recepcionista y agente de reservas, trabajando en paralelo para cada uno de tus clientes.'
                        : "It's not just an agent. It's your best salesperson, receptionist and booking agent, working in parallel for every one of your customers."}
                </motion.p>
            </div>

            {/* CONTENEDOR PRINCIPAL — glass panel con borde de energía */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-7xl mx-auto relative glass-panel-strong rounded-[2.5rem] overflow-hidden"
                style={{ zIndex: 1 }}
            >
                <span className="neon-edge rounded-[2.5rem]" />
                <span className="glass-gloss-top" />
                <span className="glass-grain rounded-[2.5rem]" />

                {/* Glow dinámico superior */}
                <motion.div
                    className="absolute -top-28 left-1/2 -translate-x-1/2 w-[60%] h-52 rounded-full pointer-events-none"
                    animate={{ background: `radial-gradient(ellipse, ${active.accent}1f 0%, transparent 70%)` }}
                    transition={{ duration: 1.2 }}
                    style={{ filter: 'blur(24px)' }}
                />

                {/* Tabs */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 p-4 md:p-6 pb-0 relative" style={{ zIndex: 1 }}>
                    {businessBenefits.map((benefit, index) => {
                        const isActive = index === activeIndex;
                        const isDone = index < activeIndex;
                        return (
                            <button
                                key={benefit.id}
                                onClick={() => handleTabClick(index)}
                                className="group flex-1 text-left px-4 py-3.5 rounded-2xl transition-all duration-300 relative overflow-hidden cursor-pointer"
                                style={{
                                    background: isActive ? 'rgba(255,255,255,0.06)' : 'transparent',
                                    border: `1px solid ${isActive ? `${benefit.accent}45` : 'transparent'}`,
                                    boxShadow: isActive ? `0 0 24px ${benefit.accent}18, inset 0 1px 1px rgba(255,255,255,0.08)` : 'none',
                                }}
                            >
                                <div className="flex items-center gap-2 mb-2.5">
                                    <span
                                        className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                                        style={{
                                            background: isActive ? benefit.accent : '#3D4A6B',
                                            boxShadow: isActive ? `0 0 8px ${benefit.accent}` : 'none',
                                        }}
                                    />
                                    <span
                                        className="text-xs font-bold uppercase tracking-widest transition-colors duration-300"
                                        style={{ color: isActive ? benefit.accent : '#55648A' }}
                                    >
                                        {benefit.tag}
                                    </span>
                                </div>
                                <div className="h-1 w-full rounded-full overflow-hidden" style={{ background: 'rgba(148,178,255,0.12)' }}>
                                    <div
                                        className="h-full rounded-full"
                                        style={{
                                            width: isActive ? `${progress}%` : isDone ? '100%' : '0%',
                                            background: `linear-gradient(90deg, ${benefit.accent}, ${benefit.accent}cc)`,
                                            boxShadow: isActive ? `0 0 10px ${benefit.accent}88` : 'none',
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
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[420px] p-4 md:p-8 pt-6 relative"
                        style={{ zIndex: 1 }}
                    >
                        {/* LADO IZQUIERDO */}
                        <div className="flex flex-col justify-center p-4 md:p-6">
                            <motion.h3
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.1 }}
                                className="font-display text-3xl md:text-5xl font-bold text-ink mb-6 leading-tight"
                            >
                                {active.title}
                            </motion.h3>

                            <motion.p
                                initial={{ opacity: 0, x: -16 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.4, delay: 0.15 }}
                                className="text-ink-tertiary text-lg leading-relaxed mb-8"
                            >
                                {active.description}
                            </motion.p>

                            <div className="mt-auto inline-block">
                                <div
                                    className="relative rounded-2xl p-4 px-5 inline-flex flex-col overflow-hidden"
                                    style={{
                                        background: `${active.accent}12`,
                                        border: `1px solid ${active.accent}35`,
                                        boxShadow: `0 0 24px ${active.accent}14, inset 0 1px 1px rgba(255,255,255,0.06)`,
                                    }}
                                >
                                    <span className="text-xs text-ink-muted uppercase tracking-wider font-semibold mb-1">{lang === 'es' ? 'Impacto Directo' : 'Direct Impact'}</span>
                                    <span className="font-display text-xl font-bold" style={{ color: active.accent, textShadow: `0 0 20px ${active.accent}55` }}>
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
                                    background: `linear-gradient(160deg, ${active.accent}10 0%, rgba(255,255,255,0.02) 70%)`,
                                    border: `1px solid ${active.accent}28`,
                                }}
                            >
                                <span
                                    className="absolute top-0 left-[10%] right-[10%] h-px"
                                    style={{ background: `linear-gradient(90deg, transparent, ${active.accent}88, transparent)` }}
                                />

                                {/* Malla de puntos */}
                                <div
                                    className="absolute inset-0 opacity-50"
                                    style={{ backgroundImage: `radial-gradient(circle at 2px 2px, ${active.accent}22 1px, transparent 0)`, backgroundSize: '24px 24px' }}
                                />

                                {/* Anillos orbitales decorativos */}
                                <div
                                    className="absolute w-[340px] h-[340px] rounded-full pointer-events-none"
                                    style={{ border: `1px dashed ${active.accent}25`, animation: 'orbit-rotate 40s linear infinite' }}
                                />
                                <div
                                    className="absolute w-[240px] h-[240px] rounded-full pointer-events-none"
                                    style={{ border: `1px solid ${active.accent}18`, animation: 'orbit-rotate 28s linear infinite reverse' }}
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
                                        initial={{ opacity: 0, scale: 0.75 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                        className="font-display text-6xl md:text-7xl font-bold tracking-tight"
                                        style={{
                                            color: active.accent,
                                            textShadow: `0 0 50px ${active.accent}66`,
                                        }}
                                    >
                                        {active.impactValue}%
                                    </motion.span>
                                    <p className="text-ink-secondary font-medium tracking-wide mt-3">{active.impactLabel}</p>

                                    <div className="h-2 w-full rounded-full mt-6 overflow-hidden relative" style={{ background: 'rgba(148,178,255,0.12)' }}>
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{
                                                background: `linear-gradient(90deg, ${active.accent}, ${active.accent}aa)`,
                                                boxShadow: `0 0 14px ${active.accent}77`,
                                            }}
                                            initial={{ width: 0 }}
                                            animate={{ width: `${active.impactValue}%` }}
                                            transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </motion.div>
        </section>
    );
};
