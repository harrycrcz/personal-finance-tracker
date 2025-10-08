// Hero Section Component
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Fondo degradado con tu paleta */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-primary-dark"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      
      {/* Patrón decorativo con colores dorados */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary-light rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>

      {/* Contenido */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          El futuro financiero que <span className="text-primary-light">soñás</span> empieza hoy
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-10 font-light">
          Cada peso ahorrado es un paso hacia tu libertad. Tomá el control de tus finanzas.
        </p>
        <button className="bg-primary-light text-primary-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-secondary hover:text-primary-dark transition-all transform hover:scale-105 shadow-2xl">
          Comenzar Ahora
        </button>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary-light" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
}

export default HeroSection