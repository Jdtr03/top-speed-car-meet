import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

// CONFIGURACIÓN DE WHATSAPP (Ejemplo usando Meta Cloud API o UltraMsg)
// Debes configurar estas variables de entorno en Supabase:
// supabase secrets set WHATSAPP_API_URL="tu_url_api"
// supabase secrets set WHATSAPP_API_TOKEN="tu_token"
// supabase secrets set WHATSAPP_PHONE_NUMBER_ID="tu_numero_id"

serve(async (req) => {
  try {
    // 1. Recibir los datos del Trigger de Supabase (pg_net)
    const payload = await req.json()
    const { table, action, record } = payload

    console.log(`Evento recibido: ${action} en la tabla ${table}`)
    console.log("Datos del registro:", record)

    let telefonoDestino = record.telefono || record.whatsapp || "" // Asegúrate de que el campo de teléfono exista
    let mensajeAEnviar = ""

    // Validar que tengamos un teléfono al cual enviar
    if (!telefonoDestino) {
      console.log("No se encontró número de teléfono en el registro.")
      return new Response(JSON.stringify({ error: "Sin teléfono destino" }), { status: 400 })
    }

    // 2. Lógica de Plantillas de Mensaje según la Tabla
    if (table === "vehiculos") {
      const nombre = record.nombre_propietario || "Participante"
      const placa = record.placa || ""
      const vehiculoStr = `${record.marca} ${record.modelo}`
      
      if (record.estatus === "aprobado") {
        mensajeAEnviar = `¡Hola ${nombre}! 🚗 Tu vehículo ${vehiculoStr} (Placa: ${placa}) ha sido *APROBADO* para el Car Meet. ¡Te esperamos!`
      } else if (record.estatus === "rechazado") {
        mensajeAEnviar = `Hola ${nombre}. Te informamos que el registro de tu vehículo ${vehiculoStr} (Placa: ${placa}) ha sido rechazado. Por favor, contáctanos para más detalles.`
      }
    } 
    else if (table === "pagos") {
      const nombre = record.nombre_cliente || "Cliente"
      const monto = record.monto || ""
      const referencia = record.referencia || ""
      
      if (record.estatus === "aprobado") {
        mensajeAEnviar = `¡Hola ${nombre}! 💰 Hemos confirmado tu pago por el monto de ${monto} (Ref: ${referencia}). Tu registro está completo.`
      } else if (record.estatus === "rechazado") {
        mensajeAEnviar = `Hola ${nombre}. Hubo un problema al verificar tu pago de ${monto} (Ref: ${referencia}). Por favor verifica los datos o contáctanos.`
      }
    }

    // Si el estatus no es aprobado ni rechazado, no enviamos nada
    if (!mensajeAEnviar) {
      return new Response(JSON.stringify({ message: "Estatus ignorado, no se envió mensaje." }), { status: 200 })
    }

    // 3. ENVIAR EL MENSAJE A TRAVÉS DEL PROVEEDOR DE WHATSAPP
    // IMPORTANTE: Esto es un ejemplo genérico para la API oficial de WhatsApp (Meta)
    /*
    const WHATSAPP_API_TOKEN = Deno.env.get('WHATSAPP_API_TOKEN')
    const WHATSAPP_PHONE_NUMBER_ID = Deno.env.get('WHATSAPP_PHONE_NUMBER_ID')
    
    const whatsappResponse = await fetch(
      `https://graph.facebook.com/v17.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${WHATSAPP_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: telefonoDestino, // debe llevar código de país, ej: "584121234567"
          type: "text",
          text: {
            body: mensajeAEnviar
          }
        }),
      }
    );
    const apiResult = await whatsappResponse.json();
    console.log("Respuesta de WhatsApp API:", apiResult);
    */

    console.log("Mensaje generado para enviar:", mensajeAEnviar)

    return new Response(JSON.stringify({ success: true, message: mensajeAEnviar }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    })

  } catch (error) {
    console.error("Error al procesar el webhook:", error.message)
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    })
  }
})
