import { useState } from 'react';
import { motion } from 'framer-motion';
import type { InterestType } from '../components/LeadModal';
import { useLanguage } from '../context/LanguageContext';

// Funciones reales hoy: motor de cotización de charters (check-price.tool.ts)
// y atención por WhatsApp vía la cola de agenteia. RAG, envío de imágenes,
// agenda y cierre de venta con reserva están en desarrollo (ver sección
// "Próximamente" más abajo) y por eso no aparecen aquí.
const commonFeaturesByLang = {
    es: [
        'Empleado digital activo 24/7 por WhatsApp',
        'Responde con la información y los precios de tu negocio',
        'Cotización automática de charters náuticos (por persona, edad y días)',
        'Historial de conversación por cliente',
    ],
    en: [
        '24/7 digital employee active on WhatsApp',
        "Responds with your business's information and prices",
        'Automatic nautical charter quoting (by headcount, age and days)',
        'Conversation history per customer',
    ],
};

type Market = 'CO' | 'INTL';

interface PricingPlan {
    name: string;
    description: string;
    setupPrice: string;
    price: string;
    monthlyLimit: number;
    extraConversationPrice: string | null;
    successFee: string | null;
    lines: string;
    buttonText: string;
    interest: InterestType;
    accent: string;
    isPopular: boolean;
    isFrom: boolean;
}

// Colombia: números del Plan Comercial (COP, hoja "Planes").
const pricingDataCO: Record<'es' | 'en', PricingPlan[]> = {
    es: [
        {
            name: 'Arranque',
            description: 'Para negocios pequeños que hoy pierden clientes por no responder a tiempo.',
            setupPrice: '1.900.000', price: '690.000', monthlyLimit: 400,
            extraConversationPrice: '500', successFee: null, lines: '1 línea de WhatsApp',
            buttonText: 'EMPEZAR CON ARRANQUE', interest: 'PILOT', accent: '#2DD4BF',
            isPopular: false, isFrom: false,
        },
        {
            name: 'Crecimiento',
            description: 'Para agencias y operadores con tráfico constante que ya no dan abasto respondiendo a mano.',
            setupPrice: '3.200.000', price: '1.290.000', monthlyLimit: 1200,
            extraConversationPrice: '400', successFee: '1,5% sobre cada venta cerrada por el agente', lines: '2 líneas de WhatsApp',
            buttonText: 'QUIERO CRECIMIENTO', interest: 'DIGITAL_EMPLOYEE', accent: '#22D3EE',
            isPopular: true, isFrom: false,
        },
        {
            name: 'Multisede',
            description: 'Para operaciones con varias sedes o líneas que necesitan cubrir picos de temporada alta.',
            setupPrice: '6.500.000', price: '2.900.000', monthlyLimit: 3500,
            extraConversationPrice: '300', successFee: '1,2% sobre cada venta cerrada por el agente', lines: '6 líneas de WhatsApp',
            buttonText: 'HABLAR DE MULTISEDE', interest: 'ENTERPRISE', accent: '#F59E0B',
            isPopular: false, isFrom: true,
        },
    ],
    en: [
        {
            name: 'Starter',
            description: "For small businesses that are losing customers today by not responding in time.",
            setupPrice: '1.900.000', price: '690.000', monthlyLimit: 400,
            extraConversationPrice: '500', successFee: null, lines: '1 WhatsApp line',
            buttonText: 'START WITH STARTER', interest: 'PILOT', accent: '#2DD4BF',
            isPopular: false, isFrom: false,
        },
        {
            name: 'Growth',
            description: "For agencies and operators with steady traffic who can no longer keep up replying by hand.",
            setupPrice: '3.200.000', price: '1.290.000', monthlyLimit: 1200,
            extraConversationPrice: '400', successFee: '1.5% of every sale closed by the agent', lines: '2 WhatsApp lines',
            buttonText: 'I WANT GROWTH', interest: 'DIGITAL_EMPLOYEE', accent: '#22D3EE',
            isPopular: true, isFrom: false,
        },
        {
            name: 'Multi-location',
            description: "For operations with multiple locations or lines that need to cover high-season peaks.",
            setupPrice: '6.500.000', price: '2.900.000', monthlyLimit: 3500,
            extraConversationPrice: '300', successFee: '1.2% of every sale closed by the agent', lines: '6 WhatsApp lines',
            buttonText: 'TALK MULTI-LOCATION', interest: 'ENTERPRISE', accent: '#F59E0B',
            isPopular: false, isFrom: true,
        },
    ],
};

