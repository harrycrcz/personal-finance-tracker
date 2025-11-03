import { useState, useEffect } from 'react';
import Footer from '../components/Footer';

// Importa las fotos de clientes desde assets
import cliente1 from '../assets/cliente1.jpg';
import cliente2 from '../assets/cliente2.jpg';
import cliente3 from '../assets/cliente3.jpg';
import cliente4 from '../assets/cliente4.jpg';
import cliente5 from '../assets/cliente5.jpg';
import cliente6 from '../assets/cliente6.jpg';

function AboutUs({ onNavigate }) {
  // Testimonios de clientes satisfechos
  const testimonios = [
    {
      id: 1,
      nombre: 'Pikachu',
      ubicacion: 'Pueblo Paleta, Kanto',
      comentario: 'Pika Pika... PIKAAAAA',
      rating: 5,
      foto: cliente1
    },
    {
      id: 2,
      nombre: 'Emilio Andino',
      ubicacion: 'San Lorenzo, Paraguay',
      comentario: 'Cada día tengo más guitarra, soy rico y poderoso. ¡Increíble!',
      rating: 5,
      foto: cliente2
    },
    {
      id: 3,
      nombre: 'Messi chiquito',
      ubicacion: 'Rosario, Argentina',
      comentario: 'Los gáficos de evolució me motivan a seguid mejodando mid fidadzas. Pd: Yo SÍ gané un Mundial, juju',
      rating: 5,
      foto: cliente3
    },
    {
      id: 4,
      nombre: 'Número 3',
      ubicacion: 'Brooklyn, Estados Unidos',
      comentario: 'Antes gastaba sin control. Ahora, los chicos del barrio llegamos a fin de mes con mucho chocolate',
      rating: 5,
      foto: cliente4
    },
    {
      id: 5,
      nombre: 'Darth Vader',
      ubicacion: 'Tatooine/Estrella de la muerte',
      comentario: 'Simple, intuitivo y efectivo. El imperio ahora maneja bien sus finanzas.',
      rating: 5,
      foto: cliente5
    },
    {
      id: 6,
      nombre: 'Hades',
      ubicacion: 'Inframundo',
      comentario: 'La sección de estadísticas es mi favorita. Me permite tomar decisiones financieras basadas en datos reales, no en suposiciones.',
      rating: 5,
      foto: cliente6
    }
  ];

  // Estado para el índice inicial de los testimonios mostrados
  const [indiceInicial, setIndiceInicial] = useState(0);

  // Cambiar grupo de testimonios automáticamente cada 6 segundos
  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceInicial((prev) => (prev + 3) % testimonios.length);
    }, 6000);

    return () => clearInterval(intervalo);
  }, [testimonios.length]);

  // Obtener los 3 testimonios a mostrar
  const testimoniosMostrados = [
    testimonios[indiceInicial % testimonios.length],
    testimonios[(indiceInicial + 1) % testimonios.length],
    testimonios[(indiceInicial + 2) % testimonios.length]
  ];

  // Función para ir al siguiente grupo
  const siguienteGrupo = () => {
    setIndiceInicial((prev) => (prev + 3) % testimonios.length);
  };

  // Función para ir al grupo anterior
  const anteriorGrupo = () => {
    setIndiceInicial((prev) => (prev - 3 + testimonios.length) % testimonios.length);
  };

  return (
    <div className="min-h-screen bg-secondary-light flex flex-col">
      <div className="flex-grow">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="text-5xl font-bold mb-4">Sobre Nosotros</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Transformando la manera en que las personas gestionan su dinero
            </p>
          </div>
        </div>

        <div className="container mx-auto px-6 py-16">
          {/* Misión y Visión */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Misión */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-primary-dark">Nuestra Misión</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Empoderar a las personas para que tomen el control total de sus finanzas personales a través de 
                herramientas intuitivas, visualizaciones claras y análisis precisos. Creemos que todos merecen 
                acceso a una gestión financiera profesional, sin complejidades innecesarias.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold text-primary-dark">Nuestra Visión</h2>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">
                Convertirnos en la plataforma líder de gestión financiera personal en Latinoamérica, 
                ayudando a millones de personas a alcanzar sus metas económicas y construir un futuro 
                financiero sólido. Aspiramos a un mundo donde cada decisión financiera esté respaldada 
                por datos claros y comprensibles.
              </p>
            </div>
          </div>

          {/* Valores */}
          <div className="bg-white p-8 rounded-lg shadow-lg mb-16">
            <h2 className="text-3xl font-bold text-primary-dark mb-8 text-center">Nuestros Valores</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Seguridad</h3>
                <p className="text-gray-600">Tus datos financieros están protegidos con los más altos estándares de seguridad.</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Simplicidad</h3>
                <p className="text-gray-600">Interfaz clara e intuitiva que cualquiera puede usar sin conocimientos técnicos.</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Progreso</h3>
                <p className="text-gray-600">Herramientas diseñadas para ayudarte a crecer y mejorar continuamente.</p>
              </div>
            </div>
          </div>

          {/* Testimonios de Clientes - 3 tarjetas */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold text-primary-dark mb-8 text-center">
              Lo que dicen nuestros clientes
            </h2>

            <div className="max-w-6xl mx-auto">
              {/* Grid de 3 testimonios */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {testimoniosMostrados.map((testimonio) => (
                  <div key={testimonio.id} className="bg-gradient-to-br from-primary-light to-secondary-light p-6 rounded-xl shadow-md flex flex-col">
                    {/* Foto del cliente */}
                    <div className="flex justify-center mb-4">
                      <img 
                        src={testimonio.foto} 
                        alt={testimonio.nombre}
                        className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                      />
                    </div>

                    {/* Rating con estrellas */}
                    <div className="flex justify-center gap-1 mb-3">
                      {[...Array(testimonio.rating)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Comentario */}
                    <p className="text-gray-800 italic mb-4 flex-grow text-center">
                      "{testimonio.comentario}"
                    </p>

                    {/* Información del cliente */}
                    <div className="text-center">
                      <p className="font-bold text-primary-dark">{testimonio.nombre}</p>
                      <p className="text-gray-600 text-sm">{testimonio.ubicacion}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Controles de navegación */}
              <div className="flex justify-center items-center gap-4">
                <button
                  onClick={anteriorGrupo}
                  className="w-10 h-10 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center transition-colors"
                  aria-label="Grupo anterior"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {/* Indicadores de grupo */}
                <div className="flex gap-2">
                  {[0, 3].map((inicio) => (
                    <button
                      key={inicio}
                      onClick={() => setIndiceInicial(inicio)}
                      className={`w-3 h-3 rounded-full transition-all ${
                        indiceInicial === inicio 
                          ? 'bg-primary w-8' 
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                      aria-label={`Ir al grupo ${inicio / 3 + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={siguienteGrupo}
                  className="w-10 h-10 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center transition-colors"
                  aria-label="Siguiente grupo"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary to-primary-dark text-white p-12 rounded-2xl shadow-xl">
              <h2 className="text-4xl font-bold mb-4">¿Listo para transformar tus finanzas?</h2>
              <p className="text-xl mb-8 opacity-90">
                Únete a miles de personas que ya controlan su dinero con confianza
              </p>
               <button 
                  onClick={() => onNavigate('finanzas')}  // 👈 AGREGAR ESTO
                  className="bg-white text-primary font-bold py-4 px-8 rounded-lg text-lg hover:bg-gray-100 transition-colors shadow-lg"
                >
                  Comenzar Ahora
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default AboutUs;