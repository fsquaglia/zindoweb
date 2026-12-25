import {
  dataOfficialBrands01Autos,
  dataOfficialBrands01Motos,
} from "./dataChild/dataOfficialBrands01.mjs";
import { dataFeatures01 } from "./dataChild/dataFeatures01.mjs";
import { dataFeatures02 } from "./dataChild/dataFeatures02.mjs";
import { dataHeroMain01 } from "./dataChild/dataHeroMain01.mjs";
import { dataHeroMain02 } from "./dataChild/dataHeroMain02.mjs";
import { dataComponentUsed01 } from "./dataChild/dataComponentUsed01.mjs";
import { dataFinanceFeatures01 } from "./dataChild/dataFinanceFeatures.mjs";
import { dataHeroMainVideo01 } from "./dataChild/dataHeroMainVideo01.mjs";
import { dataComponentCompanyIdentity01 } from "./dataChild/dataComponentCompanyIdentity01.mjs";

const componentHeroMain01 = {
  id: "componentHeroMain01",
  type: "mainHeroPrimary",
  name: "Hero Modelo 01",
  isActive: true,
  order: 100,
  data: dataHeroMain01,
};

const componentHeroVideo01 = {
  id: "componentHeroVideo01",
  type: "mainHeroVideo",
  name: "Hero con Video Modelo 01",
  isActive: true,
  order: 100,
  data: dataHeroMainVideo01,
};

const componentHeroMain02 = {
  id: "componentHeroMain02",
  type: "mainHeroSecundary",
  name: "Hero Modelo 02",
  isActive: true,
  order: 100,
  data: dataHeroMain02,
};

const componentFeatures01 = {
  id: "componentFeatures01",
  type: "featuresGrid",
  name: "Características M.01",
  isActive: true,
  order: 200,
  data: dataFeatures01,
};

const componentFeatures02 = {
  id: "componentFeatures02",
  type: "featuresHorizontal",
  name: "Características M.02",
  isActive: true,
  order: 300,
  data: dataFeatures02,
};

const componentUsed01 = {
  id: "componentUsed01",
  type: "vendeTuUsado",
  name: "Vente tu Usado M.01",
  isActive: true,
  order: 300,
  data: dataComponentUsed01,
};

const componentOfficialBrands01Autos = {
  id: "componentOfficialBrands01Autos",
  type: "officialBrands01Autos",
  name: "Marcas Oficiales M.01",
  isActive: true,
  order: 400,
  data: dataOfficialBrands01Autos,
};

const componentOfficialBrands01Motos = {
  id: "componentOfficialBrands01Motos",
  type: "officialBrands01Motos",
  name: "Marcas Oficiales Motos",
  isActive: true,
  order: 500,
  data: dataOfficialBrands01Motos,
};

const componentFinanceFeatures01 = {
  id: "componentFinanceFeatures01",
  type: "componentFinanceFeatures01",
  name: "Financiación M.01",
  isActive: true,
  order: 500,
  data: dataFinanceFeatures01,
};

const componentCompanyIdentity01 = {
  id: "componentCompanyIdentity01",
  type: "componentCompanyIdentity01",
  name: "Misión, Visión y Valores Modelo 01",
  isActive: true,
  order: 200,
  data: dataComponentCompanyIdentity01,
};

export const allowedComponents = {
  componentHeroMain01,
  componentHeroMain02,
  componentFeatures01,
  componentFeatures02,
  componentUsed01,
  componentOfficialBrands01Autos,
  componentOfficialBrands01Motos,
  componentFinanceFeatures01,
  componentHeroVideo01,
  componentCompanyIdentity01,
};
