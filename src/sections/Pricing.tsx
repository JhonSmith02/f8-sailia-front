import { useState } from 'react';
import { motion } from 'framer-motion';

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
            'WhatsApp',
            'Dashboard básico para supervisar en tiempo real el rendimiento de tu empleado digital',
            'Soporte',
            'Actualización periódica de la información'
        ],
        buttonText: 'EMPEZAR PILOTO',
        accent: '#2E8F8A',
        accentSoft: 'rgba(46, 143, 138, 0.12)',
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
            'Cierre automático de ventas cuando el flujo lo permita',
            'Seguimiento automático a clientes',
            'Recordatorios automáticos',
            'Integración con CRM',
            'Dashboard avanzado para supervisar en tiempo real el rendimiento de tu empleado digital',
            'Integración en WhatsApp, Instagram y Web',
            'Soporte prioritario 24/7'
        ],
        buttonText: 'OBTENER EMPLEADO DIGITAL',
        accent: '#1E5FBF',
        accentSoft: 'rgba(30, 95, 191, 0.14)',
        isPopular: true,
    },
    {
        name: 'Enterprise',
        description: 'Diseñado para empresas que necesitan un empleado digital adaptado completamente a sus procesos internos.',
        price: 'Cotización',
        features: [
            'Integraciones con sistemas existentes',
            'ERP',
            'APIs privadas',
            'Dashboards exclusivos',
            'KPIs personalizados',
            'Automatizaciones a medida',
            'Flujos comerciales específicos',
            'Múltiples sedes',
            'Múltiples empleados digitales',
            'Soporte prioritario',
            'Infraestructura dedicada (si el cliente la requiere)',
            'Desarrollo de nuevas funcionalidades',
            'Múltiples agentes conectados',
            'Acceso a API para integraciones',
            'Manejo de permisos multicuenta',
            'Asesor de cuenta dedicado'
        ],
        buttonText: 'CONTACTAR VENTAS',
        accent: '#B8895A',
        accentSoft: 'rgba(184, 137, 90, 0.12)',
        isPopular: false,
    }
];

