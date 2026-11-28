import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidad — Argo-tex",
  description:
    "Política de Privacidad y Tratamiento de Datos Personales de Argo-tex, conforme a la Ley 1581 de 2012 de Colombia.",
};

export default function PrivacidadPage() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-[#0E0E0E]/10 px-6 py-5 sm:px-12">
        <div className="mx-auto flex max-w-[900px] items-center justify-between">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-xl font-semibold uppercase tracking-tight text-[#0E0E0E]"
          >
            Argo-tex
          </Link>
          <Link href="/" className="text-sm font-medium text-[#53524C] hover:text-[#0E0E0E]">
            &larr; Volver al inicio
          </Link>
        </div>
      </header>

      <main className="px-6 py-16 sm:px-12 sm:py-20">
        <div className="mx-auto max-w-[900px]">
          <p className="mb-4 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.3em] text-[#8A897F]">
            Legal
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-4xl uppercase leading-[0.95] tracking-tight text-[#0E0E0E] sm:text-5xl">
            Política de privacidad y tratamiento
            <br />
            de datos personales
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#4A4A47]">
            Esta política describe cómo Argo-tex recolecta, usa y protege los datos
            personales de quienes nos contactan a través de este sitio web, en
            cumplimiento de la Ley 1581 de 2012, su Decreto reglamentario 1377 de
            2013 y demás normas colombianas que regulan la protección de datos
            personales.
          </p>

          <div className="mt-14 flex flex-col gap-12 border-t border-[#0E0E0E]/10 pt-12">
            <Section n="01" title="Responsable del tratamiento">
              <p>
                Argo-tex es el responsable del tratamiento de los datos personales
                recolectados a través de este sitio web. Para cualquier consulta,
                solicitud o ejercicio de derechos relacionados con tus datos, puedes
                escribirnos por WhatsApp desde el botón de contacto de esta página
                o al correo{" "}
                <span className="text-[#0E0E0E]">argotehar@gmail.com</span>.
              </p>
            </Section>

            <Section n="02" title="Datos que recolectamos">
              <p>
                A través del formulario de contacto de este sitio recolectamos
                únicamente los datos que nos entregas de forma voluntaria:
              </p>
              <ul className="mt-4 list-none space-y-2">
                {["Nombre", "Nombre del negocio", "Número de WhatsApp", "Objetivo o motivo de contacto"].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#0E0E0E]" />
                      <span>{item}</span>
                    </li>
                  ),
                )}
              </ul>
              <p className="mt-4">
                No recolectamos datos sensibles (salud, datos biométricos, origen
                étnico, opiniones políticas o religiosas, entre otros) ni los
                solicitamos a través de este formulario.
              </p>
            </Section>

            <Section n="03" title="Finalidad del tratamiento">
              <p>Los datos que nos compartes se usan exclusivamente para:</p>
              <ul className="mt-4 list-none space-y-2">
                {[
                  "Contactarte y responder tu solicitud de información o demo.",
                  "Agendar y confirmar citas o llamadas relacionadas con nuestros servicios.",
                  "Enviarte información comercial sobre nuestras soluciones, cuando lo autorices.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#0E0E0E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                No vendemos, alquilamos ni compartimos tus datos con terceros para
                fines distintos a los aquí descritos, salvo requerimiento de
                autoridad competente.
              </p>
            </Section>

            <Section n="04" title="Autorización">
              <p>
                Al diligenciar y enviar el formulario de contacto de este sitio,
                aceptas de forma libre, previa, expresa e informada que Argo-tex
                trate tus datos personales conforme a esta política y a la
                finalidad descrita en la sección anterior.
              </p>
            </Section>

            <Section n="05" title="Derechos del titular">
              <p>Como titular de tus datos personales, tienes derecho a:</p>
              <ul className="mt-4 list-none space-y-2">
                {[
                  "Conocer, actualizar y rectificar tus datos personales.",
                  "Solicitar prueba de la autorización otorgada para el tratamiento.",
                  "Ser informado sobre el uso dado a tus datos personales.",
                  "Revocar la autorización y/o solicitar la supresión de tus datos, cuando no exista un deber legal o contractual que impida su eliminación.",
                  "Acceder de forma gratuita a tus datos personales que hayan sido objeto de tratamiento.",
                  "Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la normativa de protección de datos.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#0E0E0E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section n="06" title="Cómo ejercer tus derechos">
              <p>
                Puedes ejercer cualquiera de los derechos anteriores enviando tu
                solicitud por WhatsApp o al correo de contacto indicado en la
                sección 1, describiendo tu solicitud y los datos que deseas
                conocer, actualizar, rectificar o suprimir. Atenderemos tu
                solicitud dentro de los términos establecidos por la ley.
              </p>
            </Section>

            <Section n="07" title="Seguridad de la información">
              <p>
                Argo-tex adopta medidas técnicas y organizativas razonables para
                proteger tus datos personales contra pérdida, uso indebido, acceso
                no autorizado o alteración.
              </p>
            </Section>

            <Section n="08" title="Vigencia">
              <p>
                Esta política rige a partir de su publicación y permanecerá
                vigente mientras Argo-tex trate datos personales conforme a las
                finalidades aquí descritas. Cualquier cambio sustancial será
                publicado en esta misma página.
              </p>
            </Section>
          </div>

          <div className="mt-16 border-t border-[#0E0E0E]/10 pt-8">
            <Link
              href="/"
              className="text-sm font-semibold uppercase tracking-wide text-[#0E0E0E] hover:opacity-70"
            >
              &larr; Volver al inicio
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function Section({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-4 flex items-baseline gap-4">
        <span className="font-[family-name:var(--font-display)] text-sm tabular-nums text-[#8A897F]">
          {n}
        </span>
        <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase tracking-tight text-[#0E0E0E]">
          {title}
        </h2>
      </div>
      <div className="max-w-2xl text-[0.95rem] leading-relaxed text-[#4A4A47]">{children}</div>
    </section>
  );
}
