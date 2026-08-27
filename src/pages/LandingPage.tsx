import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../sections/Hero';
import { Navbar } from '../components/Navbar';
import { ValueProps } from '../sections/ValueProps';
import { Pricing } from '../sections/Pricing';
import { Roadmap } from '../sections/Roadmap';
import { Footer } from '../sections/Footer';
import { LeadModal } from '../components/LeadModal';
import type { InterestType } from '../components/LeadModal';

/* Barra de progreso de scroll con energía neón */
function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-[200] h-[2.5px] pointer-events-none">
            <div
                className="h-full transition-all duration-150 ease-out"
                style={{
                    width: `${scrollProgress}%`,
                    background: 'linear-gradient(90deg, #1E5FBF, #22D3EE, #8B5CF6)',
                    boxShadow: '0 0 12px rgba(34,211,238,0.7), 0 0 28px rgba(139,92,246,0.4)',
                }}
            />
        </div>
    );
}

/* Estrellas fijas del fondo global */
const stars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left: `${(i * 41 + 11) % 100}%`,
    top: `${(i * 59 + 5) % 100}%`,
    size: (i % 3) + 1,
    delay: `${(i * 0.37) % 3.4}s`,
}));

export const LandingPage = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalInterest, setModalInterest] = useState<InterestType>('DEMO');

    const openLeadModal = (interest: InterestType) => {
        setModalInterest(interest);
        setIsModalOpen(true);
    };

    /* Cursor glow que sigue al mouse */
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (cursorRef.current) {
                cursorRef.current.style.left = `${e.clientX}px`;
                cursorRef.current.style.top = `${e.clientY}px`;
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    /* Scroll a sección cuando se llega con hash (ej. /#precios) */
    useEffect(() => {
        if (location.hash) {
            const el = document.querySelector(location.hash);
            if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
        }
    }, [location]);

    return (
        <>
            {/* Cursor glow — refracción que sigue al mouse */}
            <div ref={cursorRef} className="cursor-glow hidden md:block" />

            <ScrollProgress />

            <LeadModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                defaultInterest={modalInterest}
            />

            <main className="relative min-h-screen overflow-x-hidden bg-void text-ink font-sans antialiased">

                {/* ── Capa de fondo: auroras + grid + estrellas ── */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                    {/* Grid cyber con fade radial */}
                    <div
                        className="cyber-grid absolute inset-0 opacity-70"
                        style={{
                            maskImage: 'radial-gradient(ellipse 100% 70% at 50% 0%, black 25%, transparent 70%)',
                            WebkitMaskImage: 'radial-gradient(ellipse 100% 70% at 50% 0%, black 25%, transparent 70%)',
                        }}
                    />

                    {/* Auroras de energía */}
                    <div
                        className="aurora animate-aurora-a"
                        style={{
                            width: '50vw', height: '50vw',
                            top: '-20%', left: '-12%',
                            background: 'radial-gradient(circle, rgba(30,95,191,0.28) 0%, transparent 65%)',
                        }}
                    />
                    <div
                        className="aurora animate-aurora-b"
                        style={{
                            width: '42vw', height: '42vw',
                            top: '8%', right: '-14%',
                            background: 'radial-gradient(circle, rgba(139,92,246,0.20) 0%, transparent 65%)',
                        }}
                    />
                    <div
                        className="aurora animate-aurora-c"
                        style={{
                            width: '38vw', height: '38vw',
                            top: '45%', left: '20%',
                            background: 'radial-gradient(circle, rgba(34,211,238,0.13) 0%, transparent 65%)',
                        }}
                    />
                    <div
                        className="aurora animate-aurora-b"
                        style={{
                            width: '34vw', height: '34vw',
                            bottom: '-10%', right: '10%',
                            background: 'radial-gradient(circle, rgba(217,70,239,0.12) 0%, transparent 65%)',
                            animationDelay: '6s',
                        }}
                    />

                    {/* Campo de estrellas */}
                    {stars.map((s) => (
                        <span
                            key={s.id}
                            className="absolute rounded-full bg-white animate-twinkle"
                            style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
                        />
                    ))}
                </div>

                {/* Contenido — sobre el fondo */}
                <div className="relative" style={{ zIndex: 1 }}>
                    <Navbar onOpenModal={() => openLeadModal('DEMO')} />
                    <Hero onOpenModal={() => openLeadModal('DIGITAL_EMPLOYEE')} />
                    <ValueProps />
                    <Pricing onOpenModal={openLeadModal} />
                    <Roadmap />
                    <Footer onOpenModal={() => openLeadModal('DEMO')} />
                </div>
            </main>
        </>
    );
};
