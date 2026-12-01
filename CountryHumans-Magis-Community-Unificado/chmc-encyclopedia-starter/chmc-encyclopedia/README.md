# Country Humans Magic Community

Enciclopedia privada para la comunidad. Proyecto inicial React + TypeScript + Vite + Supabase.

## Requisitos
- Node.js 20 o superior
- Cuenta de Supabase
- Repositorio privado en GitHub

## Ejecutar localmente
1. Descomprimir el proyecto.
2. Abrir una terminal dentro de esta carpeta.
3. Ejecutar `npm install`.
4. Copiar `.env.example` a `.env.local`.
5. Completar las variables de Supabase.
6. Ejecutar `npm run dev`.

## Configurar Supabase
1. En Supabase, abrir SQL Editor.
2. Ejecutar el contenido de `supabase/schema.sql`.
3. En Authentication > Providers, mantener Email habilitado.
4. En Authentication > Settings, deshabilitar los registros públicos (Allow new users to sign up).
5. Crear/invitar tu usuario administrador desde Authentication.
6. En Table Editor > profiles, cambiar tu `role` a `admin`.

La tabla `profiles` crea por defecto a los nuevos usuarios con rol `viewer`. Un administrador debe cambiar el rol a `editor` cuando corresponda.

## Variables de entorno
- `VITE_SUPABASE_URL`: Project URL.
- `VITE_SUPABASE_ANON_KEY`: publishable key (o anon key heredada).

Nunca colocar `service_role`, contraseñas de base de datos ni secretos en variables `VITE_*`, en el navegador o en GitHub.

## Publicación
Importar este repositorio en Vercel y configurar las mismas dos variables de entorno. Build command: `npm run build`. Output directory: `dist`.

## Estado del prototipo
Incluye inicio de sesión, navegación modular, consulta de artículos y editor básico. El acceso depende de la existencia de un perfil autorizado en Supabase. El control fino de roles y la administración visual se ampliarán en siguientes iteraciones.
