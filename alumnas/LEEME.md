# Alumnas del ebook

Quién puede entrar a los módulos. Sin contraseña: la persona escribe su email y, si
figura en la lista, ingresa y queda guardado en su dispositivo.

## Dónde se administra

En el **panel de Veinte** (`/admin`, el mismo login de los productos), pestaña
**Alumnas del ebook**. Ahí Mar puede:

- **Agregar** una alumna (nombre, email y, si quiere, apellido y celular).
- **Editar** (por ejemplo, corregir un email mal tipeado).
- **Quitar** a quien ya no va. Pierde el acceso la próxima vez que abra el ebook.
- **Importar** varias juntas: copia las filas de Excel o Google Sheets (columnas: nombre,
  apellido, email, celular) y las pega. Avisa cuáles ya estaban y cuáles tienen errores.

Los cambios se aplican al instante, sin publicar nada.

## Cómo funciona por dentro

- La lista vive en Supabase (tabla `alumnas`, definida en `supabase/alumnas.sql` del repo
  de Veinte). Solo las cuentas admin pueden leerla o modificarla.
- El ebook no descarga la lista: solo le pregunta a Supabase "¿este email está habilitado?"
  (función `email_habilitado`) y recibe sí o no. Ver `src/lib/acceso.ts`.
- Con un email ya aceptado se entra directo; en segundo plano se revalida al abrir el sitio
  y cada 30 minutos que la pestaña vuelve a estar a la vista. Si Supabase no responde, quien
  ya había ingresado no queda afuera.
- Es un portero, no una caja fuerte: el contenido sigue viajando al navegador.

## Configuración

El ebook necesita las mismas variables que Veinte (ver `.env.example`):
`VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`, también cargadas en el proyecto de Vercel
del ebook. Para trabajar en local sin pedir email, `.env.local` con `VITE_ACCESO_ABIERTO=1`
(solo vale con `npm run dev`).

## Archivos de esta carpeta

- `alumnas.ejemplo.csv`: formato de ejemplo para importar.
- `alumnas.csv` (no se sube a GitHub, el repo es público): copia local de la lista, solo
  para importarla.
