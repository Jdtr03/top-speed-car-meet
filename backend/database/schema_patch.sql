-- SCRIPT DE AJUSTE PARA TABLAS EXISTENTES
-- Ejecuta esto en el SQL Editor de Supabase

-- 1. Asegurar que las tablas tengan RLS habilitado
ALTER TABLE IF EXISTS public.clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.vehiculos ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS public.pagos ENABLE ROW LEVEL SECURITY;

-- 2. Eliminar políticas antiguas de 'anon' (ajusta los nombres si son diferentes en tu dashboard)
DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON public.clientes;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.clientes;
DROP POLICY IF EXISTS "Permitir lectura publica de pagos" ON public.pagos;
DROP POLICY IF EXISTS "Permitir subida de pago publica" ON public.pagos;
DROP POLICY IF EXISTS "Permitir inscripcion publica" ON public.vehiculos;
DROP POLICY IF EXISTS "Permitir lectura publica de vehiculos" ON public.vehiculos;

-- 3. Crear nuevas políticas basadas en AUTHENTICATED para máxima seguridad

-- CLIENTES
CREATE POLICY "Usuarios pueden ver su propio perfil" 
ON public.clientes FOR SELECT 
TO authenticated 
USING (auth.uid() = id);

CREATE POLICY "Usuarios pueden insertar su propio perfil" 
ON public.clientes FOR INSERT 
TO authenticated 
WITH CHECK (auth.uid() = id);

-- VEHICULOS
CREATE POLICY "Usuarios ven sus propios vehículos" 
ON public.vehiculos FOR SELECT 
TO authenticated 
USING (auth.uid() = cliente_id);

CREATE POLICY "Usuarios insertan sus propios vehículos" 
ON public.vehiculos FOR INSERT 
TO authenticated 
WITH CHECK (auth.uid() = cliente_id);

-- PAGOS
CREATE POLICY "Usuarios ven sus propios pagos" 
ON public.pagos FOR SELECT 
TO authenticated 
USING (
  EXISTS (
    SELECT 1 FROM public.vehiculos 
    WHERE vehiculos.id = pagos.vehiculo_id 
    AND vehiculos.cliente_id = auth.uid()
  )
);

CREATE POLICY "Usuarios insertan sus propios pagos" 
ON public.pagos FOR INSERT 
TO authenticated 
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.vehiculos 
    WHERE vehiculos.id = pagos.vehiculo_id 
    AND vehiculos.cliente_id = auth.uid()
  )
);
