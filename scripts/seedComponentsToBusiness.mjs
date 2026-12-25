import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import dotenv from "dotenv";
import { allowedComponents } from "./data/dataSeedComponent.mjs";

dotenv.config({ path: ".env.local" });

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "zindo-2027";

if (process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === "emulators") {
  process.env.FIRESTORE_EMULATOR_HOST = "127.0.0.1:8080";
  console.log(
    "🔌 Script enrutado al Emulador Local de Firestore (127.0.0.1:8080)",
  );
  initializeApp({ projectId });
} else {
  initializeApp({
    credential: cert(process.env.GOOGLE_APPLICATION_CREDENTIALS),
    projectId,
  });
}

const db = getFirestore();

const componentsAdd = {
  componentCompanyIdentity01: allowedComponents.componentCompanyIdentity01,
  // componentFeatures01: allowedComponents.componentFeatures01,
  // agregás los que quieras
};

async function addComponentsToBusiness(collectionName, docId, components) {
  // informar el tipo de elemento que es components
  console.log("Tipo de dato de components:", typeof components);
  if (
    !collectionName ||
    !docId ||
    !components ||
    typeof components !== "object" ||
    Array.isArray(components) ||
    Object.keys(components).length === 0
  ) {
    throw new Error(
      "collectionName, docId y components (objeto) son obligatorios.",
    );
  }

  console.log(
    `🌱 Agregando ${Object.keys(components).length} componente(s) a ${docId}...`,
  );
  try {
    const updateData = {};
    for (const [key, value] of Object.entries(components)) {
      updateData[`landingConfig.components.${key}`] = value;
    }

    await db.collection(collectionName).doc(docId).update(updateData);

    // await db.collection(collectionName).doc(docId).update({
    //   "landingConfig.components": components,
    // });
    console.log(`✅ Componentes agregados correctamente a: ${docId}`);
  } catch (error) {
    console.error("❌ Error al agregar los componentes:", error);
    process.exit(1);
  }
}

addComponentsToBusiness("businesses", "biz_centroMotos_004", componentsAdd);
