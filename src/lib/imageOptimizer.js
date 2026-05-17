/**
 * Utilidad para optimizar imágenes antes de subirlas a Supabase Storage.
 * Convierte a WebP, redimensiona y comprime para reducir drásticamente el peso.
 * 
 * Uso típico:
 *   import { optimizeImage } from '../lib/imageOptimizer'
 *   const optimized = await optimizeImage(file)         // Para fotos de vehículos (~800px)
 *   const optimized = await optimizeImage(file, 'receipt') // Para comprobantes (~1000px)
 */

/**
 * Configuraciones predefinidas por tipo de imagen.
 * - vehicle: Fotos de autos (se muestran en tarjetas pequeñas, no necesitan ser enormes)
 * - receipt: Comprobantes de pago (necesitan ser legibles pero no gigantes)
 */
const PRESETS = {
  vehicle: {
    maxWidth: 800,    // Antes: 1200. Las tarjetas nunca pasan de ~400px, 800 es más que suficiente
    maxHeight: 600,
    quality: 0.70,    // Antes: 0.80. WebP a 70% se ve excelente y pesa mucho menos
  },
  receipt: {
    maxWidth: 1000,   // Un poco más grande para que los números se lean bien
    maxHeight: 1400,
    quality: 0.72,
  }
}

/**
 * Optimiza una imagen: redimensiona, comprime y convierte a WebP.
 * @param {File} file - El archivo de imagen original
 * @param {'vehicle'|'receipt'} preset - Preset de optimización a usar
 * @returns {Promise<File>} - El archivo optimizado en formato WebP
 */
export const optimizeImage = async (file, preset = 'vehicle') => {
  const config = PRESETS[preset] || PRESETS.vehicle

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (event) => {
      const img = new Image()
      img.src = event.target.result
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let width = img.width
        let height = img.height

        // Redimensionar manteniendo proporción (por ancho Y alto)
        if (width > config.maxWidth) {
          height *= config.maxWidth / width
          width = config.maxWidth
        }
        if (height > config.maxHeight) {
          width *= config.maxHeight / height
          height = config.maxHeight
        }

        canvas.width = Math.round(width)
        canvas.height = Math.round(height)

        const ctx = canvas.getContext('2d')

        // Aplicar suavizado de alta calidad al redimensionar
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        
        canvas.toBlob((blob) => {
          if (!blob) {
            reject(new Error('Error al procesar la imagen'))
            return
          }

          const optimizedFile = new File(
            [blob],
            `${file.name.split('.')[0]}.webp`,
            { type: 'image/webp', lastModified: Date.now() }
          )

          // Log para debugging (puedes quitar esto en producción)
          const reduction = ((1 - optimizedFile.size / file.size) * 100).toFixed(0)
          console.log(
            `📸 Imagen optimizada: ${(file.size / 1024).toFixed(0)}KB → ${(optimizedFile.size / 1024).toFixed(0)}KB (${reduction}% reducción)`
          )

          resolve(optimizedFile)
        }, 'image/webp', config.quality)
      }
      img.onerror = () => reject(new Error('No se pudo cargar la imagen'))
    }
    reader.onerror = () => reject(new Error('No se pudo leer el archivo'))
  })
}
