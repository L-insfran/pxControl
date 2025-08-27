export const FooterComponent = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Información de la empresa - Microdatos */}
          <div className="text-center md:text-left mb-4 md:mb-0" itemScope itemType="https://schema.org/Organization">
            <link itemProp="url" href="https://www.pxcontrol.com" />
            <h2 className="text-xl md:text-2xl font-bold mb-2 flex items-center">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-500 p-2 rounded-lg mr-3 shadow-md" itemProp="logo">
                <div className="relative w-20 h-10 md:w-24 md:h-12">
                  <img
                    src="/logopx.webp"
                    alt="PxControl"
                    className="w-full h-full object-contain"
                    itemProp="image"
                  />
                </div>
              </div>
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent" itemProp="name">Soluciones Industriales</span>
            </h2>
            <p className="text-gray-300 opacity-90" itemProp="description">Expertos en automatización industrial e industria 4.0</p>
            <div itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
              <p className="text-gray-300 opacity-90 mt-1" itemProp="streetAddress">Av. Moisés Lebensohn 415</p>
              <p className="text-gray-300 opacity-90" itemProp="addressLocality">Bella Vista</p>
              <p className="text-gray-300 opacity-90" itemProp="addressRegion">Buenos Aires</p>
            </div>
          </div>

          {/* Enlaces legales y créditos */}
          <div className="text-center md:text-right">
            <p className="mb-2 text-gray-300">
              © {currentYear} <span itemProp="name">PXCONTROL Soluciones Industriales</span>. Todos los derechos reservados.
            </p>
            <p className="text-sm text-gray-300 opacity-90">
              Desarrollado por{' '}
              <a 
                href="https://www.linkedin.com/in/leandro-insfran-488409169/" 
                target="_blank" 
                rel="noopener noreferrer author"
                className="text-cyan-300 hover:text-cyan-200 transition-colors duration-200"
                aria-label="Perfil de LinkedIn del desarrollador Leandro Insfran"
                itemProp="author"
              >
                Leandro Insfran
              </a>
            </p>
          </div>
        </div>

        {/* Redes sociales */}
        <div className="flex justify-center space-x-6 mt-6">
          <a 
            href="https://www.linkedin.com/company/px-control/" 
            target="_blank" 
            rel="noopener noreferrer nofollow"
            className="text-gray-300 hover:text-cyan-300 transition-colors duration-200 transform hover:scale-110"
            aria-label="Visita nuestro perfil de LinkedIn"
            itemProp="sameAs"
          >
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>

        {/* Enlaces de navegación para móviles */}
        <nav className="md:hidden flex justify-center space-x-4 mt-6" aria-label="Navegación secundaria">
          <a href="#servicios" className="text-gray-300 hover:text-cyan-300 transition-colors duration-200 text-sm">servicios</a>
          <a href="#nosotros" className="text-gray-300 hover:text-cyan-300 transition-colors duration-200 text-sm">Nosotros</a>
          <a href="#contacto" className="text-gray-300 hover:text-cyan-300 transition-colors duration-200 text-sm">Contacto</a>
        </nav>

        {/* Enlaces legales para SEO */}
        <div className="flex justify-center mt-6 space-x-4 text-sm text-gray-300 opacity-90">
          {/* <a href="/politica-de-privacidad" className="hover:text-cyan-300 transition-colors duration-200">Política de Privacidad</a>
          <a href="/terminos-y-condiciones" className="hover:text-cyan-300 transition-colors duration-200">Términos y Condiciones</a>
          <a href="/mapa-del-sitio" className="hover:text-cyan-300 transition-colors duration-200">Mapa del Sitio</a> */}
          REDES SOCIALES
        </div>
      </div>
    </footer>
  );
};