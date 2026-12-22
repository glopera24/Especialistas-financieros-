"use client";

import { useState } from "react";
import Image from "next/image";
import brandLogo from "../../icon.png";
import type { FormEvent } from "react";
import styles from "./page.module.css";

const WHATSAPP = "573239258782";

type FormData = {
  nombre: string;
  celular: string;
  ciudad: string;
  tipoVivienda: string;
  valor: string;
  cuotaInicial: string;
  tipoIngreso: string;
};

const cities = [
  "Bogotá D. C.",
  "Soacha",
  "Chía",
  "Cajicá",
  "Cota",
  "Mosquera",
  "Funza",
  "Madrid",
  "Facatativá",
  "Medellín",
  "Cali",
  "Barranquilla",
  "Bucaramanga",
  "Cartagena",
  "Pereira",
  "Manizales",
  "Armenia",
  "Ibagué",
  "Otra ciudad",
];

export default function MortgageLanding() {
  const [form, setForm] = useState<FormData>({
    nombre: "",
    celular: "",
    ciudad: "Bogotá D. C.",
    tipoVivienda: "Vivienda nueva",
    valor: "",
    cuotaInicial: "",
    tipoIngreso: "Empleado",
  });
  const [consent, setConsent] = useState(false);

  function update(field: keyof FormData, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consent) return;

    const params = new URLSearchParams(window.location.search);
    const tracking = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ]
      .map((key) => {
        const value = params.get(key);
        return value ? `${key}: ${value}` : "";
      })
      .filter(Boolean)
      .join("\n");

    const message = [
      "🏡 NUEVA SOLICITUD - TU VIVIENDA, SÍ ES POSIBLE",
      "",
      "Hola, quiero recibir asesoría para financiar la compra de una vivienda.",
      "",
      `Nombre: ${form.nombre}`,
      `Celular: ${form.celular}`,
      `Ciudad de interés: ${form.ciudad}`,
      `Tipo de vivienda: ${form.tipoVivienda}`,
      `Valor aproximado: ${form.valor || "Por definir"}`,
      `Cuota inicial disponible: ${form.cuotaInicial || "Por definir"}`,
      `Tipo de ingreso: ${form.tipoIngreso}`,
      "",
      "Autorización de contacto: Aceptada",
      "Campaña: Tu vivienda, sí es posible",
      tracking ? `Origen de campaña:\n${tracking}` : "Origen: Landing hipotecaria",
    ].join("\n");

    window.location.href =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
  }

  const quickMessage = encodeURIComponent(
    "Hola, quiero información para financiar la compra de una vivienda nueva o usada."
  );
  const whatsappLink = `https://wa.me/${WHATSAPP}?text=${quickMessage}`;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.brand} href="https://especialistasfinancieros.com" aria-label="Especialistas Financieros, inicio">
          <Image src={brandLogo} alt="Especialistas Financieros" className={styles.brandLogo} priority />
          <span>Especialistas<br />Financieros</span>
        </a>
        <nav className={styles.nav} aria-label="Navegación principal">
          <a href="https://especialistasfinancieros.com">Inicio</a>
          <a href="https://especialistasfinancieros.com/campanas/2027-sobre-ruedas">Financiación vehicular</a>
          <a href="#viviendas" className={styles.active}>Crédito hipotecario</a>
          <a href="#beneficios">Beneficios</a>
          <a className={styles.navCta} href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp 323 925 8782</a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroImage} aria-hidden="true" />
        <div className={styles.heroShade} />
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>CRÉDITO HIPOTECARIO · BOGOTÁ Y COLOMBIA</span>
          <h1>Tu próximo hogar comienza con <em>una decisión.</em></h1>
          <p className={styles.lead}>
            Encuentra orientación para financiar la compra de tu vivienda nueva o usada,
            con asesoría personalizada y acompañamiento durante el proceso.
          </p>
          <div className={styles.heroPoints}>
            <div><span>⌂</span><strong>Vivienda<br />nueva o usada</strong></div>
            <div><span>▤</span><strong>Alternativas de<br />financiación</strong></div>
            <div><span>↗</span><strong>Acompañamiento<br />experto</strong></div>
          </div>
        </div>

        <div className={styles.formCard} id="solicitud">
          <div className={styles.formHeading}>
            <span className={styles.homeIcon}>⌂</span>
            <div><span className={styles.formEyebrow}>DA EL PRIMER PASO</span><h2>Solicita tu asesoría ahora</h2></div>
          </div>
          <p className={styles.formIntro}>Cuéntanos qué vivienda buscas y un asesor te contactará por WhatsApp.</p>
          <form onSubmit={submit}>
            <label>Nombre completo *
              <input required autoComplete="name" value={form.nombre} onChange={(e) => update("nombre", e.target.value)} placeholder="¿Cómo te llamas?" />
            </label>
            <label>Celular / WhatsApp *
              <input required type="tel" inputMode="tel" pattern="[0-9+() -]{7,20}" autoComplete="tel" value={form.celular} onChange={(e) => update("celular", e.target.value)} placeholder="Tu número de contacto" />
            </label>
            <label>Ciudad de interés *
              <select required value={form.ciudad} onChange={(e) => update("ciudad", e.target.value)}>
                {cities.map((city) => <option key={city}>{city}</option>)}
              </select>
            </label>
            <label>Tipo de vivienda *
              <select value={form.tipoVivienda} onChange={(e) => update("tipoVivienda", e.target.value)}>
                <option>Vivienda nueva</option>
                <option>Vivienda usada</option>
                <option>Estoy evaluando opciones</option>
              </select>
            </label>
            <label>Valor aproximado de la vivienda
              <select value={form.valor} onChange={(e) => update("valor", e.target.value)}>
                <option value="">Selecciona un rango (opcional)</option>
                <option>Menos de $150 millones</option>
                <option>$150 a $250 millones</option>
                <option>$250 a $400 millones</option>
                <option>$400 a $600 millones</option>
                <option>Más de $600 millones</option>
                <option>Aún no lo sé</option>
              </select>
            </label>
            <label>¿Cuánto tienes para la cuota inicial?
              <select value={form.cuotaInicial} onChange={(e) => update("cuotaInicial", e.target.value)}>
                <option value="">Selecciona una opción (opcional)</option>
                <option>Aún no tengo ahorro</option>
                <option>Menos de $30 millones</option>
                <option>$30 a $60 millones</option>
                <option>$60 a $100 millones</option>
                <option>Más de $100 millones</option>
                <option>Necesito orientación</option>
              </select>
            </label>
            <label>Tipo de ingreso *
              <select value={form.tipoIngreso} onChange={(e) => update("tipoIngreso", e.target.value)}>
                <option>Empleado</option>
                <option>Independiente</option>
                <option>Pensionado</option>
                <option>Ingresos mixtos</option>
              </select>
            </label>
            <label className={styles.consent}>
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
              <span>Autorizo a Advisor Financial S.A.S. a tratar mis datos para atender esta solicitud y contactarme. He leído la <a href="/legal/tratamiento-datos" target="_blank" rel="noreferrer">Política de Tratamiento de Datos Personales</a>.</span>
            </label>
            <button className={styles.submitButton} type="submit">Solicitar asesoría por WhatsApp <span>→</span></button>
            <p className={styles.formNote}>Tu información se incluirá en el mensaje de WhatsApp que decidas enviar. Este formulario no representa una aprobación de crédito.</p>
          </form>
        </div>
      </section>

      <section className={styles.housing} id="viviendas">
        <article className={styles.housingCard}>
          <div className={styles.newHome} />
          <div className={styles.housingOverlay}><span>01 · COMPRA</span><h2>Vivienda nueva</h2><p>Explora alternativas para comprar sobre planos, en construcción o vivienda terminada.</p><a href="#solicitud">Quiero comprar <b>→</b></a></div>
        </article>
        <article className={styles.housingCard}>
          <div className={styles.usedHome} />
          <div className={styles.housingOverlay}><span>02 · COMPRA</span><h2>Vivienda usada</h2><p>Conoce opciones de financiación para esa casa o apartamento que ya encontraste.</p><a href="#solicitud">Quiero comprar <b>→</b></a></div>
        </article>
      </section>

      <section className={styles.benefits} id="beneficios">
        <div className={styles.sectionIntro}><span className={styles.kicker}>TU PROYECTO MERECE UNA BUENA GUÍA</span><h2>¿Por qué hacerlo <em>con nosotros?</em></h2><p>Te acompañamos a explorar alternativas de financiación de acuerdo con tu perfil y capacidad financiera.</p></div>
        <div className={styles.benefitGrid}>
          <article><span>◇</span><h3>Asesoría personalizada</h3><p>Conocemos tu necesidad y orientamos el proceso según tu situación.</p></article>
          <article><span>▤</span><h3>Múltiples alternativas</h3><p>Te ayudamos a comparar opciones disponibles en distintas entidades.</p></article>
          <article><span>◷</span><h3>Acompañamiento</h3><p>Desde la evaluación inicial hasta las etapas de gestión y desembolso.</p></article>
          <article><span>↗</span><h3>Claridad y confianza</h3><p>Información clara para que tomes decisiones con mayor tranquilidad.</p></article>
        </div>
      </section>

      <section className={styles.steps} id="como-funciona">
        <div className={styles.stepsTitle}><span className={styles.kicker}>UN CAMINO MÁS CLARO</span><h2>Así de fácil es acercarte a tu vivienda.</h2></div>
        <div className={styles.stepGrid}>
          <article><b>1</b><h3>Cuéntanos tu necesidad</h3><p>Diligencia el formulario con la información básica de tu proyecto.</p></article>
          <article><b>2</b><h3>Revisamos alternativas</h3><p>Un asesor conversa contigo y orienta las opciones según tu perfil.</p></article>
          <article><b>3</b><h3>Avanza acompañado</h3><p>Si decides continuar, te acompañamos en la gestión ante la entidad.</p></article>
        </div>
      </section>

      <section className={styles.coverage}>
        <div><span className={styles.pin}>⌖</span><h2>Cerca de tu proyecto,<br />en las principales ciudades.</h2><p>Bogotá y municipios cercanos son nuestra prioridad. También atendemos solicitudes de las principales ciudades de Colombia.</p></div>
        <ul><li>Bogotá y alrededores</li><li>Medellín</li><li>Cali</li><li>Barranquilla</li><li>Bucaramanga</li><li>Cartagena</li><li>Pereira y más ciudades</li></ul>
      </section>

      <section className={styles.finalCta}>
        <div><span className={styles.kicker}>EL HOGAR QUE IMAGINAS</span><h2>Haz realidad el hogar <em>que sueñas.</em></h2><p>Da el primer paso. Conversemos sobre tu proyecto de vivienda.</p></div>
        <a href={whatsappLink} target="_blank" rel="noreferrer">Habla con un asesor <strong>WhatsApp 323 925 8782</strong></a>
      </section>

      <footer className={styles.footer}>
        <a className={styles.brand} href="https://especialistasfinancieros.com"><Image src={brandLogo} alt="Especialistas Financieros" className={styles.brandLogo} priority /><span>Especialistas<br />Financieros</span></a>
        <p>Crédito hipotecario · Vivienda nueva y usada · Bogotá y Colombia</p>
        <small>Especialistas Financieros es una marca comercial de Advisor Financial JYG S.A.S. · NIT 901.570.824-5. WhatsApp de campañas: +57 323 925 8782.</small>
        <small>La asesoría y gestión están sujetas a la evaluación del perfil del solicitante y a las políticas, requisitos y aprobación de cada entidad financiera. Especialistas Financieros no garantiza la aprobación de créditos ni condiciones específicas de financiación.</small>
      </footer>
      <a className={styles.floatingWhatsApp} href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp">WhatsApp <span>↗</span></a>
    </main>
  );
}
