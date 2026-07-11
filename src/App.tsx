import { useEffect, useRef, useState } from 'react';
import { Hero } from './sections/Hero';
import { Navbar } from './components/Navbar';
import { ValueProps } from './sections/ValueProps';
import { Pricing } from './sections/Pricing';
import { Footer } from './sections/Footer';

function ScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            const current = window.scrollY;
            setScrollProgress(total > 0 ? (current / total) * 100 : 0);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-[200] h-[3px] pointer-events-none">
            <div
                className="h-full transition-all duration-150 ease-out"
                style={{
                    width: `${scrollProgress}%`,
                    background: 'linear-gradient(90deg, #1E5FBF, #6FA8DC, #C7D3DE)',
                    boxShadow: '0 0 8px rgba(30,95,191,0.4), 0 0 16px rgba(110,168,220,0.2)',
                }}
            />
        </div>
    );
}

function App() {
    const cursorRef = useRef<HTMLDivElement>(null);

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

    return (
        <>
            {/* Cursor glow — sigue al mouse, crea refracción líquida interactiva */}
            <div ref={cursorRef} className="cursor-glow hidden md:block" />

            {/* Barra de progreso de scroll con glow */}
            <ScrollProgress />

            <main className="relative min-h-screen overflow-x-hidden text-ink font-sans antialiased">
                {/* ── Capa de fondo: orbes líquidos VISIBLES ──
                    z-0: fondo. main es transparente (body tiene #F4F7FA).
                    Los orbes flotan sobre el body y detrás del contenido. */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                    <div
                        className="glass-orb animate-orb-a"
                        style={{
                            width: '45vw', height: '45vh',
                            top: '-8%', left: '-6%',
                            background: 'radial-gradient(circle, rgba(110,168,220,0.55) 0%, rgba(110,168,220,0.18) 45%, transparent 70%)',
                        }}
                    />
                    <div
                        className="glass-orb animate-orb-b"
                        style={{
                            width: '40vw', height: '50vh',
                            top: '15%', right: '-8%',
                            background: 'radial-gradient(circle, rgba(46,143,138,0.40) 0%, rgba(46,143,138,0.10) 45%, transparent 70%)',
                            animationDelay: '4s',
                        }}
                    />
                    <div
                        className="glass-orb animate-orb-c"
                        style={{
                            width: '38vw', height: '42vh',
                            bottom: '5%', left: '8%',
                            background: 'radial-gradient(circle, rgba(199,211,222,0.6) 0%, rgba(199,211,222,0.15) 45%, transparent 70%)',
                            animationDelay: '8s',
                        }}
                    />
                    <div
                        className="glass-orb animate-orb-b"
                        style={{
                            width: '32vw', height: '38vh',
                            top: '50%', right: '12%',
                            background: 'radial-gradient(circle, rgba(61,79,145,0.35) 0%, rgba(61,79,145,0.08) 45%, transparent 70%)',
                            animationDelay: '12s',
                        }}
                    />
                </div>

                {/* Contenido — z-10 para estar sobre los orbes */}
                <div className="relative" style={{ zIndex: 1 }}>
                    <Navbar />
                    <Hero />
                    <ValueProps />
                    <Pricing />
                    <Footer />
                </div>
            </main>
        </>
    )
}

export default App