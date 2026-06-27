import { useState } from 'react';
import { motion } from 'framer-motion';

// 1. ESTRUCTURA DE DATOS PARA LOS PLANES
// Usamos el contexto de tu SaaS B2B para que el texto tenga sentido real.
const pricingPlans = [
    {
        name: 'Piloto',
        description: 'Ideal para independientes o negocios pequeños dando su primer paso en IA.',
        price: '149',
        features: [
            '1 Agente de IA',
            'Hasta 500 chats / mes',
            'Integración en sitio web',
            'Entrenamiento con 5 PDFs',
            'Soporte por email'
        ],
        buttonText: 'EMPEZAR PILOTO',
        glowColor: 'from-emerald-500/20', // Resplandor verde
        isPopular: false,
    },
    {
        name: 'Agencia',
        description: 'Construido para agencias y clínicas que escalan su atención en WhatsApp.',
        price: '299',
        features: [
            'Todo lo del plan Piloto',
            'Integración WhatsApp Cloud API',
            'Chats y cotizaciones ilimitadas',
            'Panel de métricas (Dashboard)',
            'Soporte prioritario 24/7'
        ],
        buttonText: 'OBTENER AGENCIA',
        glowColor: 'from-purple-500/20', // Resplandor morado (Destacado)
        isPopular: true,
    },
    {
        name: 'Enterprise',
        description: 'Perfecto para grandes operadores, hoteles y automatizaciones a medida.',
        price: 'Custom',
        features: [
            'Todo lo del plan Agencia',
            'Múltiples agentes conectados',
            'Acceso a API para integraciones',
            'Manejo de permisos multicuenta',
            'Asesor de cuenta dedicado'
        ],
        buttonText: 'CONTACTAR VENTAS',
        glowColor: 'from-orange-500/20', // Resplandor naranja cálido
        isPopular: false,
    }
];

export const Pricing = () => {
    const [isYearly, setIsYearly] = useState(true);

    return (
        // El fondo base es tu negro absoluto, y añadimos el grid sutil con CSS puro en el background
        <section
            id="precios"
            className="relative w-full py-24 px-4 md:px-8 bg-[#020205]"
            style={{
                backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
            }}
        >
            {/* Cabecera de la sección */}
            <div className="max-w-7xl mx-auto flex flex-col items-center mb-16 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-100 font-serif tracking-tight mb-4 text-center">
                    Tu plan, a tu medida
                </h2>
                <p className="text-slate-400 text-center max-w-2xl mb-10 text-sm md:text-base">
                    Gestiona, automatiza y escala tu atención al cliente con una infraestructura de IA diseñada para las necesidades reales de tu empresa.
                </p>

                {/* Toggle Mensual / Anual */}
                <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1 backdrop-blur-md">
                    <button
                        onClick={() => setIsYearly(true)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isYearly ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        Anual
                    </button>
                    <button
                        onClick={() => setIsYearly(false)}
                        className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${!isYearly ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                        Mensual
                    </button>
                </div>
            </div>

            {/* Grid de Tarjetas */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {pricingPlans.map((plan, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        key={plan.name}
                        className={`relative flex flex-col h-full bg-[#0a0a0c]/80 backdrop-blur-xl rounded-3xl p-8 border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${plan.isPopular
                                ? 'border-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.1)]'
                                : 'border-white/10 hover:border-white/20'
                            }`}
                    >
                        {/* El Resplandor interior inferior (Inner Glow) */}
                        <div className={`absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t ${plan.glowColor} to-transparent opacity-40 pointer-events-none`}></div>

                        {/* Badge de "Mejor opción" */}
                        {plan.isPopular && (
                            <div className="absolute top-6 right-6 bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full">
                                BEST CHOICE
                            </div>
                        )}

                        {/* Contenido Superior */}
                        <div className="relative z-10 mb-8">
                            <h3 className="text-xl font-semibold text-slate-100 mb-2">{plan.name}</h3>
                            <p className="text-slate-400 text-sm h-10">{plan.description}</p>
                        </div>

                        {/* Lista de Features */}
                        <div className="relative z-10 flex-1 mb-8">
                            <ul className="space-y-4 text-sm text-slate-300">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <svg className="w-5 h-5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Precio y Botón (Abajo) */}
                        <div className="relative z-10 mt-auto border-t border-white/10 pt-6">
                            <div className="flex items-baseline gap-2 mb-6">
                                {plan.price !== 'Custom' ? (
                                    <>
                                        <span className="text-4xl font-bold text-white">${plan.price}</span>
                                        <span className="text-slate-500 text-sm">/ {isYearly ? 'mes' : 'mes'}</span>
                                    </>
                                ) : (
                                    <span className="text-3xl font-bold text-white">Custom pricing</span>
                                )}
                            </div>

                            {plan.isPopular && isYearly && plan.price !== 'Custom' && (
                                <p className="text-emerald-400 text-xs font-medium mb-4 text-right">Facturado anualmente</p>
                            )}

                            <button className={`w-full py-3 rounded-xl font-bold text-sm tracking-wide transition-all ${plan.isPopular
                                    ? 'bg-slate-100 text-slate-950 hover:bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)]'
                                    : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10 hover:text-white'
                                }`}>
                                {plan.buttonText}
                            </button>

                            {plan.price !== 'Custom' && (
                                <p className="text-center text-xs text-slate-500 mt-4">7 días de prueba gratis</p>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};