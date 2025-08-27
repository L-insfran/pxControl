import { useEffect, useRef } from 'react';

export const ServicesComponent = () => {
  const sectionRef = useRef(null);
  const observerRef = useRef(null);

  // Manejar scroll desde navbar y animaciones
  useEffect(() => {
    // Scroll desde navbar
    if (window.location.hash === '#servicios' && sectionRef.current) {
      setTimeout(() => {
        sectionRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }

    // Animación al hacer scroll
    const serviceCards = document.querySelectorAll('.service-card');
    
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
        }
      });
    }, { threshold: 0.1 });

    serviceCards.forEach(card => {
      observerRef.current.observe(card);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const services = [
    {
      title: "Programación de PLC y HMI",
      description: "Desarrollo de lógicas de control y interfaces operador-máquina personalizadas",
      icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
    },
    {
      title: "SCADA y sistemas de supervisión",
      description: "Sistemas de monitoreo y control en tiempo real para procesos industriales",
      icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
    },
    {
      title: "Instrumentación y sensado",
      description: "Selección e implementación de sensores y dispositivos de medición industrial",
      icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
    },
    {
      title: "Migración de tecnologías antiguas",
      description: "Actualización de sistemas obsoletos a tecnologías modernas con mínima interrupción",
      icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M8 19v1m8-18v1m-8 10a4 4 0 008 0"
    },
    {
      title: "Soporte y mantenimiento",
      description: "Servicios continuos para garantizar el funcionamiento óptimo de sus sistemas",
      icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
    },
    {
      title: "Redes industriales",
      description: "Implementación de comunicaciones seguras y confiables entre dispositivos",
      icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    }
  ];

  return (
    <section 
      id="servicios"
      ref={sectionRef}
      className="py-12 md:py-16 px-4 bg-gradient-to-b from-gray-50 to-gray-100 scroll-mt-20"
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 
            id="services-heading"
            className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center"
          >
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-2 rounded-full mr-3 shadow-md" aria-hidden="true">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </span>
            Ingeniería, Automatización y Control Industrial
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Además del armado de tableros, diseñamos sistemas inteligentes que optimizan la producción y mejoran la eficiencia energética.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card flex flex-col bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 opacity-0 border border-gray-100"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start mb-3">
                <span 
                  className="text-cyan-500 mr-4 flex-shrink-0 bg-cyan-50 p-2 rounded-lg"
                  aria-hidden="true"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                  </svg>
                </span>
                <h3 className="font-semibold text-lg text-gray-800">
                  {service.title}
                </h3>
              </div>
              <p className="text-gray-600 pl-10">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA adicional */}
        <div className="text-center mt-14">
          <a 
            href="#contacto" 
            className="inline-flex items-center bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-100"
            aria-label="Consultar por nuestros servicios"
          >
            Consultar Servicios
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </a>
        </div>
      </div>

      {/* Estilos para animaciones */}
      <style>{`
        .animate-fadeInUp {
          animation: fadeInUp 0.5s ease-out forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};