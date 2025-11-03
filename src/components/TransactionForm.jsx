import { useState } from 'react';
import { CATEGORIAS_GASTO } from '../utils/financeUtils';

function TransactionForm({ onAgregarTransaccion, onNavigate }) {
  const [tipo, setTipo] = useState('gasto');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('');

  // Categorías
  const categorias = {
    ingreso: ['Salario', 'Freelance', 'Inversiones', 'Otros'],
    gasto: CATEGORIAS_GASTO 
  };

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación básica
    if (!monto || monto <= 0) {
      alert('Por favor ingresá un monto válido mayor a 0');
      return;
    }
    if (!categoria) {
      alert('Por favor seleccioná una categoría');
      return;
    }

    // Crear nueva transacción
    const nuevaTransaccion = {
      id: Date.now(),
      tipo,
      monto: parseFloat(monto),
      categoria,
      fecha: new Date().toISOString()
    };

    // Llamar a la función del padre
    onAgregarTransaccion(nuevaTransaccion);

    // Resetear formulario
    setMonto('');
    setCategoria('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-primary-dark mb-6">Agregar Transacción</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Tipo */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tipo
          </label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                value="ingreso"
                checked={tipo === 'ingreso'}
                onChange={(e) => {
                  setTipo(e.target.value);
                  setCategoria('');
                }}
                className="mr-2"
              />
              <span className="text-green-600 font-semibold">Ingreso</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                value="gasto"
                checked={tipo === 'gasto'}
                onChange={(e) => {
                  setTipo(e.target.value);
                  setCategoria('');
                }}
                className="mr-2"
              />
              <span className="text-red-600 font-semibold">Gasto</span>
            </label>
          </div>
        </div>

        {/* Monto */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Monto
          </label>
          <input
            type="number"
            step="0.01"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
            placeholder="0.00"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Categoría
          </label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">Seleccionar categoría</option>
            {categorias[tipo].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Fecha */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Fecha
          </label>
          <input
            type="text"
            value={new Date().toLocaleDateString('es-AR')}
            disabled
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-lg transition-colors"
        >
          Agregar Transacción
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;