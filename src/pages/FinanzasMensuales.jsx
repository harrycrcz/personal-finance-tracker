import Footer from '../components/Footer';
import TransactionForm from '../components/TransactionForm';
import { 
  obtenerTransaccionesMesActual,
  calcularTotalIngresos,
  calcularTotalGastos,
} from '../utils/financeUtils';

function FinanzasMensuales({ transacciones, onAgregarTransaccion, onNavigate }) {
  
  const transaccionesMes = obtenerTransaccionesMesActual(transacciones);
  const totalIngresos = calcularTotalIngresos(transaccionesMes);
  const totalGastos = calcularTotalGastos(transaccionesMes);
  const balance = totalIngresos - totalGastos;

  return (
    <div className="min-h-screen bg-secondary-light flex flex-col">
      <div className="flex-grow container mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-primary-dark mb-8">Finanzas Mensuales</h1>

        {/* Resumen del mes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <p className="text-gray-600 text-sm font-semibold">Total Ingresos</p>
            <p className="text-3xl font-bold text-green-600">${totalIngresos.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
            <p className="text-gray-600 text-sm font-semibold">Total Gastos</p>
            <p className="text-3xl font-bold text-red-600">${totalGastos.toFixed(2)}</p>
          </div>
          <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${balance >= 0 ? 'border-primary' : 'border-red-500'}`}>
            <p className="text-gray-600 text-sm font-semibold">Balance</p>
            <p className={`text-xl font-bold ${balance >= 0 ? 'text-primary' : 'text-red-600'}`}>
              ${balance.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Componente del formulario */}
          <TransactionForm 
            onAgregarTransaccion={onAgregarTransaccion}
            onNavigate={onNavigate}
          />

          {/* Lista de transacciones */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-primary-dark mb-6">
              Transacciones de {new Date().toLocaleDateString('es-AR', { month: 'long', year: 'numeric' })}
            </h2>
            
            {transaccionesMes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                No hay transacciones este mes
              </p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {transaccionesMes.map(transaccion => (
                  <div
                    key={transaccion.id}
                    className={`p-4 rounded-lg border-l-4 ${
                      transaccion.tipo === 'ingreso' 
                        ? 'bg-green-50 border-green-500' 
                        : 'bg-red-50 border-red-500'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-800">{transaccion.categoria}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(transaccion.fecha).toLocaleDateString('es-AR')}
                        </p>
                      </div>
                      <p className={`text-xl font-bold ${
                        transaccion.tipo === 'ingreso' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaccion.tipo === 'ingreso' ? '+' : '-'}${transaccion.monto.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
           {/* Botones de navegación */}
          <div className="mt-6 space-y-3">
            <button
              onClick={() => onNavigate('presupuesto')}
              className="w-full bg-secondary hover:bg-primary-light text-primary-dark font-semibold py-3 rounded-lg transition-colors"
            >
              Gestionar Presupuesto
            </button>
            <button
              onClick={() => onNavigate('estadisticas')}
              className="w-full bg-secondary hover:bg-primary-light text-primary-dark font-semibold py-3 rounded-lg transition-colors"
            >
              Ver Estadísticas Generales
            </button>
          </div>
            </div>
          </div>

      <Footer />
    </div>
  );
}

export default FinanzasMensuales;