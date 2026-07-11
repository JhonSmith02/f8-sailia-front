import logoSailia from '../assets/image.svg';

export const Footer = () => {
    return (
        <footer className="relative w-full py-16 px-4 md:px-8 mt-12 overflow-hidden">
            {/* Orbe líquido de fondo */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
                <div
                    className="glass-orb animate-float-slow"
                    style={{
                        width: '44vw', height: '44vw',
                        bottom: '-15%', left: '30%',
                        background: 'radial-gradient(circle, rgba(30,95,191,0.18) 0%, transparent 65%)',
                    }}
                />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Tarjeta principal Liquid Glass */}
                <div className="liquid-glass-strong relative rounded-[2.5rem] p-10 md:p-14 overflow-hidden">
                    <span className="liquid-glass-edge rounded-[2.5rem]" />
                    <span className="glass-gloss-top rounded-[2.5rem]" />

                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 relative z-10">
                        {/* Logo + tagline */}
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg shrink-0 overflow-hidden p-1.5"
                                    style={{ background: 'linear-gradient(135deg, #1E5FBF 0%, #6FA8DC 60%, #C7D3DE 130%)' }}
                                >
                                    <img
                                        src={logoSailia}
                                        alt="Sailia"
                                        className="w-full h-full object-contain"
                                        style={{ filter: 'brightness(0) invert(1)' }}
                                    />
                                </div>
                                <span className="text-lg font-bold text-ink tracking-tight">Sailia</span>
                            </div>
                            <p className="text-ink-tertiary text-sm max-w-xs leading-relaxed">
                                Tu mejor vendedor no duerme. Infraestructura de IA para automatizar atención al cliente las 24 horas.
                            </p>
                        </div>

                        {/* CTA compacto */}
                        <div className="flex flex-col gap-3">
                            <button
                                className="group relative font-medium px-7 py-3.5 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98] transition-all text-sm cursor-pointer overflow-hidden"
                                style={{
                                    background: 'linear-gradient(135deg, #1E5FBF 0%, #2E7DE1 100%)',
                                    color: '#FFFFFF',
                                    boxShadow: '0 8px 24px rgba(30, 95, 191, 0.3)',
                                }}
                            >
                                <span className="glass-shimmer animate-shimmer" />
                                <span className="relative z-10">Solicitar Demo</span>
                            </button>
                        </div>
                    </div>

                    {/* Línea divisora specular */}
                    <div className="my-8 h-px relative z-10" style={{
                        background: 'linear-gradient(90deg, transparent, rgba(20,33,61,0.12), transparent)',
                    }} />

                    {/* Enlaces inferiores */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 relative z-10">
                        <nav className="flex flex-wrap gap-6 text-sm text-ink-muted">
                            <a href="#soluciones" className="hover:text-ink transition-colors duration-200">Soluciones</a>
                            <a href="#precios" className="hover:text-ink transition-colors duration-200">Precios</a>
                            <a href="#" className="hover:text-ink transition-colors duration-200">Privacidad</a>
                            <a href="#" className="hover:text-ink transition-colors duration-200">Términos</a>
                        </nav>
                        <p className="text-xs text-ink-faint">
                            © {new Date().getFullYear()} Sailia. Todos los derechos reservados.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};