import nextEnv from "@next/env";
nextEnv.loadEnvConfig(process.cwd());

if (
  process.env.NODE_ENV === "production" ||
  process.env.VERCEL ||
  process.env.CMS_ALLOW_DEMO_SEED !== "true" ||
  !["localhost", "127.0.0.1", "[::1]"].includes(
    new URL(process.env.DATABASE_URL ?? "http://invalid").hostname,
  )
) {
  throw new Error(
    "Demo seed requires CMS_ALLOW_DEMO_SEED=true and a local development database.",
  );
}
const { default: config } = await import("../src/payload.config");
const { getPayload } = await import("payload");
const payload = await getPayload({ config });

const samples = [
  {
    code: "DEMO-RP",
    title: "Rüttelplatte",
    category: "equipment" as const,
    description:
      "Beispiel für ein kompaktes Gerät zur Verdichtung von Pflasterflächen und Untergründen.",
    dayPrice: 45.0,
    weekPrice: 180.0,
    deposit: 150.0,
    totalQuantity: 3,
    availableQuantity: 1,
    specifications: [
      { label: "Gerätetyp", value: "Vorwärtslaufende Rüttelplatte" },
    ],
  },
  {
    code: "DEMO-BG",
    title: "Minibagger",
    category: "equipment" as const,
    description:
      "Beispiel für Erdarbeiten auf engem Raum. Die tatsächliche Ausstattung wird je Gerät hinterlegt.",
    dayPrice: 140.0,
    weekPrice: 560.0,
    deposit: 500.0,
    totalQuantity: 1,
    availableQuantity: 0,
    specifications: [
      { label: "Einsatzbereich", value: "Erdarbeiten und Außenanlagen" },
    ],
  },
  {
    code: "DEMO-BZ",
    title: "Bauzaunelement",
    category: "site" as const,
    description:
      "Beispiel für die temporäre Absicherung einer Baustelle. Der Bestand wird pro Element gepflegt.",
    dayPrice: 2.5,
    weekPrice: 10.0,
    deposit: 0.0,
    totalQuantity: 40,
    availableQuantity: 40,
    specifications: [{ label: "Abrechnung", value: "Je Element" }],
  },
];
try {
  for (const [index, sample] of samples.entries()) {
    const existing = await payload.count({
      collection: "rentals",
      where: { code: { equals: sample.code } },
    });
    if (existing.totalDocs) continue;
    await payload.create({
      collection: "rentals",
      data: {
        ...sample,
        priceMode: "fixed",
        availabilityMode: "stock",
        published: true,
        isDemo: true,
        sortOrder: index,
        rentalTerms:
          "Demonstrationsdaten. Preise und Bestände dienen nur der Vorschau. Hier werden später die tatsächliche Mietdauer, enthaltene Betriebsstunden sowie Liefer- und Reinigungskosten angegeben.",
      },
    });
  }
  console.info(
    "Three clearly labelled demo offers are available at /vermietung. Existing offers were not changed.",
  );
} finally {
  await payload.destroy();
}

process.exit(0);
