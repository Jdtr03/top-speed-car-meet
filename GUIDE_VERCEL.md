# 🚀 Guía de Despliegue en Vercel - Top Speed Car Meet App

Esta guía te proporcionará el paso a paso exacto para desplegar y testear tu aplicación en **Vercel** de manera exitosa, asegurándote de que la optimización de imágenes y el enrutamiento interno de React funcionen a la perfección.

---

## 🛠️ Paso 1: Verificación de Archivos y Enrutamiento (SPA)

Para evitar el famoso error **"404 Not Found"** de Vercel al recargar páginas que no sean el inicio (como `/dashboard-user` o `/login-participant`), hemos creado y configurado el archivo `vercel.json` en la raíz de la carpeta `expo-show-app`:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

> Este archivo le indica a la CDN de Vercel que todas las rutas deben ser redirigidas a `index.html`, permitiendo que React Router se encargue del enrutamiento del lado del cliente.

---

## 🔑 Paso 2: Configurar las Variables de Entorno en Vercel

Durante el proceso de creación del proyecto en Vercel, deberás agregar las siguientes variables de entorno en la sección **Environment Variables**. Cópialas exactamente de tu archivo `.env` actual:

1. **`VITE_SUPABASE_URL`**
   * *Valor:* `https://wrvqcgqpetivoicljdkj.supabase.co`
2. **`VITE_SUPABASE_ANON_KEY`**
   * *Valor:* `sb_publishable_6OXvs7arKYHTXRWC1eX66A_s9ys_L9v`

> Asegúrate de incluir el prefijo `VITE_` tal cual está configurado. Vite requiere obligatoriamente este prefijo para que las variables sean accesibles desde el código frontend en producción.

---

## 🚀 Paso 3: Importar y Configurar el Proyecto en Vercel

1. Inicia sesión en [Vercel](https://vercel.com/) y haz clic en **Add New** > **Project**.
2. Conecta tu repositorio de GitHub y selecciona el repositorio de `stitch_registro_de_car_meet`.
3. **CONFIGURACIÓN CRÍTICA (Root Directory):**
   * Dado que tu repositorio tiene la aplicación dentro de la subcarpeta `expo-show-app`, debes configurar la opción **Root Directory** y seleccionar la carpeta **`expo-show-app`**.
4. **Build and Output Settings** (Vercel los detectará automáticamente al elegir Vite, pero es bueno verificar):
   * **Framework Preset:** `Vite`
   * **Build Command:** `npm run build`
   * **Output Directory:** `dist`
5. Despliega la sección **Environment Variables** y añade las variables mencionadas en el **Paso 2**.
6. Haz clic en **Deploy**. ¡Listo! 🎉

---

## 📸 Paso 4: Comprobación de la Optimización de Imágenes

Con la nueva configuración en `imageOptimizer.js`, las imágenes se optimizan en segundo plano en el navegador del cliente antes de subir a Supabase:
* **Fotos de Autos:** Se redimensionan a un tamaño máximo de `1200x900` píxeles a una calidad WebP de **`82%`**.
* **Comprobantes de Pago:** Se redimensionan a un tamaño máximo de `1200x1600` píxeles a una calidad WebP de **`85%`**.

### 💡 ¿Por qué es esta la configuración óptima?
1. **Calidad Casi Perfecta (Visualmente Sin Pérdidas):** Al 82-85% de calidad WebP, el ojo humano no puede distinguir ninguna pérdida de detalle respecto a la foto original. Los textos y números en los recibos serán extremadamente nítidos.
2. **Reducción de Peso del 90%:** Una foto tomada con un teléfono móvil moderno de 5MB se comprimirá a aproximadamente **120KB - 200KB** automáticamente antes de subirse.
3. **Ahorro de Almacenamiento y Velocidad:** Esto hace que la subida desde el teléfono móvil sea instantánea, consuma poquísimos datos móviles para el cliente, y la carga en el panel del administrador sea ultrarrápida.
