## 🛠️ PASO 1: Ajustes en tu Dashboard de Supabase

Como ya tienes tablas creadas, **no necesitas borrarlas**. Solo vamos a "parcharlas" para que sean seguras y funcionen con la aplicación:

1.  **Ajustar SQL**:
    *   Ve a la sección **SQL Editor**.
    *   Ejecuta el contenido de `backend/database/schema_patch.sql` (lo crearé a continuación). Esto asegurará que los IDs estén vinculados correctamente y que las políticas de seguridad usen `authenticated` en lugar de `anon`.
2.  **Verificar Storage**:
    *   Asegúrate de tener estos 3 buckets creados: `fotos_participantes`, `comprobantes-pago` y `fotos-vehiculos`.
3.  **Obtener Credenciales**:
    *   Ve a **Project Settings > API** y copia la URL y la Anon Key.

---

## 💻 PASO 2: Configuración en el Proyecto (Antigravity)

1.  **Archivo `.env`**:
    *   Abre el archivo `.env` y pega tus credenciales.
2.  **Guía para otras IA**:
    *   He creado un archivo llamado `DEVELOPER_GUIDE.md`. Si usas otra IA, **pégale el contenido de ese archivo** para que entienda perfectamente cómo funciona el sistema sin que tengas que explicarle todo de nuevo.
2.  **Sincronizar GitHub**:
    *   Dime: *"Sube los cambios a GitHub"* para que yo guarde esta configuración inicial en tu repositorio.

---

## 📈 Plan de Migración: De Datos Estáticos a Reales

Para que la aplicación funcione con tu base de datos pero mantenga el **diseño premium**, seguiremos este orden:

### 1. Fase de Autenticación (Auth)
*   **Actual**: El login solo te redirige de página.
*   **Real**: Usaremos `supabase.auth.signInWithOtp` (o password) para validar al usuario. Al entrar, guardaremos la sesión en el estado global de la app.
*   **Visual**: Mantendremos las animaciones de carga y los efectos de brillo neón mientras se valida la cuenta.

### 2. Fase de Perfil de Usuario
*   **Actual**: El nombre en el Dashboard es estático.
*   **Real**: Haremos un `SELECT` a la tabla `clientes` usando el `auth.uid()` del usuario logueado para mostrar su nombre y cédula real.

### 3. Fase de Vehículos (Bento Grid Dinámico)
*   **Actual**: Los carros son un array de objetos dentro del código.
*   **Real**: Sustituiremos el array `cars` por un `useState([])`. Usaremos `useEffect` para traer los datos de la tabla `vehiculos`.
*   **Visual**: Cada tarjeta seguirá teniendo el efecto "Metallic Sweep" y la barra de progreso de estatus, pero los datos vendrán de la base de datos.

### 4. Fase de Multimedia (Storage)
*   **Actual**: Fotos de Unsplash/Google.
*   **Real**: Las URLs de las fotos vendrán de los buckets `fotos-vehiculos`. Implementaremos una función de carga con pre-visualización antes de subir.

### 5. Fase de Pagos y Estatus
*   **Actual**: Status "Revision" fijo.
*   **Real**: El color de la barra de progreso cambiará dinámicamente según el campo `estatus` de la base de datos (Ej: Amarillo = Pendiente, Verde = Aprobado, Rojo = Rechazado).

---

## 🛡️ Seguridad y Persistencia
*   Utilizaremos `sessionStorage` para mantener al usuario logueado durante la sesión.
*   Implementaremos un **Auto-Logout de 2 minutos** por inactividad para proteger los datos en dispositivos compartidos.

---

## 🛡️ Seguridad Importante

*   **RLS**: Ya está incluido en el archivo `schema.sql`. Esto evita que otros vean tus datos.
*   **Git**: El archivo `.env` está ignorado en `.gitignore` por seguridad, pero recuerda mantener tus llaves privadas a salvo.

---

**¿Listo para empezar?** Pega tus llaves en el `.env` y dime: *"Empecemos con la Fase 1: Registro Real"*.
