# 🚀 Guía de Instalación: Database Webhooks (Notificaciones WhatsApp)

Esta guía explica paso a paso cómo implementar los Triggers Automatizados en tu base de datos de Supabase para enviar notificaciones de WhatsApp automáticamente cuando se apruebe o rechace un vehículo o pago.

## 📌 Resumen de lo que vamos a hacer
1. Desplegar la **Edge Function** en Supabase.
2. Obtener tus **Credenciales (Project ID y Service Role Key)**.
3. Configurar y ejecutar el **Script SQL** (Database Webhooks) en el SQL Editor.

---

### Paso 1: Obtener las Credenciales de Supabase
Para que el Trigger de PostgreSQL pueda conectarse de forma segura a tu Edge Function, necesita autenticación.

1. Ve a tu panel de **Supabase** (https://supabase.com/dashboard/).
2. Entra a tu Proyecto.
3. Ve a **Project Settings** (el ícono de engranaje ⚙️ en el menú izquierdo).
4. **Obtener el Project ID**:
   - Ve a la pestaña **General**.
   - Copia tu **Reference ID** (Ej: `wrvqcgqpetivoicljdkj`). Este es tu `[TU_PROYECTO_ID]`.
5. **Obtener la Service Role Key**:
   - Ve a la pestaña **API**.
   - En la sección "Project API keys", busca la que dice `service_role` `secret`.
   - Haz clic en *Reveal* y cópiala. **(⚠ OJO: Nunca expongas esta clave al público ni la pongas en el frontend de React, tiene permisos totales en la base de datos).**

---

### Paso 2: Preparar el Script SQL
Ahora vamos a configurar el script que creará los Triggers.

1. Abre el archivo de tu proyecto ubicado en: `backend/database/triggers_whatsapp.sql`.
2. Busca la sección que dice `DECLARE` (alrededor de la línea 19).
3. Reemplaza los valores con las credenciales que copiaste en el Paso 1:

```sql
-- ANTES:
edge_function_url text := 'https://[TU_PROYECTO_ID].supabase.co/functions/v1/notificaciones-whatsapp';
service_role_key text := '[TU_SUPABASE_SERVICE_ROLE_KEY]';

-- DESPUÉS (Ejemplo):
edge_function_url text := 'https://wrvqcgqpetivoicljdkj.supabase.co/functions/v1/notificaciones-whatsapp';
service_role_key text := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ey...';
```

*(Guarda el archivo para no perder los cambios).*

---

### Paso 3: Ejecutar el Script en Supabase
Ahora instalaremos los Triggers en la base de datos.

1. Ve a tu panel de **Supabase**.
2. En el menú de la izquierda, haz clic en **SQL Editor** (ícono de consola 💻).
3. Haz clic en el botón azul **"+ New query"**.
4. Copia **todo el contenido** del archivo modificado `triggers_whatsapp.sql` y pégalo en la ventana del editor.
5. Presiona el botón verde **"Run"** (o usa el atajo `Ctrl+Enter` / `Cmd+Enter`).
6. En la consola inferior debería decir: `Success. No rows returned`.

---

### Paso 4: (Opcional) Verificar la instalación
Si quieres asegurarte de que todo quedó instalado correctamente:
1. Ve al menú **Database** 🗄️ en Supabase.
2. Haz clic en **Triggers** en la barra lateral.
3. Deberías ver los dos triggers recién creados:
   - `trigger_vehiculos_whatsapp` (Asociado a la tabla `vehiculos`).
   - `trigger_pagos_whatsapp` (Asociado a la tabla `pagos`).

---

### Paso 5: Configurar el Proveedor de WhatsApp (Edge Function)
Para que los mensajes realmente lleguen a los teléfonos de los clientes, la **Edge Function** (`supabase/functions/notificaciones-whatsapp/index.ts`) necesita conectarse a una API de WhatsApp. 

Tienes dos caminos principales. Lee cuidadosamente las implicaciones de cada uno:

#### 🟢 OPCIÓN 1: Usar un Proveedor por QR (Recomendado para mantener tu número)
*Ejemplos: UltraMsg, CallMeBot, Evolution API.*
- **¿Cómo funciona?**: En la página del proveedor, escaneas un Código QR como si fueras a iniciar sesión en "WhatsApp Web".
- **Ventaja Principal**: **Tu celular sigue funcionando exactamente igual**. Puedes seguir chateando con clientes desde la app de tu teléfono, y el sistema enviará los mensajes automáticos "por debajo" (como si los enviaras tú desde WhatsApp Web).
- **Desventaja**: Depende de que tu teléfono tenga internet (a menos que uses la versión multi-dispositivo) y son servicios de terceros (algunos de pago muy económico, otros gratis).
- **Pasos a seguir si eliges esto**:
  1. Crea una cuenta en [UltraMsg](https://ultramsg.com/) o servicio similar.
  2. Crea una "Instancia" y escanea el código QR con tu celular.
  3. Copia el `Instance ID` y el `Token` que te dan.
  4. En el archivo `index.ts` de la Edge Function, ajusta la URL de la petición `fetch` para que apunte a la API de UltraMsg con esos datos.

#### 🔵 OPCIÓN 2: Usar Meta WhatsApp Cloud API (Oficial)
- **¿Cómo funciona?**: Usas la API directa de Facebook/Meta para Desarrolladores.
- **Ventaja Principal**: Es 100% oficial, súper robusta, y las primeras 1,000 conversaciones mensuales suelen ser gratuitas.
- **Desventaja CRÍTICA**: **Pierdes el acceso a la App de tu celular**. Cuando registras un número telefónico en la API Oficial, ese número se "desconecta" de la aplicación móvil de WhatsApp (y WhatsApp Business). Para volver a chatear manualmente con los clientes, tendrías que pagar un software de atención al cliente (como Manychat o Trengo) conectado a la API. Si quieres usar esta opción sin perder tu WhatsApp actual, **debes comprar un chip/número nuevo solo para el bot**.
- **Pasos a seguir si eliges esto**:
  1. Ve a [Meta for Developers](https://developers.facebook.com/) y crea una App de WhatsApp.
  2. Registra un número de teléfono *nuevo* (o uno que estés dispuesto a perder en la app de tu celular).
  3. Crea "Plantillas de Mensaje" en Meta y espera a que las aprueben.
  4. Obtén el `Access Token` y el `Phone Number ID`.
  5. En el archivo `index.ts`, usa el código de ejemplo de Meta que ya viene comentado y ponle tus credenciales (tokens) usando el comando `supabase secrets set`.

---

### 🧪 ¿Cómo probar si funciona (Una vez configurado el proveedor)?
1. Abre tu terminal y sube la función a Supabase: `npx supabase functions deploy notificaciones-whatsapp` (requiere tener instalado el CLI de Supabase).
2. Configura las variables de entorno de tu proveedor, ej: `npx supabase secrets set WHATSAPP_API_TOKEN="tu_token"`
3. Ve a la tabla `vehiculos` o `pagos` en tu Dashboard de Supabase (Table Editor).
4. Edita un registro (que tenga un número de teléfono válido en el campo correspondiente) y cámbiale el `estatus` de `pendiente` a `aprobado` o `rechazado`.
5. Tu base de datos usará `pg_net` para mandar inmediatamente un JSON (Webhook) a la Edge Function, la cual contactará a tu Proveedor, y ¡el mensaje llegará al WhatsApp destino!

> **💡 Nota Técnica:** Al utilizar `pg_net`, la solicitud HTTP se hace en "background". Esto significa que la aplicación no se congela esperando a que WhatsApp responda, haciendo que la experiencia de usuario siga siendo increíblemente rápida.
