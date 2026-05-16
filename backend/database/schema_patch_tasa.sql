-- 1. Crear tabla de tasas de cambio
CREATE TABLE IF NOT EXISTS public.tasas_cambio (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    moneda VARCHAR(10) NOT NULL,
    valor DECIMAL(10,4) NOT NULL,
    origen VARCHAR(50) NOT NULL,
    fecha_actualizacion TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Habilitar RLS
ALTER TABLE public.tasas_cambio ENABLE ROW LEVEL SECURITY;

-- 3. Políticas
-- Todos pueden ver la tasa de cambio (necesario para el cálculo en el frontend)
CREATE POLICY "Permitir lectura publica de tasas" 
ON public.tasas_cambio FOR SELECT 
TO public
USING (true);

-- Solo los administradores pueden insertar/actualizar tasas
CREATE POLICY "Admin gestiona tasas" 
ON public.tasas_cambio FOR ALL 
TO authenticated 
USING ((SELECT is_admin FROM public.clientes WHERE id = auth.uid()) = TRUE);

-- 4. Insertar valor inicial de seguridad (en caso de que la API falle desde el primer momento)
INSERT INTO public.tasas_cambio (moneda, valor, origen)
VALUES ('EUR', 40.0000, 'MANUAL');
