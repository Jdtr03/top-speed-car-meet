# 🤖 Guía Maestra de Contexto para IA: Proyecto Top Speed

Este documento es la **fuente de verdad** del proyecto. Si eres una IA nueva en este chat, lee esto para entender exactamente qué estamos construyendo y cómo.

---

## 🏎️ 1. Visión del Proyecto
Estamos construyendo el **Portal de Participantes para el Expo Show Top Speed Venezuela**. Es una aplicación web para que dueños de autos se registren, inscriban sus vehículos para exhibición, y gestionen sus pagos.

## 🛠️ 2. Stack Tecnológico
*   **Core**: React 18 + Vite.
*   **Estilos**: Tailwind CSS (con un sistema de diseño personalizado).
*   **Iconos**: Google Material Symbols (Rounded).
*   **Backend**: Supabase (Auth, PostgreSQL, Storage).
*   **Enrutamiento**: `react-router-dom`.

## 🎨 3. Sistema de Diseño (Velocity Dark)
El diseño es **Premium, Oscuro y de Alto Rendimiento**.
*   **Colores**: 
    *   `primary`: Azul Neón (`#ADC7FF` / `rgba(173, 199, 255)`).
    *   `background`: Negro Profundo (`#000000`).
    *   `surface`: Gris Carbono muy oscuro.
*   **Fuentes**: 
    *   `Anybody`: Para titulares (Itálica, Black).
    *   `Hanken Grotesk`: Para cuerpo de texto.
    *   `JetBrains Mono`: Para datos técnicos y etiquetas.
*   **Efectos**: Glassmorphism, Carbon textures, Neon glow, y "Metallic Sweep" (brillo metálico al pasar el cursor).

## 📊 4. Estructura de Base de Datos (Supabase)
Relaciones confirmadas (ERD):
*   **`clientes`**: Perfil de usuario vinculado a `auth.users(id)`.
*   **`vehiculos`**: Vinculado a `clientes(id)`. Incluye `placa` única y `estatus` ('pendiente', 'aprobado', 'rechazado').
*   **`pagos`**: Vinculado a `vehiculos(id)`. Gestiona comprobantes de pago.

## 🚀 5. Estado de Implementación (Hito Actual)
- [x] **UI/UX**: Todas las páginas principales implementadas con diseño adaptativo (móvil y PC).
- [x] **Enrutamiento**: Flujo completo configurado en `App.jsx`.
- [x] **Backend & Auth**: Supabase integrado. Autenticación por Cédula y Teléfono funcional.
- [x] **Base de Datos & Seguridad**: Políticas RLS configuradas para SELECT, INSERT y UPDATE.
- [x] **Tiempo Real**: Suscripciones `realtime` activas en paneles de Usuario y Administrador para refresco automático.
- [x] **Flujo de Pagos**: Lógica avanzada ("Pagar Todos") implementada. Validaciones estrictas de formularios.
- [x] **Panel Admin**: Funciones de aprobación de flota/pagos y vista de "Inscripciones Finalizadas" operativas.
- [ ] **PRÓXIMO PASO**: Preparación final para el lanzamiento en producción (Vercel/Netlify), monitoreo de rendimiento y pruebas de estrés.

## 🧭 6. Mapa de Rutas
*   `/`: Home Page con Hero y CTA.
*   `/login-participant`: Acceso para usuarios.
*   `/register`: Formulario de creación de cuenta.
*   `/dashboard-user`: Panel privado con la flota del usuario.
*   `/enroll-vehicle`: Formulario técnico de inscripción de auto (Fotos Frontal y Trasera).
*   `/payment`: Portal de registro de comprobantes.
*   `/login-admin`: Acceso restringido.
*   `/dashboard-admin`: Panel global para aprobación de vehículos.

---

## 🧠 Instrucciones para la IA
1.  **Consistencia Visual**: No uses colores genéricos de Tailwind. Usa las variables definidas en `index.css` (ej. `text-primary`, `bg-surface-container`).
2.  **Seguridad**: Todas las consultas a Supabase deben considerar RLS. Usa `auth.uid()` para filtrar datos.
3.  **Multimedia**: Las imágenes deben optimizarse antes de subir al storage `fotos-vehiculos`.
4.  **Idioma**: Toda la interfaz para el usuario final debe estar en **Español**. Los nombres de variables y código en **Inglés**.