export const Pricing = () => {
    const [isYearly, setIsYearly] = useState(true);

    return (
        <section
            id="precios"
            className="relative w-full py-24 px-4 md:px-8 overflow-hidden"
        >
            {/* Fondo: grilla sutil + orbes de acento visibles (z-index:0) */}
            <div className="absolute inset-0 pointer-events-none" style={{
                zIndex: 0,
                backgroundImage: 'linear-gradient(to right, rgba(20,33,61,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,33,61,0.035) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
            }} />
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <div
                    className="glass-orb animate-float-slow"
                    style={{
                        width: '34vw', height: '34vw',
                        top: '10%', left: '3%',
                        background: 'radial-gradient(circle, rgba(46,143,138,0.22) 0%, transparent 65%)',
                    }}
                />
                <div
                    className="glass-orb animate-float-medium"
                    style={{
                        width: '30vw', height: '30vw',
                        bottom: '5%', right: '5%',
                        background: 'radial-gradient(circle, rgba(184,137,90,0.20) 0%, transparent 65%)',
                        animationDelay: '5s',
                    }}
                />
            </div>

            {/* Cabecera de la sección */}
            <div className="max-w-7xl mx-auto flex flex-col items-center mb-16 relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold text-ink tracking-tight mb-4 text-center"
                >
                    Tu plan, a tu medida
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-ink-tertiary text-center max-w-2xl mb-10 text-sm md:text-base"
                >
                    Gestiona, automatiza y escala tu atención al cliente con una infraestructura de IA diseñada para las necesidades reales de tu empresa.
                </motion.p>

                {/* Toggle Mensual / Anual — Liquid Glass pill */}
                <div className="relative flex items-center rounded-full p-1 liquid-glass">
                    <span className="liquid-glass-edge rounded-full" />
                    <motion.button
                        onClick={() => setIsYearly(true)}
                        className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isYearly ? 'bg-white text-ink shadow-md' : 'text-ink-muted hover:text-ink-secondary'}`}
                    >
                        Anual
                    </motion.button>
                    <motion.button
                        onClick={() => setIsYearly(false)}
                        className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${!isYearly ? 'bg-white text-ink shadow-md' : 'text-ink-muted hover:text-ink-secondary'}`}
                    >
                        Mensual
                    </motion.button>
                </div>
            </div>

            {/* Grid de Tarjetas */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {pricingPlans.map((plan, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                        key={plan.name}
                        className="relative flex flex-col h-full rounded-[2rem] p-8 overflow-hidden transition-all duration-400 hover:-translate-y-1.5"
                        style={{
                            background: plan.isPopular ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.42)',
                            backdropFilter: 'blur(24px) saturate(180%)',
                            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                            border: '1px solid rgba(255, 255, 255, 0.45)',
                            boxShadow: plan.isPopular
                                ? `inset 0 1.5px 2px rgba(255,255,255,0.8), 0 0 50px rgba(30, 95, 191, 0.15), 0 12px 40px rgba(20, 33, 61, 0.06)`
                                : 'inset 0 1px 1.5px rgba(255,255,255,0.7), 0 12px 36px rgba(20, 33, 61, 0.05)',
                        }}
                    >
                        {/* Borde especular Liquid Glass */}
                        <span className="liquid-glass-edge rounded-[2rem]" />
                        {plan.isPopular && <span className="glass-gloss-top rounded-[2rem]" />}

                        {/* Resplandor interior inferior con acento */}
                        <div
                            className="absolute bottom-0 left-0 right-0 h-1/2 pointer-events-none"
                            style={{ background: `linear-gradient(to top, ${plan.accentSoft} 0%, transparent 100%)` }}
                        ></div>

                        {/* Badge "Mejor opción" */}
                        {plan.isPopular && (
                            <div
                                className="absolute top-6 right-6 text-xs font-bold px-3 py-1 rounded-full z-20"
                                style={{
                                    color: plan.accent,
                                    background: `${plan.accent}15`,
                                    backdropFilter: 'blur(8px)',
                                    border: `1px solid ${plan.accent}40`,
                                    boxShadow: `0 0 12px ${plan.accent}25`,
                                }}
                            >
                                MEJOR OPCIÓN
                            </div>
                        )}

                        {/* Contenido Superior */}
                        <div className="relative z-10 mb-8">
                            <h3 className="text-xl font-semibold text-ink mb-2">{plan.name}</h3>
                            <p className="text-ink-tertiary text-sm h-10">{plan.description}</p>
                        </div>

                        {/* Lista de Features */}
                        <div className="relative z-10 flex-1 mb-8">
                            <ul className="space-y-3.5 text-sm text-[#3F4A5C]">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <svg className="w-5 h-5 shrink-0" style={{ color: plan.accent }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Precio y Botón */}
                        <div className="relative z-10 mt-auto border-t pt-6" style={{ borderColor: 'rgba(150, 175, 200, 0.25)' }}>
                            <div className="flex items-baseline gap-2 mb-6">
                                {plan.price !== 'Cotización' ? (
                                    <>
                                        <span className="text-4xl font-bold text-ink">${plan.price}</span>
                                        <span className="text-ink-faint text-sm">/ mes</span>
                                    </>
                                ) : (
                                    <span className="text-3xl font-bold text-ink">Cotización a medida</span>
                                )}
                            </div>

                            {plan.isPopular && isYearly && plan.price !== 'Cotización' && (
                                <p className="text-xs font-medium mb-4 text-right" style={{ color: plan.accent }}>Facturado anualmente</p>
                            )}

                            <button
                                className="group relative w-full py-3 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 overflow-hidden"
                                style={
                                    plan.isPopular
                                        ? {
                                            background: 'linear-gradient(135deg, #1E5FBF 0%, #2E7DE1 100%)',
                                            color: '#FFFFFF',
                                            boxShadow: '0 0 20px rgba(30, 95, 191, 0.25)',
                                        }
                                        : {
                                            background: 'rgba(150, 175, 200, 0.08)',
                                            color: '#3F4A5C',
                                            border: '1px solid rgba(150, 175, 200, 0.25)',
                                        }
                                }
                            >
                                {plan.isPopular && <span className="glass-shimmer animate-shimmer" />}
                                <span className="relative z-10">{plan.buttonText}</span>
                            </button>

                            {plan.price !== 'Cotización' && (
                                <p className="text-center text-xs text-ink-faint mt-4">7 días de prueba gratis</p>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};