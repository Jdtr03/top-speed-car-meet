# 🛡️ Guía de Configuración: Acceso de Administrador

Esta guía te explicará paso a paso cómo crear y activar tu cuenta de administrador para el sistema **Top Speed Venezuela**.

---

## Paso 1: Crear el usuario en Supabase
Primero debemos crear la cuenta técnica en el motor de autenticación.

1.  Entra a tu **Dashboard de Supabase**.
2.  En el menú lateral izquierdo, ve a **Authentication** (el icono de la persona con candado).
3.  Haz clic en el botón azul **"Add user"** y selecciona **"Create new user"**.
4.  Escribe el correo que usarás como admin (ej: `admin@topspeed.com`) y una contraseña segura.
5.  **IMPORTANTE**: Desmarca la casilla que dice *"Auto-confirm user"* si quieres probar el flujo real, o déjala marcada para que el usuario esté activo de inmediato sin revisar el correo.
6.  Dale a **"Create user"**.

---

## Paso 2: Crear el perfil en la tabla Clientes
Para que el sistema reconozca al usuario, este debe existir en la tabla `clientes`. Hay dos formas de hacerlo:

### Opción A (Recomendada y Fácil):
1.  Abre tu aplicación en el navegador.
2.  Ve a la página de **Login de Administrador** (`/login-admin`).
3.  Intenta iniciar sesión con el correo y clave que creaste en el Paso 1.
4.  El sistema te dará un error: *"No tienes permisos de administrador"*. **¡Esto es bueno!** Significa que el sistema ya detectó tu cuenta y creó automáticamente el registro en la base de datos, pero aún no tienes el permiso "llave".

---

## Paso 3: Dar el permiso de Administrador
Ahora vamos a convertir esa cuenta normal en una cuenta de **Super Administrador**.

1.  En Supabase, ve al menú lateral y entra en **Table Editor** (el icono de la cuadrícula/tabla).
2.  Busca y selecciona la tabla llamada **`clientes`**.
3.  Busca la fila donde aparece el correo de administrador que creaste.
4.  Desliza hacia la derecha hasta encontrar la columna **`is_admin`**.
5.  Haz doble clic en esa casilla y cámbiala a **`true`** (o marca el check).
6.  Haz clic en **"Save"** (Guardar).

---

## Paso 4: ¡Listo para entrar!
1.  Regresa a tu aplicación.
2.  Vuelve a intentar el login en el panel de administrador.
3.  Ahora el sistema te dejará pasar directamente al **Admin Dashboard**.

---

## 💡 Consejos de Seguridad
*   **Contraseña Fuerte**: Usa una mezcla de letras, números y símbolos. El administrador tiene acceso a todos los datos de los participantes.
*   **Un solo Admin**: Te recomiendo tener una sola cuenta principal de administrador. Si necesitas que otra persona te ayude, crea un usuario nuevo siguiendo estos mismos pasos.
*   **Cierre de Sesión**: Siempre usa el botón "Cerrar Sesión" al terminar, especialmente si estás en una computadora que no es la tuya.

---
*Documento generado para Top Speed Venezuela - Sistema de Gestión de Eventos.*
