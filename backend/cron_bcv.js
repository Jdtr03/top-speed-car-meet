import { createClient } from '@supabase/supabase-js';
import cron from 'node-cron';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Configuramos la ruta al archivo .env (subiendo un nivel desde backend/)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') });

// Inicializamos el cliente de Supabase
// Debes asegurarte de tener estas variables de entorno configuradas
const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Variables de entorno de Supabase no encontradas.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * Función que sincroniza la tasa oficial del Euro (BCV).
 */
const syncEuroBCV = async () => {
  console.log(`[${new Date().toISOString()}] Iniciando sincronización de tasa BCV...`);
  try {
    const targetUrl = 'https://ve.dolarapi.com/v1/euros/oficial';
    const response = await fetch(targetUrl);
    
    if (!response.ok) {
      throw new Error(`Error en la red: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Extraemos el promedio (o venta)
    const valorEur = data.promedio || data.venta;
    if (!valorEur) {
      throw new Error('La API no devolvió el valor del EUR.');
    }

    // La API devuelve fechaActualizacion con la fecha de vigencia del BCV
    // Extraemos solo la parte YYYY-MM-DD
    const fechaVigenciaApi = new Date(data.fechaActualizacion);
    const fechaVigenciaStr = fechaVigenciaApi.toISOString().split('T')[0];

    // Realizamos el UPSERT en Supabase
    // Utilizamos onConflict especificando la restricción única: moneda, fecha_vigencia
    const { data: upsertData, error } = await supabase
      .from('tasas_cambio')
      .upsert([
        {
          moneda: 'EUR',
          valor: parseFloat(valorEur),
          origen: 'BCV',
          fecha_vigencia: fechaVigenciaStr
        }
      ], { onConflict: 'moneda, fecha_vigencia' })
      .select();

    if (error) throw error;
    
    console.log(`[${new Date().toISOString()}] Éxito: Tasa EUR actualizada a ${valorEur} Bs. Vigencia: ${fechaVigenciaStr}`);
  } catch (err) {
    console.error(`[${new Date().toISOString()}] Error sincronizando tasa BCV:`, err.message);
  }
};

// ============================================================================
// CONFIGURACIÓN DEL CRON JOB
// ============================================================================
// Patrón Cron: '0 20 * * *' -> Todos los días a las 20:00 (8:00 PM)
// timezone: 'America/Caracas'
console.log('Cron Job inicializado. Esperando a las 20:00 hora de Venezuela para ejecutarse...');

cron.schedule('0 20 * * *', () => {
  syncEuroBCV();
}, {
  scheduled: true,
  timezone: "America/Caracas"
});

// Descomenta la siguiente línea si deseas probar la ejecución inmediatamente al iniciar el script:
// syncEuroBCV();
