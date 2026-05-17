-- ==============================================================================
-- SUPABASE DATABASE WEBHOOKS: Notificaciones WhatsApp
-- Descripción: Triggers asíncronos (pg_net) para notificar cambios de estatus 
--              en las tablas 'vehiculos' y 'pagos' a una Edge Function.
-- ==============================================================================

-- 1. Habilitar la extensión pg_net (Por si no está habilitada en el proyecto)
CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

-- ==============================================================================
-- FUNCIÓN GENÉRICA PARA INVOCAR LA EDGE FUNCTION
-- ==============================================================================
-- Nota: Esta función es genérica y puede ser reusada por múltiples triggers.
-- Solo asegúrate de reemplazar los marcadores [TU_PROYECTO_ID] y [TU_SUPABASE_SERVICE_ROLE_KEY].

DROP FUNCTION IF EXISTS public.invoke_whatsapp_notification() CASCADE;

CREATE OR REPLACE FUNCTION public.invoke_whatsapp_notification()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  edge_function_url text := 'https://wrvqcgqpetivoicljdkj.supabase.co/functions/v1/notificaciones-whatsapp';
  service_role_key text := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndydnFjZ3FwZXRpdm9pY2xqZGtqIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3ODUyNjYyNCwiZXhwIjoyMDk0MTAyNjI0fQ.f8mbG755YbnbcrYZUhmf5_cLYvRKuQt_ITUauSKs9Bg';
  payload jsonb;
  request_id bigint;
BEGIN
  -- Empaquetamos la información relevante en el payload JSON.
  -- Enviamos la tabla de origen, el tipo de evento y los datos del registro.
  payload := jsonb_build_object(
    'table', TG_TABLE_NAME,
    'action', TG_OP,
    'record', row_to_json(NEW)
  );

  -- Realizamos la petición HTTP POST de forma asíncrona usando pg_net.
  -- Esto evita bloquear la base de datos esperando a que la Edge Function responda.
  SELECT net.http_post(
      url := edge_function_url,
      headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'Authorization', 'Bearer ' || service_role_key
      ),
      body := payload
  ) INTO request_id;

  RETURN NEW;
END;
$$;

-- ==============================================================================
-- TRIGGER 1: Tabla VEHICULOS
-- ==============================================================================
DROP TRIGGER IF EXISTS trigger_vehiculos_whatsapp ON public.vehiculos;

CREATE TRIGGER trigger_vehiculos_whatsapp
AFTER UPDATE ON public.vehiculos
FOR EACH ROW
-- Se dispara SOLO si el estatus cambió y el nuevo estatus es aprobado o rechazado
WHEN (NEW.estatus IS DISTINCT FROM OLD.estatus AND NEW.estatus IN ('aprobado', 'rechazado'))
EXECUTE FUNCTION public.invoke_whatsapp_notification();


-- ==============================================================================
-- TRIGGER 2: Tabla PAGOS
-- ==============================================================================
DROP TRIGGER IF EXISTS trigger_pagos_whatsapp ON public.pagos;

CREATE TRIGGER trigger_pagos_whatsapp
AFTER UPDATE ON public.pagos
FOR EACH ROW
-- Se dispara SOLO si el estatus cambió y el nuevo estatus es aprobado o rechazado
WHEN (NEW.estatus IS DISTINCT FROM OLD.estatus AND NEW.estatus IN ('aprobado', 'rechazado'))
EXECUTE FUNCTION public.invoke_whatsapp_notification();

-- ==============================================================================
-- FIN DEL SCRIPT
-- ==============================================================================
