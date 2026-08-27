import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

// Lo que el producto hace hoy (agenteia/src/tools/check-price.tool.ts +
// controllers/whatsapp.controller.ts) frente a lo que está en construcción.
// Nunca mezclar ambas listas: ver front-end/CLAUDE.md §3.
const content = {
    es: {
        tag: '// Hoja de ruta',
        titlePre: 'Estás invirtiendo en lo que',
        titleHighlight: 'Sailia va a ser',
        subtitle: 'Sailia es un producto real construido junto a nuestros primeros clientes, no una lista de promesas. Esto es lo que tu empleado digital hace hoy, y hacia dónde va — todo lo nuevo se activa en tu cuenta sin costo adicional en cuanto esté listo.',
        shippedTitle: 'Ya funciona hoy',
        shippedToday: [
            'Empleado digital activo 24/7 por WhatsApp',
            'Cotización automática de charters náuticos (por persona, edad y días)',
            'Historial de conversación por cliente',
        ],
        inProgressTitle: 'En desarrollo activo',
        inProgress: [
            {
                title: 'Panel de administración',
                description: 'Cambia los precios, las temporadas, los descuentos puntuales y hasta el tono de tu empleado digital, sin escribirle a nadie ni esperar a que te hagamos el cambio.',
            },
            {
                title: 'Base de conocimiento completa',
                description: 'El agente responde también con manuales, políticas y preguntas frecuentes de tu negocio, no solo precios.',
            },
            {
                title: 'Fotos del catálogo',
                description: 'Envío automático de imágenes de tus barcos o servicios dentro de la conversación.',
            },
            {
                title: 'Agenda y calendario',
                description: 'Reservas y citas que quedan confirmadas directo en tu calendario.',
            },
            {
                title: 'Más canales: Instagram, Facebook y tu web',
                description: 'El mismo empleado digital, respondiendo también donde ya te escriben tus clientes — no solo por WhatsApp.',
            },
        ],
    },
    en: {
        tag: '// Roadmap',
        titlePre: "You're investing in what",
        titleHighlight: 'Sailia is becoming',
        subtitle: "Sailia is a real product built together with our first customers, not a list of promises. This is what your digital employee does today, and where it's headed — everything new activates on your account at no extra cost as soon as it's ready.",
        shippedTitle: 'Already live today',
        shippedToday: [
            '24/7 digital employee active on WhatsApp',
            'Automatic nautical charter quoting (by headcount, age and days)',
            'Conversation history per customer',
        ],
        inProgressTitle: 'In active development',
        inProgress: [
            {
                title: 'Admin panel',
                description: "Change prices, seasons, one-off discounts and even your digital employee's tone, without messaging anyone or waiting for us to make the change.",
            },
            {
                title: 'Full knowledge base',
                description: 'The agent also answers with your manuals, policies and full FAQs, not just prices.',
            },
            {
                title: 'Catalog photos',
                description: 'Automatic sending of photos of your boats or services within the conversation.',
            },
            {
                title: 'Scheduling and calendar',
                description: 'Bookings and appointments confirmed directly on your calendar.',
            },
            {
                title: 'More channels: Instagram, Facebook and your website',
                description: 'The same digital employee, answering wherever your customers already message you — not just WhatsApp.',
            },
        ],
    },
};

export const Roadmap = () => {
    const { lang } = useLanguage();
    const t = content[lang];

    return (
        <section
            id="hoja-de-ruta"
            className="relative w-full py-28 px-4 md:px-8 overflow-hidden"
        >
            <div
                className="cyber-grid absolute inset-0 pointer-events-none opacity-40"
                style={{
                    zIndex: 0,
                    maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 70%)',
                }}
            />

            <div className="max-w-7xl mx-auto flex flex-col items-center mb-16 relative z-10 text-center">
                <motion.span
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-neon-cyan mb-5"
                >
                    {t.tag}
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.05 }}
                    className="font-display text-4xl md:text-5xl xl:text-6xl font-bold text-ink tracking-tight mb-5"
                >
                    {t.titlePre} <span className="text-gradient">{t.titleHighlight}</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="text-ink-tertiary text-center max-w-2xl text-sm md:text-base"
                >
                    {t.subtitle}
                </motion.p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10 items-start">
                {/* HOY */}
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="relative glass-panel rounded-[2rem] p-8 h-full"
                >
                    <span className="neon-edge rounded-[2rem]" style={{ opacity: 0.5 }} />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2.5 mb-6">
                            <span className="w-2 h-2 rounded-full bg-neon-teal" style={{ boxShadow: '0 0 8px rgba(45,212,191,0.8)' }} />
                            <h3 className="text-xs font-bold uppercase tracking-widest text-neon-teal">{t.shippedTitle}</h3>
                        </div>
                        <ul className="space-y-4 text-sm text-ink-secondary">
                            {t.shippedToday.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                    <span
                                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                                        style={{ background: 'rgba(45,212,191,0.14)', border: '1px solid rgba(45,212,191,0.35)' }}
                                    >
                                        <svg className="w-3 h-3 text-neon-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>

                {/* EN CONSTRUCCIÓN */}
                <motion.div
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className="relative glass-panel-strong rounded-[2rem] p-8 h-full"
                >
                    <span className="beam-border rounded-[2rem]" />
                    <div className="relative z-10">
                        <div className="flex items-center gap-2.5 mb-6">
                            <span className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: '#F59E0B', boxShadow: '0 0 8px rgba(245,158,11,0.8)' }} />
                            <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color: '#F59E0B' }}>{t.inProgressTitle}</h3>
                        </div>
                        <ul className="space-y-5 text-sm">
                            {t.inProgress.map((item) => (
                                <li key={item.title}>
                                    <p className="font-semibold text-ink mb-1">{item.title}</p>
                                    <p className="text-ink-tertiary leading-relaxed">{item.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
