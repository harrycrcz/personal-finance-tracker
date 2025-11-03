import { useState } from 'react';
import Footer from '../components/Footer';
import { CATEGORIAS_GASTO, calcularGastoRealCategoria } from '../utils/financeUtils';

function GestionarPresupuesto({ transacciones, presupuestos, onActualizarPresupuesto, onNavigate }) {
  const categoriasGasto = CATEGORIAS_GASTO;
  
  const [editando, setEditando] = useState(null);
  const [montoTemporal, setMontoTemporal] = useState('');


  // Función para iniciar la edición de una categoría
  const iniciarEdicion = (categoria) => {
    setEditando(categoria);
    setMontoTemporal(presupuestos[categoria]?.toString() || '0');
  };

  // Función para guardar el presupuesto editado
  const guardarPresupuesto = () => {
    if (editando && montoTemporal !== '') {
      onActualizarPresupuesto(editando, parseFloat(montoTemporal) || 0);
      setEditando(null);
      setMontoTemporal('');
    }
  };

  // Función para cancelar la edición
  const cancelarEdicion = () => {
    setEditando(null);
    setMontoTemporal('');
  };

  // Calcular el total de presupuesto asignado
  const totalPresupuesto = Object.values(presupuestos).reduce((sum, monto) => sum + monto, 0);
  
  return (
    <div className="min-h-screen bg-secondary-light flex flex-col">
      <div className="flex-grow container mx-auto px-6 py-8">
        <div className="mb-6">
          <button
            onClick={() => onNavigate('finanzas')}
            className="text-primary hover:text-primary-dark font-semibold transition-colors flex items-center gap-2"
          >
            ← Volver a Finanzas Mensuales
          </button>
        </div>

        <h1 className="text-4xl font-bold text-primary-dark mb-2">
          Gestionar Presupuesto
        </h1>
        <p className="text-gray-600 mb-8">
          Define cuánto querés gastar como máximo en cada categoría mensualmente
        </p>

        {/* Resumen total */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 border-l-4 border-primary">
          <p className="text-gray-600 text-sm font-semibold">Presupuesto Total Mensual</p>
          <p className="text-3xl font-bold text-primary">${totalPresupuesto.toFixed(2)}</p>
        </div>

        {/* Lista de categorías con presupuestos */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-primary-dark mb-6">
            Presupuesto por Categoría
          </h2>

          <div className="space-y-4">
            {categoriasGasto.map(categoria => {
              const presupuesto = presupuestos[categoria] || 0;
              const gastoReal = calcularGastoRealCategoria(transacciones, categoria);
              const porcentajeUsado = presupuesto > 0 ? (gastoReal / presupuesto) * 100 : 0;
              const excedePresupuesto = gastoReal > presupuesto && presupuesto > 0;

            return (
                <div
                  key={categoria}
                  className={`p-4 rounded-lg border-2 ${
                    excedePresupuesto 
                      ? 'border-red-500 bg-red-50' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  {editando === categoria ? (
                    // Modo edición
                    <div className="flex items-center gap-4">
                      <div className="flex-grow">
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          {categoria}
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          value={montoTemporal}
                          onChange={(e) => setMontoTemporal(e.target.value)}
                          placeholder="0.00"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          autoFocus
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={guardarPresupuesto}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                        >
                          Guardar
                        </button>
                        <button
                          onClick={cancelarEdicion}
                          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Modo visualización
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-grow">
                          <h3 className="text-lg font-bold text-gray-800">{categoria}</h3>
                          <div className="flex items-center gap-4 mt-1">
                            <p className="text-sm text-gray-600">
                              Presupuesto: <span className="font-semibold text-primary">${presupuesto.toFixed(2)}</span>
                            </p>
                            <p className="text-sm text-gray-600">
                              Gastado: <span className={`font-semibold ${excedePresupuesto ? 'text-red-600' : 'text-green-600'}`}>
                                ${gastoReal.toFixed(2)}
                              </span>
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => iniciarEdicion(categoria)}
                          className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                        >
                          Editar
                        </button>
                      </div>

                      {/* Barra de progreso */}
                      {presupuesto > 0 && (
                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                              className={`h-3 rounded-full transition-all ${
                                excedePresupuesto ? 'bg-red-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(porcentajeUsado, 100)}%` }}
                            ></div>
                          </div>
                          <p className={`text-xs mt-1 ${excedePresupuesto ? 'text-red-600' : 'text-gray-600'}`}>
                            {porcentajeUsado.toFixed(1)}% utilizado
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Botón para ir a estadísticas */}
        <div className="mt-8">
          <button
            onClick={() => onNavigate('estadisticas')}
            className="w-full bg-secondary hover:bg-primary-light text-primary-dark font-semibold py-3 rounded-lg transition-colors"
          >
            Ver Estadísticas Generales
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default GestionarPresupuesto;