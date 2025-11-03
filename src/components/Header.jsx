import logo from '../assets/logo_sin_bg.png'

// Header Component
function Header({ onNavigate }) {
  return (
    <header className="bg-secondary-light shadow-md">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-4 hover:opacity-80 transition-opacity"
            >
              <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                <img src={logo} alt='Fearless Budget' className='w-14 h-14'/>
              </div>
              <span className="text-2xl font-bold text-primary-dark">Fearless Budget</span>
            </button>
          </div>
          
          <nav className="flex gap-6">
            <button 
              onClick={() => onNavigate('finanzas')}
              className="text-primary-dark hover:text-primary font-semibold transition-colors"
            >
              Finanzas Mensuales
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className="text-primary-dark hover:text-primary font-semibold transition-colors"
            >
              About Us
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header