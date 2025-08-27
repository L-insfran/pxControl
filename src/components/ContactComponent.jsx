import { useEffect, useRef, useState } from 'react';

export const ContactComponent = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Manejar scroll desde navbar
  useEffect(() => {
    if (window.location.hash === '#contacto' && sectionRef.current) {
      setTimeout(() => {
        sectionRef.current.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }, 100);
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Resetear el estado después de 3 segundos
    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section 
      id="contacto"
      ref={sectionRef}
      className="py-12 md:py-16 px-4 bg-gradient-to-b from-gray-50 to-gray-100 scroll-mt-20"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Sección de información de contacto */}
            <div className="md:w-1/2 p-8 md:p-12 text-white">
              <h2 id="contact-heading" className="text-3xl font-bold mb-4">
                Contactanos y Cotizá tu Proyecto
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                Estás a un paso de llevar tu industria al siguiente nivel. Escribinos hoy y comencemos a diseñar una solución que funcione para vos.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 p-2 rounded-full mr-4 shadow-md" aria-hidden="true">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <a href="mailto:info@rstsa.com.ar" className="text-gray-300 hover:text-cyan-300 transition-colors">
                    contacto@pxcontrol.com
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 p-2 rounded-full mr-4 shadow-md" aria-hidden="true">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <a href="tel:+541112345678" className="text-gray-300 hover:text-cyan-300 transition-colors">
                    +54 11-5842-7134
                  </a>
                </div>
                <div className="flex items-center">
                  <span className="bg-gradient-to-r from-cyan-500 to-blue-500 p-2 rounded-full mr-4 shadow-md" aria-hidden="true">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <span className="text-gray-300">Av. Moisés Lebensohn 415, Bella Vista, Buenos Aires</span>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-3 text-cyan-100">Horario de atención</h3>
                <p className="text-gray-300">Lunes a Viernes: 8:30 - 17:30 hs</p>
                {/* <p className="text-gray-300">Sábados: 9:00 - 13:00 hs</p> */}
              </div>
            </div>
            
            {/* Sección del formulario */}
            <div className="md:w-1/2 bg-white p-8 md:p-12">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Formulario de contacto</h3>
              {isSubmitted ? (
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-200 text-cyan-700 px-4 py-3 rounded-lg mb-4 shadow-sm">
                  ¡Gracias por tu mensaje! Nos pondremos en contacto a la brevedad.
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-1 font-medium">Nombre</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition shadow-sm"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-1 font-medium">Email</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition shadow-sm"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-gray-700 mb-1 font-medium">Mensaje</label>
                    <textarea 
                      id="message"
                      name="message"
                      rows="4" 
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition shadow-sm"
                      required
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2"
                  >
                    Enviar Mensaje
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Mapa de Google */}
        <div className="mt-12 rounded-xl overflow-hidden shadow-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white p-2 rounded-full mr-3 shadow-md">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </span>
            Nuestra Ubicación
          </h3>
          <div className="aspect-w-16 aspect-h-9 w-full rounded-lg overflow-hidden border border-gray-200">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!3m2!1sen!2sar!4v1756238421865!5m2!1sen!2sar!6m8!1m7!1sCgBNJ8CnaI-fwHlcNoVlaQ!2m2!1d-34.56372518326481!2d-58.67209296158227!3f135.09540895619858!4f0.7595101121566188!5f0.7820865974627469" 
              width="100%" 
              height="450" 
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de PXCONTROL Soluciones Industriales"
              aria-label="Mapa con nuestra ubicación"
              className="rounded-lg"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};