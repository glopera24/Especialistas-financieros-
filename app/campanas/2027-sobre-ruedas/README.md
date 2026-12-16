# Landing de campaña: 2027 Sobre Ruedas

Ruta: `/campanas/2027-sobre-ruedas`

La landing se integra como una ruta independiente del sitio existente.
No reemplaza la página principal, el simulador, las soluciones ni las APIs existentes.

## Captación de contactos
El formulario utiliza el endpoint existente `POST /api/leads` con `producto: "vehicular"`.
El endpoint existente guarda el prospecto mediante `leadService.create`.
Después de registrar correctamente el lead, se abre WhatsApp de campañas
(+57 323 925 8782) con el resumen de la solicitud.

Se conserva el endpoint y el esquema de leads originales. No se modificó
la configuración de Supabase ni las credenciales del proyecto.

## Imágenes
Los recursos de campaña están en `public/campanas/2027-sobre-ruedas/`.

## Pruebas
1. Instalar dependencias con `npm ci` (si existe package-lock.json).
2. Ejecutar `npm run build`.
3. Ejecutar `npm run dev` y abrir `/campanas/2027-sobre-ruedas`.
4. Probar el formulario con datos autorizados de prueba y verificar el lead
   en el CRM antes de publicar.

## Variables de entorno
Las variables reales no se incluyen en este ZIP. Se conservan en el entorno
de despliegue (por ejemplo, Vercel); no sobrescribirlas con `.env.example`.
