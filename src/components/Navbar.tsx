import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import logoSailia from '../assets/image.svg';

export const Navbar = () => {
    // Estado para saber si el usuario ha bajado en la página
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Si el scroll supera los 20 píxeles, activamos el efecto liquid
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        // Contenedor fijo en la parte superior. z-[100] asegura que siempre flote sobre todo.
        <header className="fixed top-0 left-0 right-0 z-[100] flex justify-center pt-6 px-4 pointer-events-none">

            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="pointer-events-auto flex items-center justify-between gap-8 px-6 py-3 rounded-full  duration-300 ease-in-out border"
                style={
                    isScrolled
                        ? {
                            background: 'rgba(255, 255, 255, 0.65)',
                            backdropFilter: 'blur(24px)',
                            WebkitBackdropFilter: 'blur(24px)',
                            borderColor: 'rgba(150, 175, 200, 0.35)',
                            boxShadow: '0 8px 32px rgba(20, 33, 61, 0.10), 0 1px 0 rgba(255,255,255,0.8) inset',
                        }
                        : {
                            background: 'transparent',
                            borderColor: 'transparent',
                        }
                }
            >
                {/* LOGO */}
                {/* LOGO */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <div
                        className="w-9 h-9 rounded-full flex items-center justify-center shadow-lg shrink-0 overflow-hidden p-1.5"
                        style={{ background: 'linear-gradient(135deg, #1E5FBF 0%, #6FA8DC 60%, #C7D3DE 130%)' }}
                    >
                        <img
                            src={logoSailia}
                            alt="Sailia"
                            className="w-full h-full object-contain"
                            style={{ filter: 'brightness(0) invert(1)' }}
                        />
                    </div>
                </div>

                {/* ENLACES */}
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A5A72]">
                    <a href="#soluciones" className="hover:text-[#14213D] transition-colors">Soluciones</a>
                    <a href="#integraciones" className="hover:text-[#14213D] transition-colors">Integraciones</a>
                    <a href="#precios" className="hover:text-[#14213D] transition-colors">Precios</a>
                </div>

                {/* BOTÓN CON BORDE DEGRADADO AZUL/PLATA */}
                <button className="relative group cursor-pointer">
                    {/* Borde degradado generado con un padding de 1px */}
                    <div
                        className="absolute inset-0 rounded-full opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ background: 'linear-gradient(90deg, #1E5FBF 0%, #6FA8DC 50%, #C7D3DE 100%)' }}
                    ></div>

                    {/* Relleno interior del botón */}
                    <div className="relative flex items-center justify-center bg-white group-hover:bg-transparent transition-colors duration-300 rounded-full px-5 py-2 m-[1px]">
                        <span className="text-sm font-medium text-[#14213D] group-hover:text-white tracking-wide transition-colors duration-300">
                            Solicitar Demo
                        </span>
                    </div>
                </button>
            </motion.nav>
        </header>
    );
};