// Internacional (Panamá / charter en USD): números propios de la hoja
// "Charter Panama" del modelo financiero — no una conversión de los de
// Colombia. El ticket promedio de un charter en San Blas es más alto
// (USD 3.600 – 23.100), por eso el precio es ~1,6x el equivalente
// colombiano, no una conversión de FX. El excedente por conversación
// adicional no está definido todavía para este mercado (pendiente de
// confirmar), así que no se muestra.
const pricingDataUSD: Record<'es' | 'en', PricingPlan[]> = {
    es: [
        {
            name: 'Arranque',
            description: 'Para operadores pequeños en Panamá y el Caribe que hoy pierden reservas por no responder a tiempo.',
            setupPrice: '790', price: '349', monthlyLimit: 400,
            extraConversationPrice: null, successFee: null, lines: '2 barcos / líneas incluidas',
            buttonText: 'EMPEZAR CON ARRANQUE', interest: 'PILOT', accent: '#2DD4BF',
            isPopular: false, isFrom: false,
        },
        {
            name: 'Crecimiento',
            description: 'Para operadores con flota activa y reservas constantes que ya no dan abasto respondiendo a mano.',
            setupPrice: '1.290', price: '649', monthlyLimit: 1200,
            extraConversationPrice: null, successFee: '5% sobre cada reserva cerrada por el agente', lines: '6 barcos / líneas incluidas',
            buttonText: 'QUIERO CRECIMIENTO', interest: 'DIGITAL_EMPLOYEE', accent: '#22D3EE',
            isPopular: true, isFrom: false,
        },
        {
            name: 'Multiflota',
            description: 'Para operadores con flotas grandes que necesitan cubrir toda la temporada alta sin perder una reserva.',
            setupPrice: '2.490', price: '1.490', monthlyLimit: 3500,
            extraConversationPrice: null, successFee: '4% sobre cada reserva cerrada por el agente', lines: '20 barcos / líneas incluidas',
            buttonText: 'HABLAR DE MULTIFLOTA', interest: 'ENTERPRISE', accent: '#F59E0B',
            isPopular: false, isFrom: false,
        },
    ],
    en: [
        {
            name: 'Starter',
            description: "For small operators in Panama and the Caribbean who are losing bookings today by not responding in time.",
            setupPrice: '790', price: '349', monthlyLimit: 400,
            extraConversationPrice: null, successFee: null, lines: '2 boats / lines included',
            buttonText: 'START WITH STARTER', interest: 'PILOT', accent: '#2DD4BF',
            isPopular: false, isFrom: false,
        },
        {
            name: 'Growth',
            description: "For operators with an active fleet and steady bookings who can no longer keep up replying by hand.",
            setupPrice: '1.290', price: '649', monthlyLimit: 1200,
            extraConversationPrice: null, successFee: '5% of every booking closed by the agent', lines: '6 boats / lines included',
            buttonText: 'I WANT GROWTH', interest: 'DIGITAL_EMPLOYEE', accent: '#22D3EE',
            isPopular: true, isFrom: false,
        },
        {
            name: 'Multi-fleet',
            description: "For operators with large fleets who need to cover all of high season without missing a booking.",
            setupPrice: '2.490', price: '1.490', monthlyLimit: 3500,
            extraConversationPrice: null, successFee: '4% of every booking closed by the agent', lines: '20 boats / lines included',
            buttonText: 'TALK MULTI-FLEET', interest: 'ENTERPRISE', accent: '#F59E0B',
            isPopular: false, isFrom: false,
        },
    ],
};

