import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export type InterestType = 'DEMO' | 'PILOT' | 'DIGITAL_EMPLOYEE' | 'ENTERPRISE';

const content = {
    es: {
        titlePre: 'Da el siguiente',
        titleHighlight: 'paso',
        subtitle: 'Déjanos tus datos y un especialista diseñará la estrategia de tus empleados digitales.',
        successTitle: '¡Solicitud recibida!',
        successBody: 'Revisa tu bandeja de entrada. Te contactaremos muy pronto.',
        interestLabel: 'Interés principal',
        interestOptions: [
            { value: 'DEMO', label: 'Solicitar Demo' },
            { value: 'PILOT', label: 'Empezar Piloto' },
            { value: 'DIGITAL_EMPLOYEE', label: 'Obtener Empleado Digital' },
            { value: 'ENTERPRISE', label: 'Plan Enterprise' },
        ],
        nameLabel: 'Nombre completo',
        namePlaceholder: 'Tu nombre',
        companyLabel: 'Empresa',
        companyPlaceholder: 'Nombre de tu empresa',
        emailLabel: 'Email corporativo',
        emailPlaceholder: 'tu@empresa.com',
        phoneLabel: 'WhatsApp / Teléfono',
        phonePlaceholder: '+57 300 000 0000',
        sectorLabel: 'Sector',
        sectorPlaceholder: 'Ej: Turismo, Salud, Inmobiliaria...',
        teamSizeLabel: 'Tamaño del equipo',
        teamSizeOptions: [
            { value: '', label: 'Selecciona una opción' },
            { value: '1-10', label: '1 - 10 empleados' },
            { value: '11-50', label: '11 - 50 empleados' },
            { value: '51-200', label: '51 - 200 empleados' },
            { value: '201+', label: 'Más de 200 empleados' },
        ],
        messageLabel: 'Mensaje (Opcional)',
        messagePlaceholder: '¿Qué proceso te gustaría automatizar?',
        privacyConsent: 'Acepto las políticas de privacidad y consiento el tratamiento de mis datos para ser contactado.',
        errorMessage: 'Ocurrió un error al enviar tu solicitud. Intenta de nuevo.',
        sending: 'Enviando...',
        submit: 'Enviar solicitud',
    },
    en: {
        titlePre: 'Take the next',
        titleHighlight: 'step',
        subtitle: 'Leave us your details and a specialist will design the strategy for your digital employees.',
        successTitle: 'Request received!',
        successBody: "Check your inbox. We'll be in touch very soon.",
        interestLabel: 'Main interest',
        interestOptions: [
            { value: 'DEMO', label: 'Request Demo' },
            { value: 'PILOT', label: 'Start Pilot' },
            { value: 'DIGITAL_EMPLOYEE', label: 'Get Digital Employee' },
            { value: 'ENTERPRISE', label: 'Enterprise Plan' },
        ],
        nameLabel: 'Full name',
        namePlaceholder: 'Your name',
        companyLabel: 'Company',
        companyPlaceholder: 'Your company name',
        emailLabel: 'Work email',
        emailPlaceholder: 'you@company.com',
        phoneLabel: 'WhatsApp / Phone',
        phonePlaceholder: '+1 555 000 0000',
        sectorLabel: 'Sector',
        sectorPlaceholder: 'E.g.: Tourism, Health, Real Estate...',
        teamSizeLabel: 'Team size',
        teamSizeOptions: [
            { value: '', label: 'Select an option' },
            { value: '1-10', label: '1 - 10 employees' },
            { value: '11-50', label: '11 - 50 employees' },
            { value: '51-200', label: '51 - 200 employees' },
            { value: '201+', label: 'More than 200 employees' },
        ],
        messageLabel: 'Message (Optional)',
        messagePlaceholder: 'What process would you like to automate?',
        privacyConsent: 'I accept the privacy policy and consent to the processing of my data to be contacted.',
        errorMessage: 'There was an error sending your request. Please try again.',
        sending: 'Sending...',
        submit: 'Send request',
    },
};

interface LeadModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultInterest?: InterestType;
}

export const LeadModal = ({ isOpen, onClose, defaultInterest = 'DEMO' }: LeadModalProps) => {
    const { lang } = useLanguage();
    const t = content[lang];
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    /* Bloquea el scroll de la landing mientras el modal está abierto */
    useEffect(() => {
        if (!isOpen) return;
        const original = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = original; };
    }, [isOpen]);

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
                                {t.titlePre} <span className="text-gradient">{t.titleHighlight}</span>
                            </h2>
                            <p className="text-ink-tertiary text-sm mb-8">
                                {t.subtitle}
                            </p>

                            {status === 'success' ? (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-neon-cyan/20 flex items-center justify-center border border-neon-cyan">
                                        <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{t.successTitle}</h3>
                                    <p className="text-ink-secondary">{t.successBody}</p>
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
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.interestLabel}</label>
                                        <select name="interest" defaultValue={defaultInterest} className="input-neon rounded-xl px-4 py-3.5 text-sm appearance-none">
                                            {t.interestOptions.map((option) => (
                                                <option key={option.value} value={option.value}>{option.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.nameLabel}</label>
                                        <input name="name" required placeholder={t.namePlaceholder} className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.companyLabel}</label>
                                        <input name="company" required placeholder={t.companyPlaceholder} className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.emailLabel}</label>
                                        <input name="email" type="email" required placeholder={t.emailPlaceholder} className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.phoneLabel}</label>
                                        <input name="phone" required placeholder={t.phonePlaceholder} className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.sectorLabel}</label>
                                        <input name="sector" required placeholder={t.sectorPlaceholder} className="input-neon rounded-xl px-4 py-3.5 text-sm" />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.teamSizeLabel}</label>
                                        <select name="teamSize" className="input-neon rounded-xl px-4 py-3.5 text-sm appearance-none">
                                            {t.teamSizeOptions.map((option) => (
                                                <option key={option.value} value={option.value}>{option.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="flex flex-col gap-2 sm:col-span-2">
                                        <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-tertiary ml-1">{t.messageLabel}</label>
                                        <textarea name="message" rows={3} placeholder={t.messagePlaceholder} className="input-neon rounded-xl px-4 py-3.5 text-sm resize-none"></textarea>
                                    </div>

                                    <label className="flex items-start gap-3 ml-1 sm:col-span-2 cursor-pointer group w-fit mt-2">
                                        <input name="privacyConsent" type="checkbox" required className="checkbox-neon mt-0.5" />
                                        <span className="text-xs text-ink-tertiary group-hover:text-ink-secondary transition-colors max-w-lg">
                                            {t.privacyConsent}
                                        </span>
                                    </label>

                                    {status === 'error' && (
                                        <p className="text-red-400 text-sm sm:col-span-2">{t.errorMessage}</p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="relative mt-2 sm:col-span-2 w-full rounded-xl px-5 py-4 overflow-hidden cursor-pointer group disabled:opacity-70 disabled:cursor-not-allowed"
                                        style={{ background: 'linear-gradient(100deg, #1E5FBF 0%, #22D3EE 55%, #8B5CF6 115%)', boxShadow: '0 0 30px rgba(34,211,238,0.30), 0 8px 24px rgba(2,3,10,0.5)' }}
                                    >
                                        <span className="glass-shimmer" />
                                        <span className="relative z-10 flex items-center justify-center gap-2 text-sm font-bold tracking-wide text-white">
                                            {status === 'loading' ? t.sending : t.submit}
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
