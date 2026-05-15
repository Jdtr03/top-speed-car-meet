-- TABLA DE CLIENTES (PERFILES)
-- Vinculada a la tabla auth.users de Supabase
CREATE TABLE IF NOT EXISTS public.clientes (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    cedula VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    correo VARCHAR(255) UNIQUE NOT NULL,
    usuario VARCHAR(50) UNIQUE, -- Para login de admin
    telefono VARCHAR(20),
    is_admin BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- TABLA DE VEHICULOS
CREATE TABLE IF NOT EXISTS public.vehiculos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cliente_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE NOT NULL,
    placa VARCHAR(20) UNIQUE, -- Añadida columna placa única
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    anio INTEGER NOT NULL,
    cilindraje VARCHAR(20),
    tipo_vehiculo VARCHAR(50) NOT NULL, -- Ej: JDM, Euro, Muscle
    estatus VARCHAR(20) DEFAULT 'pendiente' CHECK (estatus IN ('pendiente', 'aprobado', 'rechazado')),
    motivo_rechazo TEXT,
    foto_frontal_url TEXT,
    foto_trasera_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- TABLA DE PAGOS
CREATE TABLE IF NOT EXISTS public.pagos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    vehiculo_id UUID REFERENCES public.vehiculos(id) ON DELETE CASCADE NOT NULL,
    fecha_pago DATE DEFAULT CURRENT_DATE,
    monto_pago DECIMAL(10, 2) NOT NULL,
    referencia_pago VARCHAR(100) UNIQUE NOT NULL,
    comprobante_url TEXT,
    verificado BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- HABILITAR RLS (Row Level Security)
ALTER TABLE public.clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vehiculos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pagos ENABLE ROW LEVEL SECURITY;

-- POLÍTICAS DE SEGURIDAD

-- Clientes: Permitir búsqueda pública por cédula para el login rápido
CREATE POLICY "Permitir búsqueda de correo por cédula" 
ON public.clientes FOR SELECT 
TO anon 
USING (true);

-- Clientes: Solo pueden ver su propio perfil
CREATE POLICY "Clientes pueden ver su propio perfil" 
ON public.clientes FOR SELECT 
USING (auth.uid() = id);

-- Vehículos: Clientes ven solo sus vehículos, Admin ve todos
CREATE POLICY "Clientes ven sus vehículos" 
ON public.vehiculos FOR SELECT 
USING (auth.uid() = cliente_id);

CREATE POLICY "Admin ve todos los vehículos" 
ON public.vehiculos FOR SELECT 
USING ( (SELECT is_admin FROM public.clientes WHERE id = auth.uid()) = TRUE );