const uiText = {
    es: {
        tag: '// Precios',
        titlePre: 'Tu plan,',
        titleHighlight: 'a tu medida',
        subtitle: 'Gestiona, automatiza y escala tu atención al cliente con una infraestructura de IA diseñada para las necesidades reales de tu empresa.',
        billingOptions: [{ label: 'Anual', value: true }, { label: 'Mensual', value: false }],
        discountBadge: '-15%',
        marketOptions: [{ label: 'Colombia · COP', value: 'CO' as Market }, { label: 'Internacional · USD', value: 'INTL' as Market }],
        marketHint: 'Detectamos tu mercado automáticamente. Cámbialo si no es correcto.',
        perMonth: '/ mes',
        implementationSuffix: 'de implementación',
        oneTime: '(pago único)',
        billedAnnually: 'Facturado anualmente · ahorra 15%',
        upTo: (n: number) => `Hasta ${n.toLocaleString('es-CO')} conversaciones IA / mes`,
        overage: (price: string) => `Excedente: ${price} por conversación adicional`,
        successFeePrefix: 'Fee de éxito: ',
        noSuccessFee: 'Sin fee de éxito',
        bestOption: 'MEJOR OPCIÓN',
        pilotNote: 'Piloto pagado de 30 días',
        metaNote: 'Las tarifas de WhatsApp van aparte: el número y la cuenta de WhatsApp Business son tuyos, y Meta te cobra directamente cada respuesta según el país de tu cliente. Nuestro precio no las incluye.',
        roadmapPre: '¿Qué más está en construcción?',
        roadmapLink: 'Mira la hoja de ruta',
    },
    en: {
        tag: '// Pricing',
        titlePre: 'Your plan,',
        titleHighlight: 'tailored to you',
        subtitle: 'Manage, automate and scale your customer support with an AI infrastructure designed for the real needs of your business.',
        billingOptions: [{ label: 'Annual', value: true }, { label: 'Monthly', value: false }],
        discountBadge: '-15%',
        marketOptions: [{ label: 'Colombia · COP', value: 'CO' as Market }, { label: 'International · USD', value: 'INTL' as Market }],
        marketHint: "We detect your market automatically. Switch it if it's not right.",
        perMonth: '/ month',
        implementationSuffix: 'implementation',
        oneTime: '(one-time payment)',
        billedAnnually: 'Billed annually · save 15%',
        upTo: (n: number) => `Up to ${n.toLocaleString('en-US')} AI conversations / month`,
        overage: (price: string) => `Overage: ${price} per additional conversation`,
        successFeePrefix: 'Success fee: ',
        noSuccessFee: 'No success fee',
        bestOption: 'BEST VALUE',
        pilotNote: '30-day paid pilot',
        metaNote: "WhatsApp fees are separate: the number and the WhatsApp Business account are yours, and Meta bills you directly for each reply based on your customer's country. Our price doesn't include them.",
        roadmapPre: "What else is in the works?",
        roadmapLink: 'See the roadmap',
    },
};

// Heurística de mercado sin llamar a ningún servicio de geolocalización:
// Colombia es el único país con zona horaria America/Bogota. No es
// perfecta (viajeros, reloj mal configurado), por eso siempre queda un
// selector manual al lado para corregirla.
const detectMarket = (): Market => {
    try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone === 'America/Bogota' ? 'CO' : 'INTL';
    } catch {
        return 'CO';
    }
};

interface PricingProps {
    onOpenModal: (interest: InterestType) => void;
}

