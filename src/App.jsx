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
  
  // Estado para las transacciones
  const [transacciones, setTransacciones] = useState([]);

  // Estado para los presupuestos (NUEVO)
  const [presupuestos, setPresupuestos] = useState({
  'Alimentación': 0,    
  'Transporte': 0,
  'Vivienda': 0,
  'Entretenimiento': 0,
  'Salud': 0,
  'Educación': 0,       
  'Otros': 0
});

  // Función para agregar una nueva transacción
  const agregarTransaccion = (nuevaTransaccion) => {
    setTransacciones(prevTransacciones => [...prevTransacciones, nuevaTransaccion]);
  };

  // Función para actualizar presupuesto de una categoría (NUEVO)
  const actualizarPresupuesto = (categoria, monto) => {
    setPresupuestos(prevPresupuestos => ({
      ...prevPresupuestos,
      [categoria]: monto
    }));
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
            presupuestos={presupuestos}
            onActualizarPresupuesto={actualizarPresupuesto}
            onNavigate={setCurrentView}
          />
        );
      case 'estadisticas':
        return (
          <MisEstadisticas 
            transacciones={transacciones}
            presupuestos={presupuestos}
            onNavigate={setCurrentView}
          />
        );
      case 'about':
        return <AboutUs 
              onNavigate={setCurrentView} />;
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