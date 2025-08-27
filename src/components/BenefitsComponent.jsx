import { useEffect, useRef } from 'react';

export const BenefitsComponent = () => {
  const sectionRef = useRef(null);

  // Manejar scroll desde navbar al cargar
  useEffect(() => {
    if (window.location.hash === '#nosotros' && sectionRef.current) {
      setTimeout(() => {
        sectionRef.current.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const benefits = [
    {
      title: "Experiencia y Profesionalismo",
      description: "Más de 15 años en el sector industrial con especialistas certificados"
    },
    {
      title: "Asesoramiento Técnico Personalizado",
      description: "Soluciones adaptadas a tus necesidades específicas"
    },
    {
      title: "Calidad Garantizada",
      description: "Componentes de primera línea y procesos certificados"
    },
    {
      title: "Cumplimiento de Normas Eléctricas",
      description: "Cumplimos con todas las regulaciones nacionales e internacionales"
    },
    {
      title: "Soluciones Llave en Mano",
      description: "Desde el diseño hasta la implementación final"
    },
    {
      title: "Soporte Post-Venta",
      description: "Acompañamiento continuo después de la entrega"
    },
    {
      title: "Lo que nos distingue",
      description: "Cumplimiento de Estándares: Trabajamos bajo normas ISO para garantizar la calidad (ISO 9001), la seguridad (ISO 45001) y la ciberseguridad (ISO 27001).",
      extendedDescription: [
        "Seguridad en la Maquinaria: Nuestras soluciones cumplen con la norma ISO 13849, asegurando la fiabilidad de los sistemas de control.",
        "Seguridad de Robots: Expertos en la ISO 10218 para garantizar una integración y operación segura de los robots industriales.",
        "Eficiencia Energética: Optimizamos tus procesos según la norma ISO 50001, reduciendo el consumo energético y el impacto ambiental."
      ]
    }
  ];

  return (
    <section 
      id="nosotros"
      ref={sectionRef}
      className="py-12 md:py-16 px-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 flex items-center justify-center">
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-2 rounded-full mr-3 shadow-md">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </span>
            ¿Por qué elegir PX Control S.A.?
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Nuestro compromiso con la excelencia nos diferencia en el mercado industrial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`flex items-start bg-gray-800 bg-opacity-50 p-5 rounded-lg hover:bg-opacity-70 transition-all duration-300 hover:shadow-lg group border border-gray-700 ${benefit.extendedDescription ? 'lg:col-span-2' : ''}`}
            >
              <span className="text-cyan-400 mr-4 mt-1 flex-shrink-0 bg-cyan-900 bg-opacity-30 p-2 rounded-lg group-hover:scale-110 transition-transform">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2 group-hover:text-cyan-300 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 text-sm opacity-90 group-hover:opacity-100 transition-opacity mb-2">
                  {benefit.description}
                </p>
                {benefit.extendedDescription && (
                  <ul className="text-gray-300 text-xs opacity-90 group-hover:opacity-100 transition-opacity space-y-1 pl-4 list-disc">
                    {benefit.extendedDescription.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA adicional */}
        <div className="text-center mt-12">
          <a 
            href="#contacto" 
            className="inline-flex items-center bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-800"
          >
            Solicitar Asesoría Gratuita
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};