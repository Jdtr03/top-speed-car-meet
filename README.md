# 🏁 TOP SPEED - Portal de Inscripciones (Guía de Producción)

¡La aplicación está lista! Pero para recibir a más de 200 usuarios simultáneos sin errores, debes seguir esta guía de configuración en tu Dashboard de Supabase.

---

## 🚀 GUÍA DE LANZAMIENTO (Producción 200+ Usuarios)

Si esperas un alto volumen de tráfico, los límites gratuitos de Supabase pueden bloquear a tus participantes. Realiza estos cambios en el panel de **Supabase**:

### 1. Configuración de Autenticación (Crítico)
Ve a **Authentication > Settings**:

*   **Rate Limits**:
    *   `Signups per hour`: Súbelo de 3 a **500** (o más).
    *   `Email rate limit`: Súbelo de 3 a **500**.
*   **Email Confirmation**:
    *   **DESACTIVA** `Confirm Email` si quieres que los participantes entren apenas se registren sin tener que revisar su correo. Si lo dejas activo, asegúrate de configurar un proveedor de SMTP real (Resend, SendGrid, Mailgun).
*   **External Providers**:
    *   Asegúrate de que `Allow new users` esté activado.

### 2. Base de Datos y Seguridad (SQL)
Ejecuta esto en el **SQL Editor** para garantizar que el login por Cédula funcione para todos sin errores de permisos:

```sql
-- 1. Permitir que usuarios anónimos busquen el correo asociado a una cédula
CREATE POLICY "Permitir búsqueda de correo por cédula" 
ON public.clientes 
FOR SELECT 
TO anon 
USING (true);

-- 2. Asegurar que los participantes puedan ver sus propios vehículos
ALTER TABLE public.vehiculos ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Usuarios ven sus propios vehiculos" ON public.vehiculos;
CREATE POLICY "Usuarios ven sus propios vehiculos" 
ON public.vehiculos 
FOR SELECT 
USING (auth.uid() = cliente_id);
```

### 3. Almacenamiento (Storage)
Para recibir cientos de fotos de vehículos:
*   Bucket `fotos-vehiculos`: Configúralo como **Public**.
*   Bucket `comprobantes-pago`: Configúralo como **Public**.
*   **Políticas de Storage**: Crea una política que permita `INSERT` para `anon` o `authenticated` si quieres que cualquiera pueda subir fotos durante el registro.

### 4. Capacidad de la Base de Datos
*   El plan gratuito de Supabase aguanta bien 200+ registros, pero si notas lentitud, considera el **Pro Plan** ($25/mes) solo por el mes del evento para tener recursos dedicados.

---

## 🛠️ Estructura del Sistema de Login
El sistema actual está optimizado para eventos masivos:
*   **Identificador**: Cédula (V12345678)
*   **Contraseña**: Teléfono (04121234567)
*   **Captura de Datos**: El correo real se guarda en la tabla `clientes` para tu base de datos de marketing futura.

---

## 💻 Comandos Útiles
*   Desarrollo: `npm run dev`
*   Producción (Build): `npm run build`

**Asistente IA**: Antigravity
**Versión**: 3.0.0 (Production Ready)
