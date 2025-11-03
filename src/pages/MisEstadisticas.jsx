import { useState } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Footer from '../components/Footer';
import { 
  calcularTotalIngresos, 
  calcularTotalGastos, 
  calcularBalance,
  calcularGastosPorCategoria,
  calcularGastoRealCategoria,
  COLORES_CATEGORIAS 
} from '../utils/financeUtils';

function MisEstadisticas({ transacciones, presupuestos, onNavigate }) {
  const [periodoEvolucion, setPeriodoEvolucion] = useState('mes');

  // === GRÁFICO 1: BALANCE GENERAL ===
  const totalIngresos = calcularTotalIngresos(transacciones);
  const totalGastos = calcularTotalGastos(transacciones);
  const balance = calcularBalance(transacciones);

  // Gastos por categoría para la torta
  const gastosPorCategoriaObj = calcularGastosPorCategoria(transacciones);
  const datosGastosPorCategoria = Object.entries(gastosPorCategoriaObj).map(([nombre, valor]) => ({
    nombre,
    valor
  }));

  // === GRÁFICO 2: EVOLUCIÓN DE INGRESOS Y GASTOS ===
  const calcularEvolucion = () => {
    const ahora = new Date();
    let datos = [];

    if (periodoEvolucion === 'mes') {
      // Últimos 12 meses
      for (let i = 11; i >= 0; i--) {
        const fecha = new Date(ahora.getFullYear(), ahora.getMonth() - i, 1);
        const mes = fecha.getMonth();
        const año = fecha.getFullYear();

        const transaccionesMes = transacciones.filter(t => {
          const fechaT = new Date(t.fecha);
          return fechaT.getMonth() === mes && fechaT.getFullYear() === año;
        });

        const ingresos = calcularTotalIngresos(transaccionesMes);
        const gastos = calcularTotalGastos(transaccionesMes);

        datos.push({
          periodo: fecha.toLocaleDateString('es-AR', { month: 'short', year: '2-digit' }),
          ingresos,
          gastos
        });
      }
    } else if (periodoEvolucion === 'semestre') {
      // Últimos 4 semestres
      for (let i = 3; i >= 0; i--) {
        const semestreActual = Math.floor(ahora.getMonth() / 6);
        const añoActual = ahora.getFullYear();
        
        let semestre = semestreActual - i;
        let año = añoActual;
        
        while (semestre < 0) {
          semestre += 2;
          año -= 1;
        }

        const mesInicio = semestre * 6;
        const mesFin = mesInicio + 5;

        const transaccionesSemestre = transacciones.filter(t => {
          const fechaT = new Date(t.fecha);
          const mesT = fechaT.getMonth();
          const añoT = fechaT.getFullYear();
          return añoT === año && mesT >= mesInicio && mesT <= mesFin;
        });

        const ingresos = calcularTotalIngresos(transaccionesSemestre);
        const gastos = calcularTotalGastos(transaccionesSemestre);

        datos.push({
          periodo: `S${semestre + 1} ${año}`,
          ingresos,
          gastos
        });
      }
    } else if (periodoEvolucion === 'año') {
      // Últimos 5 años
      for (let i = 4; i >= 0; i--) {
        const año = ahora.getFullYear() - i;

        const transaccionesAño = transacciones.filter(t => {
          const fechaT = new Date(t.fecha);
          return fechaT.getFullYear() === año;
        });

        const ingresos = calcularTotalIngresos(transaccionesAño);
        const gastos = calcularTotalGastos(transaccionesAño);

        datos.push({
          periodo: año.toString(),
          ingresos,
          gastos
        });
      }
    }

    return datos;
  };

  // === GRÁFICO 3: GASTOS VS PRESUPUESTO ===
  const calcularGastosVsPresupuesto = () => {
    const categorias = Object.keys(presupuestos);

    return categorias.map(categoria => {
      const gastoReal = calcularGastoRealCategoria(transacciones, categoria);

      return {
        categoria,
        gastado: gastoReal,
        presupuesto: presupuestos[categoria] || 0
      };
    }).filter(item => item.presupuesto > 0 || item.gastado > 0);
  };

  const datosEvolucion = calcularEvolucion();
  const datosGastosVsPresupuesto = calcularGastosVsPresupuesto();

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

        <h1 className="text-4xl font-bold text-primary-dark mb-8">
          Mis Estadísticas
        </h1>

        {/* SECCIÓN 1: BALANCE GENERAL Y DISTRIBUCIÓN DE GASTOS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Balance General */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-primary-dark mb-6">Balance General</h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                <p className="text-sm text-gray-600 font-semibold">Total Ingresos</p>
                <p className="text-2xl font-bold text-green-600">${totalIngresos.toFixed(2)}</p>
              </div>

              <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                <p className="text-sm text-gray-600 font-semibold">Total Gastos</p>
                <p className="text-2xl font-bold text-red-600">${totalGastos.toFixed(2)}</p>
              </div>

              <div className={`p-4 rounded-lg border-l-4 ${balance >= 0 ? 'bg-blue-50 border-primary' : 'bg-red-50 border-red-500'}`}>
                <p className="text-sm text-gray-600 font-semibold">
                  {balance >= 0 ? 'Saldo Positivo' : 'Saldo Negativo'}
                </p>
                <p className={`text-3xl font-bold ${balance >= 0 ? 'text-primary' : 'text-red-600'}`}>
                  ${Math.abs(balance).toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Torta de Gastos por Categoría */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-primary-dark mb-6">Distribución de Gastos</h2>
            
            {datosGastosPorCategoria.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={datosGastosPorCategoria}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ nombre, percent }) => `${nombre}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="valor"
                  >
                    {datosGastosPorCategoria.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORES_CATEGORIAS[entry.nombre]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-20">
                No hay gastos registrados
              </p>
            )}
          </div>
        </div>

        {/* SECCIÓN 2: EVOLUCIÓN DE INGRESOS Y GASTOS */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h2 className="text-2xl font-bold text-primary-dark">Evolución de Ingresos y Gastos</h2>
            
            <div className="flex gap-2">
              <button
                onClick={() => setPeriodoEvolucion('mes')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  periodoEvolucion === 'mes'
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Mensual
              </button>
              <button
                onClick={() => setPeriodoEvolucion('semestre')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  periodoEvolucion === 'semestre'
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Semestral
              </button>
              <button
                onClick={() => setPeriodoEvolucion('año')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  periodoEvolucion === 'año'
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Anual
              </button>
            </div>
          </div>

          {datosEvolucion.some(d => d.ingresos > 0 || d.gastos > 0) ? (
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={datosEvolucion}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="periodo" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="ingresos" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  name="Ingresos"
                />
                <Line 
                  type="monotone" 
                  dataKey="gastos" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  name="Gastos"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-20">
              No hay datos suficientes para mostrar la evolución
            </p>
          )}
        </div>

        {/* SECCIÓN 3: GASTOS VS PRESUPUESTO */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold text-primary-dark mb-6">
            Gastos vs Presupuesto (Mes Actual)
          </h2>

          {datosGastosVsPresupuesto.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={datosGastosVsPresupuesto}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="categoria" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
                <Legend />
                <Bar dataKey="presupuesto" fill="#3b82f6" name="Presupuesto" />
                <Bar dataKey="gastado" fill="#ef4444" name="Gastado" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-20">
              No hay datos de presupuesto o gastos para mostrar
            </p>
          )}
        </div>

        {/* Botón para gestionar presupuesto */}
        <div className="mt-8">
          <button
            onClick={() => onNavigate('presupuesto')}
            className="w-full bg-secondary hover:bg-primary-light text-primary-dark font-semibold py-3 rounded-lg transition-colors"
          >
            Gestionar Presupuesto
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default MisEstadisticas;