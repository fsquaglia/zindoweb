import RevealOnView from "./RevealOnView";
import iconGroups from "./icons/CompanyIdentityIcons";

const container = ({ id, title, text }, index, iconGroup) => {
  return (
    <div
      key={id}
      className="
        /* 1. ESTRUCTURA Y FONDO CON DEGRADÉ COMBINADO (Negro a Azulado) */
        flex flex-col items-center px-6 py-8 rounded-2xl min-h-[340px]
        bg-gradient-to-tr from-neutral-950 via-neutral-950 to-sky-900/40 
        border border-neutral-800/60
        
        /* 2. EFECTO DE RESPLANDOR PERIMETRAL */
        shadow-[0_0_20px_-5px_rgba(14,165,233,0.15)]
        
        /* 3. TRANSICIÓN E INTERACTIVIDAD AL HACER HOVER */
        transition-all duration-500 ease-in-out
        hover:border-sky-500/40 
        hover:from-neutral-950 hover:via-neutral-950 hover:to-sky-900/50
        hover:shadow-[0_0_35px_-2px_rgba(14,165,233,0.3)] hover:-translate-y-1
      "
    >
      {/* Contenedor del Icono SVG */}
      <div className="w-28 h-28 flex items-center justify-center mb-6 text-sky-400 drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]">
        {/* renderizar el SVG correspondiente al índice */}
        {iconGroup[index]()}
      </div>

      {/* Título */}
      <h3 className="text-2xl font-black text-white tracking-wider uppercase mb-3">
        {title}
      </h3>

      {/* Texto descriptivo */}
      <p className="text-neutral-400 text-sm leading-relaxed max-w-sm text-center">
        {text}
      </p>
    </div>
  );
};

export default async function ComponentCompanyIdentity01({ data = [] }) {
  if (data === null || data.length === 0) {
    return null;
  }
  const dataOptionsGraphIcons = data[0];
  const dataCards = data.slice(1);
  const iconGroup =
    iconGroups[dataOptionsGraphIcons?.optionGraph] ?? iconGroups[0];

  // Fallbacks de texto por si la base de datos Firestore viene vacía
  const misionTitle = dataCards[0]?.titulo || "Misión";
  const visionTitle = dataCards[1]?.titulo || "Visión";
  const valoresTitle = dataCards[2]?.titulo || "Valores";

  const misionText =
    dataCards[0]?.descripcion ||
    "Impulsar tu libertad sobre dos ruedas, conectándote con la moto perfecta a través de una experiencia transparente, rápida y segura.";
  const visionText =
    dataCards[1]?.descripcion ||
    "Ser la plataforma líder y más confiable de Argentina para la compra y venta de motocicletas, innovando el mercado digital de las agencias.";
  const valoresText =
    dataCards[2]?.descripcion ||
    "Pasión por los motores, transparencia absoluta en cada transacción, seguridad garantizada y un compromiso total con nuestra comunidad motoquera.";

  const valores = [
    { id: 1, title: misionTitle, text: misionText },
    { id: 2, title: visionTitle, text: visionText },
    { id: 3, title: valoresTitle, text: valoresText },
  ];
  return (
    <section className="w-full py-16 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* CONTENEDOR PRINCIPAL CON DIVISIONES IGUAL A TU IMAGEN */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-4 items-start text-center">
          {valores.map((item, index) => (
            <RevealOnView key={item.id} delay={index * 120}>
              {container(item, index, iconGroup)}
            </RevealOnView>
          ))}
        </div>
      </div>
    </section>
  );
}
