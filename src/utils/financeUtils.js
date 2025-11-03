// utils/financeUtils.js

/**
 * Filtra transacciones de un mes y año específicos
 */
export const filtrarTransaccionesPorMes = (transacciones, mes, anio) => {
  return transacciones.filter(t => {
    const fechaTransaccion = new Date(t.fecha);
    return fechaTransaccion.getMonth() === mes && 
           fechaTransaccion.getFullYear() === anio;
  });
};

/**
 * Obtiene transacciones del mes actual
 */
export const obtenerTransaccionesMesActual = (transacciones) => {
  const hoy = new Date();
  const mesActual = hoy.getMonth();
  const anioActual = hoy.getFullYear();
  
  return filtrarTransaccionesPorMes(transacciones, mesActual, anioActual);
};

/**
 * Calcula el total de ingresos de un conjunto de transacciones
 */
export const calcularTotalIngresos = (transacciones) => {
  return transacciones
    .filter(t => t.tipo === 'ingreso')
    .reduce((sum, t) => sum + t.monto, 0);
};

/**
 * Calcula el total de gastos de un conjunto de transacciones
 */
export const calcularTotalGastos = (transacciones) => {
  return transacciones
    .filter(t => t.tipo === 'gasto')
    .reduce((sum, t) => sum + t.monto, 0);
};

/**
 * Calcula el balance (ingresos - gastos)
 */
export const calcularBalance = (transacciones) => {
  const ingresos = calcularTotalIngresos(transacciones);
  const gastos = calcularTotalGastos(transacciones);
  return ingresos - gastos;
};

/**
 * Calcula gastos por categoría para el mes actual
 */
export const calcularGastosPorCategoria = (transacciones) => {
  const gastosPorCat = {};
  
  transacciones
    .filter(t => t.tipo === 'gasto')
    .forEach(t => {
      gastosPorCat[t.categoria] = (gastosPorCat[t.categoria] || 0) + t.monto;
    });

  return gastosPorCat;
};

/**
 * Calcula el gasto real de una categoría específica en el mes actual
 */
export const calcularGastoRealCategoria = (transacciones, categoria) => {
  const hoy = new Date();
  const mesActual = hoy.getMonth();
  const anioActual = hoy.getFullYear();

  return transacciones
    .filter(t => {
      const fechaTransaccion = new Date(t.fecha);
      return t.tipo === 'gasto' && 
             t.categoria === categoria &&
             fechaTransaccion.getMonth() === mesActual && 
             fechaTransaccion.getFullYear() === anioActual;
    })
    .reduce((sum, t) => sum + t.monto, 0);
};

/**
 * Obtiene las categorías de gasto disponibles
 */
export const CATEGORIAS_GASTO = [
  'Alimentación', 
  'Transporte', 
  'Vivienda', 
  'Entretenimiento', 
  'Salud', 
  'Educación', 
  'Otros'
];

/**
 * Colores para las categorías en gráficos
 */
export const COLORES_CATEGORIAS = {
  'Alimentación': '#FF6384',
  'Transporte': '#36A2EB',
  'Vivienda': '#FFCE56',
  'Entretenimiento': '#4BC0C0',
  'Salud': '#9966FF',
  'Educación': '#FF9F40',
  'Otros': '#C9CBCF'
};