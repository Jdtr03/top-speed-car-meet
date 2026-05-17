-- 1. Agregar la columna 'terminos_aceptados' a la tabla de clientes si no existe
ALTER TABLE public.clientes 
ADD COLUMN IF NOT EXISTS terminos_aceptados BOOLEAN DEFAULT FALSE;

-- 2. Eliminar la política de actualización si ya existe para evitar errores
DROP POLICY IF EXISTS "Usuarios pueden actualizar su propio perfil" ON public.clientes;

-- 3. Crear la política que permite a los usuarios actualizar sus propios perfiles (para marcar los términos como aceptados)
CREATE POLICY "Usuarios pueden actualizar su propio perfil" 
ON public.clientes FOR UPDATE 
TO authenticated 
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);
