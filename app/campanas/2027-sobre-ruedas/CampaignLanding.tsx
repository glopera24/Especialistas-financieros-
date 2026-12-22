
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import styles from "./page.module.css";

const WHATSAPP = "573239258782";

type FormData = {
  nombre: string;
  celular: string;
  ciudad: string;
  tipoVehiculo: string;
  valor: string;
  cuotaInicial: string;
};

export default function CampaignLanding() {
  const [form, setForm] = useState<FormData>({
    nombre: "",
    celular: "",
    ciudad: "",
    tipoVehiculo: "Vehículo nuevo",
    valor: "",
    cuotaInicial: "",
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
      "🚗 NUEVA SOLICITUD - 2027 SOBRE RUEDAS",
      "",
      "Hola, quiero recibir asesoría para financiar un vehículo.",
      "",
      `Nombre: ${form.nombre}`,
      `Celular: ${form.celular}`,
      `Ciudad: ${form.ciudad}`,
      `Tipo de vehículo: ${form.tipoVehiculo}`,
      `Valor aproximado: ${form.valor || "Por definir"}`,
      `Cuota inicial: ${form.cuotaInicial || "Por definir"}`,
      "",
      "Autorización de contacto: Aceptada",
      "Campaña: 2027 Sobre Ruedas",
      tracking
        ? `Origen de campaña:\n${tracking}`
        : "Origen: Landing 2027 Sobre Ruedas",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    window.location.href = whatsappUrl;
  }

  const whatsappLink =
    "https://wa.me/" +
    WHATSAPP +
    "?text=" +
    encodeURIComponent(
      "Hola, quiero información sobre financiación de vehículos de la campaña 2027 Sobre Ruedas."
    );

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a
          className={styles.brand}
          href="https://especialistasfinancieros.com"
          aria-label="Especialistas Financieros, inicio"
        >
          <span className={styles.brandMark}>EF</span>
          <span>
            Especialistas
            <br />
            Financieros
          </span>
        </a>

        <nav className={styles.nav}>
          <a href="#beneficios">Beneficios</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a
            className={styles.navCta}
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp 323 925 8782
          </a>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>
            FINANCIACIÓN DE VEHÍCULOS · BOGOTÁ Y COLOMBIA
          </span>

          <h1>
            Tú eliges el vehículo.{" "}
            <span>Nosotros te acompañamos</span> en la financiación.
          </h1>

          <p className={styles.lead}>
            Haz realidad tu próximo vehículo, nuevo o usado, con asesoría
            personalizada y acompañamiento durante el proceso.
          </p>

          <ul className={styles.checks}>
            <li>Asesoría según tu perfil y presupuesto</li>
            <li>Alternativas para vehículos nuevos y usados</li>
            <li>Acompañamiento en la gestión</li>
          </ul>

          <div className={styles.actions}>
            <a className={styles.primaryButton} href="#solicitud">
              Quiero recibir asesoría <span>→</span>
            </a>
            <a className={styles.secondaryButton} href="#como-funciona">
              Cómo funciona
            </a>
          </div>

          <p className={styles.micro}>
            Sin compromiso de solicitud. La aprobación depende del estudio y
            las políticas de cada entidad financiera.
          </p>
        </div>

        <div className={styles.heroVisual}>
          <img
            src="/campanas/2027-sobre-ruedas/hero-vehiculos.jpg"
            alt="Campaña de Especialistas Financieros para financiación de vehículos"
          />
          <div className={styles.visualTag}>
            <span>Tu próximo vehículo</span>
            <strong>Empieza con una asesoría</strong>
          </div>
        </div>
      </section>

      <section className={styles.promo}>
        <div className={styles.promoImage}>
          <img
            src="/campanas/2027-sobre-ruedas/promo-2027.jpg"
            alt="Promoción 2027 Sobre Ruedas de Especialistas Financieros"
          />
        </div>

        <div className={styles.promoCopy}>
          <span className={styles.eyebrowYellow}>
            PROMOCIÓN DE TEMPORADA
          </span>
          <h2>
            Inicia el <em>2027</em> sobre ruedas.
          </h2>
          <p>
            Con el acompañamiento de Especialistas Financieros, explora
            alternativas para hacer realidad la compra de tu vehículo y
            empezar el año con nuevas oportunidades.
          </p>
          <a className={styles.yellowButton} href="#solicitud">
            Quiero estrenar en 2027 <span>→</span>
          </a>
        </div>
      </section>

      <section className={styles.benefits} id="beneficios">
        <div className={styles.sectionHeading}>
          <span className={styles.kicker}>TU PROCESO, MÁS CLARO</span>
          <h2>¿Por qué elegirnos?</h2>
          <p>
            Hacemos que el camino hacia tu vehículo sea más simple, claro y
            acompañado.
          </p>
        </div>

        <div className={styles.benefitGrid}>
          <article className={styles.benefitCard}>
            <span className={styles.icon}>✦</span>
            <h3>Asesoría personalizada</h3>
            <p>
              Un especialista conoce tu necesidad y te orienta de acuerdo con
              tu perfil y presupuesto.
            </p>
          </article>

          <article className={styles.benefitCard}>
            <span className={styles.icon}>✓</span>
            <h3>Acompañamiento en el proceso</h3>
            <p>
              Te orientamos con los pasos y documentos necesarios durante la
              gestión.
            </p>
          </article>

          <article className={styles.benefitCard}>
            <span className={styles.icon}>↗</span>
            <h3>Vehículos nuevos y usados</h3>
            <p>
              Revisamos alternativas de financiación para el vehículo que
              estás buscando.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.steps} id="como-funciona">
        <div className={styles.sectionHeading}>
          <span className={styles.kicker}>ASÍ DE FÁCIL</span>
          <h2>Tu próximo vehículo empieza con tres pasos.</h2>
        </div>

        <div className={styles.stepGrid}>
          <article>
            <b>01</b>
            <h3>Cuéntanos qué buscas</h3>
            <p>
              Indícanos si buscas un vehículo nuevo o usado y cuál es tu
              presupuesto.
            </p>
          </article>

          <article>
            <b>02</b>
            <h3>Recibe orientación</h3>
            <p>
              Un especialista revisa la información inicial y te explica las
              alternativas disponibles.
            </p>
          </article>

          <article>
            <b>03</b>
            <h3>Avanza acompañado</h3>
            <p>
              Si decides continuar, te acompañamos durante la gestión ante la
              entidad financiera.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.storyImage}>
          <img
            src="/campanas/2027-sobre-ruedas/supermercado.jpg"
            alt="Que el carro del supermercado no sea el único carro que manejes"
          />
        </div>

        <div className={styles.storyCopy}>
          <span className={styles.kicker}>
            ES MOMENTO DE DAR EL SIGUIENTE PASO
          </span>
          <h2>
            Que el del supermercado no sea el <mark>único carro</mark> que
            manejes.
          </h2>
          <p>
            En Especialistas Financieros te orientamos para que explores
            opciones de financiación y te acerques a ese vehículo que tienes
            en mente.
          </p>
          <a className={styles.primaryButton} href="#solicitud">
            Cotiza tu financiación <span>→</span>
          </a>
        </div>
      </section>

      <section className={styles.formSection} id="solicitud">
        <div className={styles.formIntro}>
          <span className={styles.eyebrow}>2027 SOBRE RUEDAS</span>
          <h2>¿Listo para estrenar?</h2>
          <p>
            Déjanos tus datos básicos. Al enviar, se abrirá WhatsApp con tu
            solicitud lista para conversar con nuestro equipo de campañas.
          </p>
          <div className={styles.phonePill}>
            WhatsApp de campañas <strong>323 925 8782</strong>
          </div>
        </div>

        <form className={styles.form} onSubmit={submit}>
          <div className={styles.formGrid}>
            <label>
              Nombre completo
              <input
                required
                value={form.nombre}
                onChange={(e) => update("nombre", e.target.value)}
                placeholder="¿Cómo te llamas?"
                autoComplete="name"
              />
            </label>

            <label>
              Celular / WhatsApp
              <input
                required
                type="tel"
                inputMode="tel"
                pattern="[0-9+() -]{7,20}"
                value={form.celular}
                onChange={(e) => update("celular", e.target.value)}
                placeholder="Tu número de contacto"
                autoComplete="tel"
              />
            </label>

            <label>
              Ciudad
              <input
                required
                value={form.ciudad}
                onChange={(e) => update("ciudad", e.target.value)}
                placeholder="Ej. Bogotá, Medellín, Cali..."
                autoComplete="address-level2"
              />
            </label>

            <label>
              ¿Qué vehículo buscas?
              <select
                value={form.tipoVehiculo}
                onChange={(e) => update("tipoVehiculo", e.target.value)}
              >
                <option>Vehículo nuevo</option>
                <option>Vehículo usado</option>
                <option>Estoy evaluando opciones</option>
              </select>
            </label>

            <label>
              Valor aproximado del vehículo
              <select
                value={form.valor}
                onChange={(e) => update("valor", e.target.value)}
              >
                <option value="">Selecciona un rango (opcional)</option>
                <option>Menos de $40 millones</option>
                <option>$40 a $70 millones</option>
                <option>$70 a $100 millones</option>
                <option>$100 a $150 millones</option>
                <option>Más de $150 millones</option>
                <option>Aún no lo sé</option>
              </select>
            </label>

            <label>
              ¿Tienes cuota inicial?
              <select
                value={form.cuotaInicial}
                onChange={(e) => update("cuotaInicial", e.target.value)}
              >
                <option value="">Selecciona una opción (opcional)</option>
                <option>No tengo cuota inicial</option>
                <option>Menos de $10 millones</option>
                <option>$10 a $20 millones</option>
                <option>$20 a $40 millones</option>
                <option>Más de $40 millones</option>
                <option>Por definir</option>
              </select>
            </label>
          </div>

          <label className={styles.consent}>
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              required
            />
            <span>
              Autorizo a Advisor Financial JYG S.A.S. (NIT 901.570.824-5),
              titular de la marca comercial Especialistas Financieros, a
              contactarme para atender esta solicitud y tratar mis datos
              conforme a su Política de Tratamiento de Datos Personales.
            </span>
          </label>

          <button className={styles.submitButton} type="submit">
            Enviar solicitud por WhatsApp <span>→</span>
          </button>

          <p className={styles.formNote}>
            Tus datos se compartirán en el mensaje de WhatsApp que tú decides
            enviar. Este formulario no realiza una aprobación automática ni
            consulta centrales de riesgo.
          </p>
        </form>
      </section>

      <section className={styles.faq}>
        <div className={styles.sectionHeading}>
          <span className={styles.kicker}>PREGUNTAS FRECUENTES</span>
          <h2>Antes de iniciar</h2>
        </div>

        <details>
          <summary>
            ¿Puedo solicitar financiación para un vehículo usado?
          </summary>
          <p>
            Sí. Podemos orientarte sobre alternativas para vehículos nuevos y
            usados, según las condiciones de las entidades financieras.
          </p>
        </details>

        <details>
          <summary>¿La asesoría garantiza la aprobación?</summary>
          <p>
            No. La aprobación, el monto, la tasa y las condiciones dependen
            del estudio y las políticas de la entidad financiera
            correspondiente.
          </p>
        </details>

        <details>
          <summary>¿Atienden únicamente en Bogotá?</summary>
          <p>
            No. Atendemos clientes en Bogotá y otras ciudades de Colombia.
            Escríbenos y nuestro equipo te orientará sobre la cobertura y las
            alternativas disponibles según tu ciudad.
          </p>
        </details>
      </section>

      <footer className={styles.footer}>
        <a
          className={styles.brand}
          href="https://especialistasfinancieros.com"
        >
          <span className={styles.brandMark}>EF</span>
          <span>
            Especialistas
            <br />
            Financieros
          </span>
        </a>

        <p>
          Asesoría personalizada · Vehículos nuevos y usados ·
          Acompañamiento durante la gestión.
        </p>

        <small>
          Especialistas Financieros es una marca comercial de Advisor Financial JYG S.A.S. · NIT 901.570.824-5.
          WhatsApp de campañas: +57 323 925 8782.
        </small>
        <small>
          La aprobación del crédito está sujeta al estudio y a las políticas
          de cada entidad financiera. Especialistas Financieros brinda
          asesoría y acompañamiento; no garantiza la aprobación.
        </small>
      </footer>

      <a
        className={styles.floatingWhatsApp}
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        WhatsApp <span>↗</span>
      </a>
    </main>
  );
}
