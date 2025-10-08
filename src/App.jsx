import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import FinanzasMensuales from './pages/FinanzasMensuales';
import GestionarPresupuesto from './pages/GestionarPresupuesto';
import MisEstadisticas from './pages/MisEstadisticas';
import AboutUs from './pages/AboutUs';

function App() {
  // Estado para la navegación
  const [currentView, setCurrentView] = useState('home');
  
  // Estado para las transacciones (aquí vive toda la data)
  const [transacciones, setTransacciones] = useState([]);

  // Función para agregar una nueva transacción
  const agregarTransaccion = (nuevaTransaccion) => {
    setTransacciones(prevTransacciones => [...prevTransacciones, nuevaTransaccion]);
  };

  // Renderizar la vista actual
  const renderView = () => {
    switch(currentView) {
      case 'home':
        return <Home />;
      case 'finanzas':
        return (
          <FinanzasMensuales 
            transacciones={transacciones}
            onAgregarTransaccion={agregarTransaccion}
            onNavigate={setCurrentView}
          />
        );
      case 'presupuesto':
        return (
          <GestionarPresupuesto 
            transacciones={transacciones}
            onNavigate={setCurrentView}
          />
        );
      case 'estadisticas':
        return (
          <MisEstadisticas 
            transacciones={transacciones}
            onNavigate={setCurrentView}
          />
        );
      case 'about':
        return <AboutUs />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={setCurrentView} />
      {renderView()}
    </div>
  );
}

export default App;