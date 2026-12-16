import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad | Especialistas Financieros",
  description: "Aviso de privacidad y condiciones generales de uso de la información en especialistasfinancieros.com.",
};

export default function PrivacidadPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-16 text-slate-800">
      <Link href="/" className="text-sm text-blue-700 hover:underline">← Volver al inicio</Link>
      <h1 className="mt-6 text-3xl font-bold text-slate-950">Política de Privacidad</h1>
      <p className="mt-2 text-sm text-slate-500">Versión para revisión empresarial · 16 de diciembre de 2026</p>
      <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <strong>Documento pendiente de validación interna y jurídica.</strong> Este texto describe el funcionamiento conocido del sitio y debe contrastarse con las herramientas efectivamente instaladas, los proveedores tecnológicos, los registros del servidor y los procedimientos internos de Advisor Financial S.A.S. antes de adoptarse como versión definitiva.
      </div>
      <div className="prose prose-slate mt-8 max-w-none">
        <h2>1. Responsable y contacto</h2>
        <p><strong>Razón social:</strong> Advisor Financial S.A.S.<br />
        <strong>NIT:</strong> 901.570.824-5 (dato suministrado por la compañía).<br />
        <strong>Domicilio:</strong> Bogotá D. C., Colombia.<br />
        <strong>Dirección:</strong> Carrera 49A # 94-32, Bogotá D. C., Colombia.<br />
        <strong>Correo:</strong> <a href="mailto:legal@especialistasfinancieros.com">legal@especialistasfinancieros.com</a>.<br />
        <strong>Teléfono:</strong> +57 318 326 9385.</p>

        <h2>2. Alcance</h2>
        <p>Esta política informa cómo se presenta y utiliza el sitio especialistasfinancieros.com y qué aspectos de privacidad deben tenerse en cuenta al navegar, contactar a la compañía o solicitar orientación. El tratamiento de datos personales se desarrolla con mayor detalle en la <Link href="/legal/tratamiento-datos">Política de Tratamiento de Datos Personales</Link>, que forma parte de la información de privacidad del sitio.</p>

        <h2>3. Información que puede intervenir</h2>
        <p>Según la función que utilice el visitante, puede suministrar datos de identificación y contacto, ciudad, preferencias o necesidades generales de financiación y la información que incluya voluntariamente en sus comunicaciones. En la campaña hipotecaria, el formulario prepara un mensaje con los datos diligenciados y redirige al usuario a WhatsApp; el usuario decide si envía ese mensaje. No debe incluir claves, contraseñas, números completos de tarjetas ni datos sensibles innecesarios.</p>
        <p>Al navegar, el proveedor de alojamiento y los servicios técnicos utilizados para operar el sitio podrían procesar datos técnicos habituales, como dirección IP, fecha y hora de acceso, navegador, dispositivo, páginas solicitadas y registros de seguridad. La compañía debe verificar qué registros, cookies, etiquetas o herramientas de medición están realmente activas y actualizar esta política si corresponde.</p>

        <h2>4. Finalidades</h2>
        <ul>
          <li>Mostrar información sobre la compañía, sus servicios y campañas.</li>
          <li>Permitir que el visitante se comunique y solicite orientación.</li>
          <li>Responder consultas y dar continuidad a solicitudes iniciadas por el usuario.</li>
          <li>Proteger la disponibilidad, seguridad y funcionamiento del sitio.</li>
          <li>Cumplir obligaciones legales y atender requerimientos legítimos de autoridades.</li>
          <li>Realizar medición o comunicaciones comerciales únicamente cuando exista una base legal y, cuando corresponda, autorización del titular.</li>
        </ul>

        <h2>5. WhatsApp y servicios de terceros</h2>
        <p>Al seleccionar enlaces o botones de WhatsApp, el visitante sale del entorno del sitio y utiliza un servicio operado por un tercero, sujeto a sus propios términos y políticas. La compañía no controla las prácticas de privacidad, disponibilidad o seguridad de plataformas externas. Antes de enviar información, el usuario debe revisar las condiciones del proveedor correspondiente.</p>
        <p>El sitio también depende de proveedores de infraestructura, alojamiento, seguridad y otros servicios tecnológicos que pueden tratar información para prestar sus servicios. La compañía debe mantener identificados dichos proveedores, sus ubicaciones y las condiciones contractuales aplicables.</p>

        <h2>6. Cookies y tecnologías similares</h2>
        <p>El navegador puede almacenar cookies o tecnologías similares por razones técnicas, de seguridad, preferencias o medición, dependiendo de las herramientas habilitadas en cada momento. La configuración del navegador permite revisar, bloquear o eliminar cookies; hacerlo puede afectar algunas funciones. Esta sección debe ajustarse al inventario real de cookies y herramientas de analítica o publicidad que utilice el sitio.</p>

        <h2>7. Seguridad y conservación</h2>
        <p>La compañía debe aplicar medidas razonables para proteger la información y limitar el acceso a quienes la necesiten para sus funciones. La información se conservará durante el tiempo necesario para las finalidades informadas y los deberes legales o contractuales aplicables. Los periodos concretos y procedimientos de eliminación deben estar definidos internamente.</p>

        <h2>8. Derechos y solicitudes</h2>
        <p>Las solicitudes relacionadas con datos personales, incluyendo conocer, actualizar, rectificar o solicitar supresión cuando proceda, se atienden conforme a la ley y a la <Link href="/legal/tratamiento-datos">Política de Tratamiento de Datos Personales</Link>. Canal: <a href="mailto:legal@especialistasfinancieros.com">legal@especialistasfinancieros.com</a>.</p>

        <h2>9. Enlaces externos</h2>
        <p>El sitio puede incluir enlaces a páginas de entidades financieras, plataformas de mensajería u otros terceros. Estos enlaces se facilitan por conveniencia y no significan que Advisor Financial S.A.S. controle, certifique o adopte las políticas de esos sitios. El visitante debe consultar sus avisos y condiciones.</p>

        <h2>10. Cambios</h2>
        <p>La compañía podrá actualizar esta política para reflejar cambios legales, operativos o tecnológicos. La versión publicada indicará la fecha de actualización. Los cambios materiales se comunicarán por los medios que resulten adecuados.</p>
      </div>
    </main>
  );
}
