import { useState } from 'react';
import { motion } from 'framer-motion';
import type { InterestType } from '../components/LeadModal';

const pricingPlans = [
    {
        name: 'Piloto',
        description: 'Pensado para pequeños negocios que quieren dejar de perder clientes por no responder.',
        price: '149',
        features: [
            '1 Empleado digital',
            'Atención automática por WhatsApp 24/7',
            'Respuestas basadas en la información de tu empresa',
            'Respuestas a mensajes de texto y audios',
            'Preguntas frecuentes ilimitadas',
            'Consulta de precios',
            'Envío de imágenes',
            'Escalamiento a un asesor cuando sea necesario',
            'Estadísticas de conversaciones',
            'Dashboard básico en tiempo real',
            'Soporte',
            'Actualización periódica de la información'
        ],
        buttonText: 'EMPEZAR PILOTO',
        interest: 'PILOT' as const,
        accent: '#2DD4BF',
        isPopular: false,
    },
    {
        name: 'Premium',
        description: 'Construido para agencias, clínicas y negocios que escalan su atención en WhatsApp.',
        price: '299',
        features: [
            'Todo lo del plan Piloto',
            'Cotizaciones automáticas',
            'Calificación de clientes (Lead Scoring)',
            'Consulta de disponibilidad',
            'Agenda de citas',
            'Consulta del calendario',
            'Cierre automático de ventas',
            'Seguimiento automático a clientes',
            'Recordatorios automáticos',
            'Integración con CRM',
            'Dashboard avanzado en tiempo real',
            'WhatsApp, Instagram y Web',
            'Soporte prioritario 24/7'
        ],
        buttonText: 'OBTENER EMPLEADO DIGITAL',
        interest: 'DIGITAL_EMPLOYEE' as const,
        accent: '#22D3EE',
        isPopular: true,
    },
    {
        name: 'Enterprise',
        description: 'Diseñado para empresas que necesitan un empleado digital adaptado completamente a sus procesos internos.',
        price: 'Cotización',
        features: [
            'Integraciones con sistemas existentes',
            'ERP y APIs privadas',
            'Dashboards exclusivos',
            'KPIs personalizados',
            'Automatizaciones a medida',
            'Flujos comerciales específicos',
            'Múltiples sedes',
            'Múltiples empleados digitales',
            'Soporte prioritario',
            'Infraestructura dedicada',
            'Desarrollo de nuevas funcionalidades',
            'Múltiples agentes conectados',
            'Acceso a API para integraciones',
            'Permisos multicuenta',
            'Asesor de cuenta dedicado'
        ],
        buttonText: 'CONTACTAR VENTAS',
        interest: 'ENTERPRISE' as const,
        accent: '#F59E0B',
        isPopular: false,
    }
];

interface PricingProps { // o HeroProps
    onOpenModal: (interest: InterestType) => void;
}

export const Pricing = ({ onOpenModal }: PricingProps) => {
    const [isYearly, setIsYearly] = useState(true);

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
                    // Precios
                </motion.span>
                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.05 }}
                    className="font-display text-4xl md:text-5xl xl:text-6xl font-bold text-ink tracking-tight mb-5 text-center"
                >
                    Tu plan, <span className="text-gradient">a tu medida</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                    className="text-ink-tertiary text-center max-w-2xl mb-10 text-sm md:text-base"
                >
                    Gestiona, automatiza y escala tu atención al cliente con una infraestructura de IA diseñada para las necesidades reales de tu empresa.
                </motion.p>

                {/* Toggle Mensual / Anual */}
                <div className="relative flex items-center rounded-full p-1 glass-panel">
                    {[
                        { label: 'Anual', value: true },
                        { label: 'Mensual', value: false },
                    ].map((option) => (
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
                                    -20%
                                </span>
                            )}
                        </button>
                    ))}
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
                                MEJOR OPCIÓN
                            </div>
                        )}

                        {/* Contenido Superior */}
                        <div className="relative z-10 mb-8">
                            <h3 className="font-display text-xl font-semibold text-ink mb-2">{plan.name}</h3>
                            <p className="text-ink-tertiary text-sm min-h-10">{plan.description}</p>
                        </div>

                        {/* Precio */}
                        <div className="relative z-10 mb-8">
                            {plan.price !== 'Cotización' ? (
                                <div className="flex items-baseline gap-2">
                                    <span className="font-display text-5xl font-bold" style={{ color: plan.accent, textShadow: `0 0 30px ${plan.accent}50` }}>
                                        ${plan.price}
                                    </span>
                                    <span className="text-ink-muted text-sm">/ mes</span>
                                </div>
                            ) : (
                                <span className="font-display text-3xl font-bold" style={{ color: plan.accent, textShadow: `0 0 30px ${plan.accent}50` }}>
                                    A medida
                                </span>
                            )}
                            {plan.isPopular && isYearly && plan.price !== 'Cotización' && (
                                <p className="text-xs font-medium mt-2" style={{ color: plan.accent }}>Facturado anualmente · ahorra 20%</p>
                            )}
                        </div>

                        {/* Lista de Features */}
                        <div className="relative z-10 flex-1 mb-8">
                            <ul className="space-y-3 text-sm text-ink-secondary">
                                {plan.features.map((feature, i) => (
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

                            {plan.price !== 'Cotización' && (
                                <p className="text-center text-xs text-ink-muted mt-4">7 días de prueba gratis</p>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};
