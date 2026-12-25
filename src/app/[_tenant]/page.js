import dynamic from "next/dynamic";
import { getBusinessDataForDomain } from "@/utils/getBusinessDataForDomain";

// 1. IMPORTACIONES DINÁMICAS (Carga perezosa real)
const ComponentHeroVideo01 = dynamic(
  () => import("@/components/main/ComponentHeroVideo01"),
);
const ComponentCompanyIdentity01 = dynamic(
  () => import("@/components/history/ComponentCompanyIdentity01"),
);
const Location = dynamic(() => import("@/components/location/Location"));
const ComponentHeroMain01 = dynamic(
  () => import("@/components/main/ComponentHeroMain01"),
);
const ComponentHeroMain02 = dynamic(
  () => import("@/components/main/ComponentHeroMain02"),
);
const ComponentFeatures01 = dynamic(
  () => import("@/components/features/ComponentFeatures01"),
);
const ComponentFeatures02 = dynamic(
  () => import("@/components/features/ComponentFeatures02"),
);
const Carousel01 = dynamic(() => import("@/components/carousel/Carousel01"));
const History = dynamic(() => import("@/components/history/History"));
const Team = dynamic(() => import("@/components/team/Team"));
const Contact = dynamic(() => import("@/components/contact/Contact"));
const Footer = dynamic(() => import("@/components/footer/Footer"));
const ComponentUsed01 = dynamic(
  () => import("@/components/used/ComponentUsed01"),
);
const ComponentOfficialBrands01Motos = dynamic(
  () => import("@/components/brands/OfficialBrands01"),
);
const ComponentOfficialBrands01Autos = dynamic(
  () => import("@/components/brands/OfficialBrands01"),
);
const ComponentFinanceFeatures01 = dynamic(
  () => import("@/components/features/ComponentFinanceFeatures01"),
);

// 2. DICCIONARIO COMPLETAMENTE PLANO (Sin categorías, sin variantes)
const COMPONENTES_DISPONIBLES = {
  componentHeroVideo01: ComponentHeroVideo01,
  componentHeroMain01: ComponentHeroMain01,
  componentHeroMain02: ComponentHeroMain02,
  componentFeatures01: ComponentFeatures01,
  componentFeatures02: ComponentFeatures02,
  carousel: Carousel01,
  history: History,
  team: Team,
  location: Location,
  contact: Contact,
  footer: Footer,
  componentUsed01: ComponentUsed01,
  componentOfficialBrands01Motos: ComponentOfficialBrands01Motos,
  componentOfficialBrands01Autos: ComponentOfficialBrands01Autos,
  componentFinanceFeatures01: ComponentFinanceFeatures01,
  componentCompanyIdentity01: ComponentCompanyIdentity01,
};

const mapOnlyValues = (data) => {
  // Si es un array, mapea cada elemento
  if (Array.isArray(data)) {
    return data.map((item) => {
      const mappedItem = {};
      for (const key in item) {
        if (
          item.hasOwnProperty(key) &&
          typeof item[key] === "object" &&
          item[key] !== null &&
          item[key].value !== undefined
        ) {
          mappedItem[key] = item[key].value;
        }
      }
      return mappedItem;
    });
  }

  // Si es un objeto, mapea sus propiedades
  const mappedData = {};
  for (const key in data) {
    if (
      data.hasOwnProperty(key) &&
      typeof data[key] === "object" &&
      data[key] !== null &&
      data[key].value !== undefined
    ) {
      mappedData[key] = data[key].value;
    }
  }
  return mappedData;
};

export default async function TenantHomePage({ params }) {
  const resolvedParams = await params;
  const dominioActual = resolvedParams._tenant; // ejemplo norte.localhost

  // Obtenemos el businessId y los datos públicos del negocio para renderizar la página.
  const tenantData = await getBusinessDataForDomain(dominioActual);
  if (!tenantData) {
    notFound();
  }

  const theme = tenantData.businessData.landingConfig.theme || {};
  // theme ya se pasa al componente como un objeto (ver detalles en SettingInitialData)
  // no hace falta importar CONFIG_TEMAS en los componentes
  // theme = {
  //   navbar: 'bg-slate-900 border-slate-800 text-slate-100',
  //   button: 'bg-cyan-500 hover:bg-cyan-600 text-slate-950',
  //   footer: 'bg-slate-950 text-slate-500'......
  // }

  const { businessData } = tenantData;
  const objectComponents = businessData?.landingConfig?.components || {};
  // Si no hay componentes lanzar null
  if (!objectComponents || Object.keys(objectComponents).length === 0) {
    return null;
  }

  // Transformamos el objeto en un array de componentes
  // !esto en vez de convertirse a array aquí, podría hacerse en el backend, o sea el endpoint de la api
  const components = Object.values(objectComponents) || [];

  const orderedComponents = [...components].sort((componentA, componentB) => {
    const orderA = Number.isFinite(componentA?.order)
      ? componentA.order
      : Number.POSITIVE_INFINITY;
    const orderB = Number.isFinite(componentB?.order)
      ? componentB.order
      : Number.POSITIVE_INFINITY;

    return orderA - orderB;
  });

  return (
    <div className={`w-full flex flex-col items-center min-h-screen}`}>
      {/* <ComponentHeroVideo01OLD theme={theme} /> */}
      {/* <ComponentCompanyIdentity01 theme={theme} /> */}

      <main className="w-full flex flex-col items-center">
        {orderedComponents.map((component, index) => {
          // Buscamos directamente en nuestra lista plana
          const ComponenteFinal = COMPONENTES_DISPONIBLES[component.id];

          // Si la BDD pide un componente que no existe o lo escribiste mal, lo ignora y no rompe la página
          if (!ComponenteFinal) return null;

          const onlyValuesData = mapOnlyValues(component.data || []);

          return (
            <section
              key={`${component.id}-${index}`}
              id={component.id}
              className="w-full"
            >
              <ComponenteFinal data={onlyValuesData} theme={theme} />
            </section>
          );
        })}
      </main>
    </div>
  );
}
