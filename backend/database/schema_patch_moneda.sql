-- ==============================================================================
-- PATCH: Agregar columnas metodo_pago y moneda a la tabla de pagos
-- Descripción: Permite identificar si un pago fue hecho en EUR (Zelle) o BS (Pago Móvil)
-- ==============================================================================

-- 1. Agregar columna para el método de pago
ALTER TABLE public.pagos 
ADD COLUMN IF NOT EXISTS metodo_pago VARCHAR(20) DEFAULT 'zelle';

-- 2. Agregar columna para la moneda del monto registrado
ALTER TABLE public.pagos 
ADD COLUMN IF NOT EXISTS moneda VARCHAR(5) DEFAULT 'EUR';

-- NOTA: Los pagos anteriores quedarán con los valores por defecto (zelle / EUR).
-- Si tienes pagos anteriores que fueron por pago móvil, puedes actualizarlos manualmente:
-- UPDATE public.pagos SET metodo_pago = 'pagomovil', moneda = 'BS' WHERE monto_pagado > 500;
