import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type InterestType = 'DEMO' | 'PILOT' | 'DIGITAL_EMPLOYEE' | 'ENTERPRISE';

interface LeadModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultInterest?: InterestType;
}

export const LeadModal = ({ isOpen, onClose, defaultInterest = 'DEMO' }: LeadModalProps) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('loading');

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            company: formData.get('company'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            sector: formData.get('sector'),
            teamSize: formData.get('teamSize'),
            message: formData.get('message'),
            interest: formData.get('interest'),
            privacyConsent: formData.get('privacyConsent') === 'on',
        };

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/leads`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error('Error en la petición');
            setStatus('success');
            setTimeout(() => {
                onClose();
                setStatus('idle');
            }, 3000);
        } catch {
            setStatus('error');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[999] flex items-center justify-center px-4 py-10 overflow-y-auto">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-void/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-2xl glass-panel-strong rounded-[2rem] p-8 sm:p-10 my-auto"
                    >
                        <span className="beam-border rounded-[2rem]" />
                        <span className="glass-gloss-top" />
                        <span className="glass-grain rounded-[2rem]" />

                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-ink-muted hover:text-neon-cyan transition-colors z-20"
                        >
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
                        </button>

                        <div className="relative z-10">
                            <h2 className="font-display text-3xl font-bold tracking-tight mb-2">
                                Da el siguiente <span className="text-gradient">paso</span>
                            </h2>
                            <p className="text-ink-tertiary text-sm mb-8">
                                Déjanos tus datos y un especialista diseñará la estrategia de tus empleados digitales.
                            </p>

                            {status === 'success' ? (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-cyan/20 flex items-center justify-center border border-neon-cyan">
                                        <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">¡Solicitud recibida!</h3>
                                    <p className="text-ink-secondary">Revisa tu bandeja de entrada. Te contactaremos muy pronto.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    <input
                                        name="website"
                                        type="text"
                                        tabIndex={-1}
                                        autoComplete="off"
                                        aria-hidden="true"
                                        className="hidden"
                                    />

                                    <div className="flex flex-col gap-2 sm:col-span-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">Interés principal</label>
                                        <select name="interest" defaultValue={defaultInterest} className="input-neon rounded-xl px-4 py-3.5 text-sm appearance-none">
                                            <option value="DEMO">Solicitar Demo</option>
                                            <option value="PILOT">Empezar Piloto</option>
                                            <option value="DIGITAL_EMPLOYEE">Obtener Empleado Digital</option>
                                            <option value="ENTERPRISE">Plan Enterprise</option>
                                        </select>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">Nombre completo</label>
                                        <input name="name" required placeholder="Tu nombre" className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">Empresa</label>
                                        <input name="company" required placeholder="Nombre de tu empresa" className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">Email corporativo</label>
                                        <input name="email" type="email" required placeholder="tu@empresa.com" className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">WhatsApp / Teléfono</label>
                                        <input name="phone" required placeholder="+57 300 000 0000" className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">Sector</label>
                                        <input name="sector" required placeholder="Ej: Turismo, Salud, Inmobiliaria..." className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">Tamaño del equipo</label>
                                        <select name="teamSize" className="input-neon rounded-xl px-4 py-3.5 text-sm appearance-none">
                                            <option value="">Selecciona una opción</option>
                                            <option value="1-10">1 - 10 empleados</option>
                                            <option value="11-50">11 - 50 empleados</option>
                                            <option value="51-200">51 - 200 empleados</option>
                                            <option value="201+">Más de 200 empleados</option>
                                        </select>
                                    </div>

                                    <div className="flex flex-col gap-2 sm:col-span-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">Mensaje (Opcional)</label>
                                        <textarea name="message" rows={3} placeholder="¿Qué proceso te gustaría automatizar?" className="input-neon rounded-xl px-4 py-3.5 text-sm resize-none"></textarea>
                                    </div>

                                    <label className="flex items-start gap-3 ml-1 sm:col-span-2 cursor-pointer group w-fit mt-2">
                                        <input name="privacyConsent" type="checkbox" required className="checkbox-neon mt-0.5" />
                                        <span className="text-xs text-ink-tertiary group-hover:text-ink-secondary transition-colors max-w-lg">
                                            Acepto las políticas de privacidad y consiento el tratamiento de mis datos para ser contactado.
                                        </span>
                                    </label>

                                    {status === 'error' && (
                                        <p className="text-red-400 text-sm sm:col-span-2">Ocurrió un error al enviar tu solicitud. Intenta de nuevo.</p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="relative mt-2 sm:col-span-2 w-full rounded-xl px-5 py-4 overflow-hidden cursor-pointer group disabled:opacity-70 disabled:cursor-not-allowed"
                                        style={{ background: 'linear-gradient(100deg, #1E5FBF 0%, #22D3EE 55%, #8B5CF6 115%)', boxShadow: '0 0 30px rgba(34,211,238,0.30), 0 8px 24px rgba(2,3,10,0.5)' }}
                                    >
                                        <span className="glass-shimmer" />
                                        <span className="relative z-10 flex items-center justify-center gap-2 text-sm font-bold tracking-wide text-white">
                                            {status === 'loading' ? 'Enviando...' : 'Enviar solicitud'}
                                        </span>
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};
