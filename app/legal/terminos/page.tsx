import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Términos de Uso | Especialistas Financieros",
  description: "Condiciones generales para navegar y utilizar el sitio de Especialistas Financieros.",
};

export default function TerminosPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-16 text-slate-800">
      <Link href="/" className="text-sm text-blue-700 hover:underline">← Volver al inicio</Link>
      <h1 className="mt-6 text-3xl font-bold text-slate-950">Términos de Uso</h1>
      <p className="mt-2 text-sm text-slate-500">Versión para revisión empresarial · 16 de diciembre de 2026</p>
      <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
        <strong>Documento pendiente de validación jurídica.</strong> Estas condiciones son una base general para el sitio informativo. Deben revisarse frente a los contratos, servicios, alianzas, canales de atención y procedimientos reales de la compañía. No sustituyen contratos particulares ni pueden limitar derechos irrenunciables de los consumidores.
      </div>
      <div className="prose prose-slate mt-8 max-w-none">
        <h2>1. Identificación del titular del sitio</h2>
        <p>Este sitio es operado por <strong>Advisor Financial S.A.S.</strong>, NIT 901.570.824-5, con domicilio en Bogotá D. C., Colombia. Dirección: Carrera 49A # 94-32, Bogotá D. C. Correo: <a href="mailto:legal@especialistasfinancieros.com">legal@especialistasfinancieros.com</a>. Teléfono: +57 318 326 9385.</p>

        <h2>2. Aceptación y alcance</h2>
        <p>El acceso y navegación del sitio implican que el visitante conoce estos términos y se compromete a utilizarlo de forma lícita y responsable. Si no está de acuerdo, debe abstenerse de utilizar las funciones del sitio. Las condiciones particulares que se acuerden para un servicio prevalecerán en lo que regulen específicamente, sin desconocer normas imperativas.</p>

        <h2>3. Naturaleza de la información y de la asesoría</h2>
        <p>Los contenidos tienen carácter general e informativo. La información publicada no constituye una oferta irrevocable de crédito, promesa de aprobación, garantía de tasa, plazo, monto, desembolso ni compromiso de una entidad financiera. Las condiciones dependen del perfil del solicitante, la documentación, las políticas vigentes y la evaluación independiente de cada entidad.</p>
        <p>Advisor Financial S.A.S. puede orientar al usuario y, cuando exista un encargo o autorización aplicable, acompañar gestiones ante entidades o proveedores pertinentes. La compañía no sustituye a la entidad que evalúa, aprueba, niega o desembolsa un producto financiero. Ninguna simulación, conversación o envío de formulario equivale por sí solo a una aprobación o a la celebración de un contrato de crédito.</p>

        <h2>4. Solicitudes y canales de contacto</h2>
        <p>Los formularios y enlaces permiten iniciar una comunicación. En la campaña hipotecaria, el formulario prepara un mensaje y redirige a WhatsApp; el visitante debe revisar el contenido y decidir si lo envía. El envío de una consulta no obliga a la compañía a aceptar un encargo ni genera por sí solo una relación contractual. La prestación de servicios, sus alcances, honorarios si los hubiere y obligaciones se definirán por separado cuando corresponda.</p>

        <h2>5. Obligaciones del usuario</h2>
        <ul>
          <li>Suministrar información veraz, completa y actualizada cuando decida compartirla.</li>
          <li>No suplantar a terceros ni suministrar datos personales sin autorización.</li>
          <li>No utilizar el sitio para actividades ilícitas, fraudulentas o que afecten derechos de terceros.</li>
          <li>No intentar acceder sin autorización a sistemas, cuentas, bases de datos o áreas restringidas.</li>
          <li>No introducir código malicioso, interferir con el funcionamiento del sitio ni realizar usos abusivos.</li>
          <li>Proteger sus dispositivos, credenciales y comunicaciones con plataformas externas.</li>
        </ul>

        <h2>6. Propiedad intelectual</h2>
        <p>Salvo que se indique lo contrario, los textos, marcas, logotipos, diseños, elementos gráficos y demás contenidos del sitio están protegidos por las normas aplicables y pertenecen a Advisor Financial S.A.S. o se utilizan con autorización. No se permite reproducirlos, modificarlos, distribuirlos o explotarlos comercialmente sin autorización previa, salvo los usos permitidos por la ley.</p>

        <h2>7. Disponibilidad, enlaces y contenidos de terceros</h2>
        <p>La compañía procura mantener el sitio disponible y actualizado, pero no garantiza funcionamiento ininterrumpido, ausencia de errores o compatibilidad con todos los dispositivos. Podrán realizarse mantenimientos, cambios o suspensiones razonables. Los enlaces externos, incluidos WhatsApp y páginas de entidades, se rigen por las condiciones de sus respectivos operadores y no implican control ni respaldo sobre sus contenidos o servicios.</p>

        <h2>8. Responsabilidad</h2>
        <p>El usuario debe verificar la vigencia y pertinencia de la información antes de tomar decisiones. En la medida permitida por la ley, la compañía no responde por decisiones adoptadas exclusivamente con base en información general del sitio, fallas atribuibles a terceros o interrupciones fuera de su control. Esta disposición no excluye ni limita responsabilidades que legalmente no puedan excluirse, ni afecta los derechos de consumidores o titulares de datos.</p>

        <h2>9. Protección de datos personales</h2>
        <p>El tratamiento de los datos que el usuario suministre se rige por la <Link href="/legal/tratamiento-datos">Política de Tratamiento de Datos Personales</Link> y la <Link href="/legal/privacidad">Política de Privacidad</Link>. El uso del sitio no reemplaza la autorización específica que deba solicitarse para cada finalidad de tratamiento.</p>

        <h2>10. Atención de solicitudes y reclamaciones</h2>
        <p>Para consultas sobre el sitio o estos términos, puede escribir a <a href="mailto:legal@especialistasfinancieros.com">legal@especialistasfinancieros.com</a> o comunicarse al +57 318 326 9385. Las reclamaciones de consumidores y solicitudes de protección de datos se tramitarán conforme a los procedimientos y términos legales aplicables.</p>

        <h2>11. Legislación y jurisdicción</h2>
        <p>Estos términos se interpretan conforme a las leyes de la República de Colombia. Las controversias se someterán a las autoridades competentes, respetando las reglas imperativas de competencia y los derechos de los consumidores.</p>

        <h2>12. Modificaciones y vigencia</h2>
        <p>La compañía podrá modificar estos términos cuando cambien el sitio, sus servicios o las normas aplicables. La versión publicada indicará la fecha de actualización. La continuidad en el uso del sitio después de una actualización supone conocimiento de la nueva versión, sin que ello sustituya las aceptaciones expresas que la ley exija para contratos o tratamientos específicos.</p>
      </div>
    </main>
  );
}
