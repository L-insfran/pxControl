import { useEffect, useRef, useState } from 'react';

export const HeaderComponent = () => {
  const [scrolled, setScrolled] = useState(false);
  const scrollTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      
      scrollTimeout.current = setTimeout(() => {
        setScrolled(window.scrollY > 10);
      }, 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white transition-all duration-300 ${scrolled ? 'py-2 shadow-lg' : 'py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          {/* Logo y nombre - Versión compacta */}
          <div className="flex items-center">
            <div className={`bg-gradient-to-r from-cyan-500 to-blue-500 ${scrolled ? 'p-1' : 'p-2'} rounded-lg mr-3 transition-all duration-300 shadow-md`}>
              <div className="relative w-20 h-10 md:w-24 md:h-12">
                <img
                  src="/logopx.webp"
                  alt="PxControl"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h1 className={`font-bold ${scrolled ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'} transition-all duration-300`}>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">SOLUCIONES INDUSTRIALES</span>
            </h1>
          </div>

          {/* Menú de navegación compacto */}
          <nav className="hidden md:flex space-x-6">
            <a href="#servicios" className="text-sm hover:text-cyan-300 transition-colors duration-200 font-medium">Servicios</a>
            <a href="#nosotros" className="text-sm hover:text-cyan-300 transition-colors duration-200 font-medium">Nosotros</a>
            <a href="#contacto" className="text-sm hover:text-cyan-300 transition-colors duration-200 font-medium">Contacto</a>
          </nav>
        </div>

        {/* Texto principal - Versión ultra compacta */}
        <div 
          className={`transition-all duration-300 overflow-hidden ${scrolled ? 'max-h-0 opacity-0' : 'max-h-[180px] opacity-100 mt-2'}`}
          style={{ transitionProperty: 'opacity, max-height' }}
        >
          <h2 className="text-lg md:text-xl font-bold mb-2">
            Emprenda su camino a la Industria Digital
          </h2>
          <p className="text-sm md:text-base max-w-3xl opacity-90 leading-snug">
            Especialistas en Automatización de Procesos, Desarrollo de Software, Cloud e IoT (Industria 4.0).
          </p>
          
          <button className="mt-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-1 px-4 rounded text-sm transition-all duration-300 shadow-md hover:shadow-lg">
            <a href="#contacto">Contáctanos</a>
          </button>
        </div>
      </div>
    </header>
  );
};