export const Pricing = ({ onOpenModal }: PricingProps) => {
    const { lang } = useLanguage();
    const [isYearly, setIsYearly] = useState(true);
    const [market, setMarket] = useState<Market>(detectMarket);

    const t = uiText[lang];
    const commonFeatures = commonFeaturesByLang[lang];
    const pricingPlans = (market === 'CO' ? pricingDataCO : pricingDataUSD)[lang];
    const formatMoney = (value: string, isFrom?: boolean, lowercaseFrom?: boolean) => {
        const fromWord = isFrom ? (lowercaseFrom ? (lang === 'es' ? 'desde ' : 'from ') : (lang === 'es' ? 'Desde ' : 'From ')) : '';
        return market === 'CO' ? `${fromWord}COP ${value}` : `${fromWord}$${value} USD`;
    };

    return (
        <section
            id="precios"
            className="relative w-full py-28 px-4 md:px-8 overflow-hidden"
        >
            {/* Fondo: grid + auroras */}
            <div
                className="cyber-grid absolute inset-0 pointer-events-none opacity-50"
                style={{
                    zIndex: 0,
                    maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 70%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 20%, transparent 70%)',
                }}
            />
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <div
                    className="aurora animate-aurora-b"
                    style={{
                        width: '32vw', height: '32vw',
                        top: '8%', left: '2%',
                        background: 'radial-gradient(circle, rgba(45,212,191,0.14) 0%, transparent 65%)',
                    }}
                />
                <div
                    className="aurora animate-aurora-a"
                    style={{
                        width: '30vw', height: '30vw',
                        bottom: '2%', right: '3%',
                        background: 'radial-gradient(circle, rgba(245,158,11,0.10) 0%, transparent 65%)',
                        animationDelay: '5s',
                    }}
                />
            </div>

            {/* Cabecera */}
            <div className="max-w-7xl mx-auto flex flex-col items-center mb-16 relative z-10">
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
                    className="font-display text-4xl md:text-5xl xl:text-6xl font-bold text-ink tracking-tight mb-5 text-center"
                >
                    {t.titlePre} <span className="text-gradient">{t.titleHighlight}</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="text-ink-tertiary text-center max-w-2xl mb-10 text-sm md:text-base"
                >
                    {t.subtitle}
                </motion.p>

                {/* Toggle Mensual / Anual */}
                <div className="relative flex items-center rounded-full p-1 glass-panel">
                    {t.billingOptions.map((option) => (
                        <button
                            key={option.label}
                            onClick={() => setIsYearly(option.value)}
                            className={`relative z-10 px-7 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${isYearly === option.value ? 'text-void' : 'text-ink-muted hover:text-ink-secondary'}`}
                            style={isYearly === option.value ? {
                                background: 'linear-gradient(100deg, #22D3EE, #4F8CFF)',
                                boxShadow: '0 0 20px rgba(34,211,238,0.4)',
                            } : undefined}
                        >
                            {option.label}
                            {option.value && (
                                <span className={`ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isYearly ? 'bg-void/20 text-void' : 'bg-neon-cyan/15 text-neon-cyan'}`}>
                                    {t.discountBadge}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Selector de mercado / moneda */}
                <div className="flex flex-col items-center gap-2 mt-6">
                    <div className="relative flex items-center rounded-full p-1 glass-panel">
                        {t.marketOptions.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => setMarket(option.value)}
                                className={`relative z-10 px-5 py-2 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${market === option.value ? 'text-void' : 'text-ink-muted hover:text-ink-secondary'}`}
                                style={market === option.value ? {
                                    background: 'linear-gradient(100deg, #22D3EE, #4F8CFF)',
                                    boxShadow: '0 0 20px rgba(34,211,238,0.4)',
                                } : undefined}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                    <p className="text-ink-muted text-[11px]">{t.marketHint}</p>
                </div>
            </div>

            {/* Grid de Tarjetas */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 items-stretch">
                {pricingPlans.map((plan, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 32 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                        key={plan.name}
                        whileHover={{ y: -8 }}
                        className={`relative flex flex-col h-full rounded-[2rem] p-8 overflow-hidden transition-shadow duration-500 ${plan.isPopular ? 'glass-panel-strong' : 'glass-panel'}`}
                        style={{
                            boxShadow: plan.isPopular
                                ? `0 0 60px ${plan.accent}22, 0 30px 80px rgba(2,3,10,0.6)`
                                : undefined,
                        }}
                    >
                        {/* Borde: haz animado para popular, estático para el resto */}
                        {plan.isPopular
                            ? <span className="beam-border rounded-[2rem]" />
                            : <span className="neon-edge rounded-[2rem]" style={{ opacity: 0.5 }} />
                        }
                        {plan.isPopular && <span className="glass-gloss-top" />}

                        {/* Resplandor interior con acento */}
                        <div
                            className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[120%] h-48 pointer-events-none"
                            style={{ background: `radial-gradient(ellipse, ${plan.accent}14 0%, transparent 70%)`, filter: 'blur(18px)' }}
                        />

                        {/* Badge "Mejor opción" */}
                        {plan.isPopular && (
                            <div
                                className="absolute top-6 right-6 text-[10px] font-bold tracking-widest px-3 py-1.5 rounded-full z-20 animate-pulse-glow"
                                style={{
                                    color: plan.accent,
                                    background: `${plan.accent}16`,
                                    border: `1px solid ${plan.accent}50`,
                                    boxShadow: `0 0 16px ${plan.accent}35`,
                                }}
                            >
                                {t.bestOption}
                            </div>
                        )}

                        {/* Contenido Superior */}
                        <div className="relative z-10 mb-8">
                            <h3 className="font-display text-xl font-semibold text-ink mb-2">{plan.name}</h3>
                            <p className="text-ink-tertiary text-sm min-h-10">{plan.description}</p>
                        </div>

                        {/* Precio */}
                        <div className="relative z-10 mb-6">
                            <div className="flex items-baseline gap-2 flex-wrap">
                                <span className="font-display text-4xl font-bold" style={{ color: plan.accent, textShadow: `0 0 30px ${plan.accent}50` }}>
                                    {formatMoney(plan.price, plan.isFrom)}
                                </span>
                                <span className="text-ink-muted text-sm">{t.perMonth}</span>
                            </div>
                            <p className="text-ink-tertiary text-xs mt-2">
                                + {formatMoney(plan.setupPrice, plan.isFrom, true)} {t.implementationSuffix} <span className="text-ink-muted">{t.oneTime}</span>
                            </p>
                            {plan.isPopular && isYearly && (
                                <p className="text-xs font-medium mt-2" style={{ color: plan.accent }}>{t.billedAnnually}</p>
                            )}
                        </div>

                        {/* Límite explícito de conversaciones */}
                        <div
                            className="relative z-10 mb-6 px-4 py-2.5 rounded-xl text-xs font-semibold text-center"
                            style={{ background: `${plan.accent}12`, border: `1px solid ${plan.accent}30`, color: plan.accent }}
                        >
                            {t.upTo(plan.monthlyLimit)}
                        </div>

                        {/* Lista de Features */}
                        <div className="relative z-10 flex-1 mb-6">
                            <ul className="space-y-3 text-sm text-ink-secondary">
                                {commonFeatures.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span
                                            className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                                            style={{ background: `${plan.accent}14`, border: `1px solid ${plan.accent}35` }}
                                        >
                                            <svg className="w-3 h-3" style={{ color: plan.accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                                <li className="flex items-start gap-3 text-ink-tertiary">
                                    <span className="w-5 shrink-0" />
                                    <span>{plan.lines}</span>
                                </li>
                                {plan.extraConversationPrice && (
                                    <li className="flex items-start gap-3 text-ink-tertiary">
                                        <span className="w-5 shrink-0" />
                                        <span>{t.overage(formatMoney(plan.extraConversationPrice))}</span>
                                    </li>
                                )}
                                <li className="flex items-start gap-3 text-ink-tertiary">
                                    <span className="w-5 shrink-0" />
                                    <span>{plan.successFee ? `${t.successFeePrefix}${plan.successFee}` : t.noSuccessFee}</span>
                                </li>
                            </ul>
                        </div>

                        {/* Botón */}
                        <div className="relative z-10 mt-auto pt-6" style={{ borderTop: '1px solid rgba(148,178,255,0.12)' }}>
                            <button
                                type="button"
                                onClick={() => onOpenModal(plan.interest)}
                                className="group relative w-full py-3.5 rounded-xl font-bold text-sm tracking-wide overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
                                style={
                                    plan.isPopular
                                        ? {
                                            background: 'linear-gradient(100deg, #1E5FBF 0%, #22D3EE 60%, #8B5CF6 130%)',
                                            color: '#FFFFFF',
                                            boxShadow: `0 0 28px ${plan.accent}45`,
                                        }
                                        : {
                                            background: 'rgba(255,255,255,0.04)',
                                            color: '#A5B4CF',
                                            border: `1px solid ${plan.accent}40`,
                                        }
                                }
                            >
                                {plan.isPopular && <span className="glass-shimmer" />}
                                <span className="relative z-10">{plan.buttonText}</span>
                            </button>

                            <p className="text-center text-xs text-ink-muted mt-4">{t.pilotNote}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <p className="text-center text-ink-muted text-xs mt-10 max-w-2xl mx-auto relative z-10">{t.metaNote}</p>

            <p className="text-center text-ink-muted text-xs mt-4 relative z-10">
                {t.roadmapPre}{' '}
                <a href="#hoja-de-ruta" className="text-neon-cyan hover:underline">{t.roadmapLink}</a>
            </p>
        </section>
    );
};
