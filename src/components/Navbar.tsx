import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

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
            
            {/* LA PÍLDORA (El Navbar en sí)
              pointer-events-auto reactiva los clics dentro de la barra.
              La transición maneja el cambio suave de transparente a cristal líquido.
            */}
            <motion.nav 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`
                    pointer-events-auto flex items-center justify-between gap-8 px-6 py-3 rounded-full transition-all duration-300 ease-in-out
                    ${isScrolled 
                        ? 'bg-[#0a0a0a]/70 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] border border-white/10' 
                        : 'bg-transparent border-transparent'
                    }
                `}
            >
                {/* LOGO */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg">
                        S
                    </div>
                    <span className="text-slate-100 font-semibold tracking-wide hidden sm:block">
                        Sailia
                    </span>
                </div>

                {/* ENLACES (Inspirados en tu imagen) */}
                <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
                    <a href="#soluciones" className="hover:text-white transition-colors">Soluciones</a>
                    <a href="#integraciones" className="hover:text-white transition-colors">Integraciones</a>
                    <a href="#precios" className="hover:text-white transition-colors">Precios</a>
                </div>

                {/* BOTÓN CON BORDE DEGRADADO (Como tu imagen de referencia) */}
                <button className="relative group cursor-pointer">
                    {/* Borde degradado generado con un padding de 1px */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-purple-500 to-orange-400 rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Relleno oscuro interior del botón */}
                    <div className="relative flex items-center justify-center bg-[#111] hover:bg-transparent transition-colors duration-300 rounded-full px-5 py-2 m-[1px]">
                        <span className="text-sm font-medium text-white tracking-wide">
                            Obtener Sailia
                        </span>
                    </div>
                </button>
            </motion.nav>
        </header>
    );
};