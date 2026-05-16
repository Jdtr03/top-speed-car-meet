import { supabase } from './supabase'

/**
 * Obtiene la tasa de cambio más reciente desde la base de datos (Supabase).
 * Esta función es segura para usar en el frontend de los participantes.
 */
export const getLocalExchangeRate = async (moneda = 'EUR') => {
  try {
    const { data, error } = await supabase
      .from('tasas_cambio')
      .select('*')
      .eq('moneda', moneda)
      .order('fecha_actualizacion', { ascending: false })
      .limit(1)
      .single()

    if (error) throw error
    return data
  } catch (err) {
    console.error('Error fetching local exchange rate:', err)
    return null
  }
}

/**
 * Sincroniza la tasa de cambio con la API del BCV y la guarda en la base de datos.
 * Esta función está pensada para ser ejecutada por el Administrador o un Cron Job.
 */
export const syncExchangeRateWithBCV = async () => {
  try {
    const targetUrl = 'https://ve.dolarapi.com/v1/euros/oficial'
    
    const response = await fetch(targetUrl)
    
    if (!response.ok) {
      throw new Error(`Error en la red: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    // Mapear la propiedad .venta (o promedio como fallback por seguridad)
    const valorEur = data.venta || data.promedio

    if (!valorEur) {
      throw new Error('La API no devolvió el valor del EUR en la propiedad .venta')
    }

    // Insertar en Supabase
    const { error } = await supabase
      .from('tasas_cambio')
      .insert([
        {
          moneda: 'EUR',
          valor: parseFloat(valorEur),
          origen: 'BCV_API'
        }
      ])

    if (error) throw error
    
    return { success: true, valor: valorEur }
  } catch (err) {
    console.error('Error sincronizando tasa BCV:', err)
    return { success: false, error: err.message }
  }
}

/**
 * Calcula el equivalente en Bolívares.
 * @param {number} amountEuros 
 * @param {number} rate 
 * @returns {Object} Desglose del cálculo
 */
export const calculateEquivalent = (amountEuros, rate) => {
  if (!rate) return null;
  const parsedRate = parseFloat(rate);
  const montoBs = (amountEuros * parsedRate).toFixed(2);
  return {
    montoEuros: amountEuros.toFixed(2),
    tasaAplicada: parsedRate.toFixed(4),
    montoBolivares: montoBs
  }
}
