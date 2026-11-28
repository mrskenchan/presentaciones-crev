// Datos comerciales centralizados y verificables de TuAlmacen.cl
// Concepto: "Tu Caja Protegida" — Enfoque 100% venta, riesgo comercial y retorno en CLP.

export interface SloganProofItem {
  id: string;
  headline: string;
  figure: string;
  detail: string;
  source: string;
  tone: "loss" | "brand" | "bronze";
}

export interface BrandIdentity {
  name: string;
  concept: string;
  slogan: string;
  launchTerritory: string;
  team: readonly string[];
  sloganProofs: readonly SloganProofItem[];
}

export interface ProblemStat {
  id: string;
  label: string;
  value: string;
  numericValue?: number;
  sublabel: string;
  tooltipTitle: string;
  tooltipDescription: string;
  source: string;
  tone: "loss" | "brand" | "neutral" | "bronze";
}

export interface ProblemData {
  totalStoresChile: number;
  homeBasedSharePct: number;
  manualOperationPct: number;
  retailShrinkageBenchmark: {
    pctOfSales: number;
    pctLabel: string;
    annualLossUsd: string;
    salesFloorSharePct: number;
    adminErrorSharePct: number;
    source: string;
    context: string;
  };
  uncontrolledStoreLeakage: {
    minPct: number;
    maxPct: number;
    pctRangeLabel: string;
    referenceMonthlySalesClp: number;
    minMonthlyLossClp: number;
    maxMonthlyLossClp: number;
    monthlyLossRangeLabel: string;
    causes: readonly string[];
  };
  dramaticProfitImpact: {
    netMarginMinPct: number;
    netMarginMaxPct: number;
    netMarginRangeLabel: string;
    monthlyNetProfitMinClp: number;
    monthlyNetProfitMaxClp: number;
    monthlyNetProfitRangeLabel: string;
    profitLostShareRangeLabel: string;
    consequenceSummary: string;
    consequences: readonly string[];
  };
  digitalizationUpside: {
    salesIncreaseSharePct: number;
    headline: string;
    programName: string;
    source: string;
  };
  headlineStats: readonly ProblemStat[];
}

export interface ArchetypeData {
  name: string;
  role: string;
  location: string;
  storySummary: string;
  painPoints: readonly {
    id: string;
    label: string;
    detail: string;
    metric?: string;
  }[];
  buyingBehavior: {
    searchesSoftwareOnGoogle: boolean;
    trustsColdSellers: boolean;
    hardwareBudgetClp: number;
    rejectedHardwareCostClp: number;
    summary: string;
  };
  scale: {
    totalStoresChile: number;
    segments: readonly string[];
    headline: string;
  };
}

export type BenchmarkSupportLevel = "positive" | "warning" | "negative";

export interface BenchmarkCompetitor {
  id: string;
  name: string;
  isOurBrand: boolean;
  initialInvestment: string;
  monthlyFee: string;
  catalogLoad: string;
  offlineCapability: string;
  localSupport: string;
  estimatedLeakageOrVerdict: string;
  verdictTone: BenchmarkSupportLevel;
  hoverDetail: {
    title: string;
    description: string;
    source: string;
  };
}

export interface GatekeeperChannel {
  id: string;
  name: string;
  roleInTrust: string;
  territoryNote: string;
  commercialAdvantage: string;
}

export interface B2BFunnelStep {
  step: number;
  code: string;
  title: string;
  summary: string;
  keyDetail: string;
  commercialGoal: string;
}

export interface GoToMarketData {
  discardedChannel: {
    channel: string;
    reason: string;
  };
  gatekeepers: readonly GatekeeperChannel[];
  funnelSteps: readonly B2BFunnelStep[];
}

export interface UnitEconomicsData {
  standardPlan: {
    monthlyClp: number;
    monthlyLabel: string;
    dailyLabel: string;
    description: string;
  };
  pioneersPlan: {
    monthlyClp: number;
    monthlyLabel: string;
    cohortRange: string;
    description: string;
  };
  cac: {
    rule: string;
    paybackMonths: number;
    paybackLabel: string;
    detail: string;
  };
  ltv: {
    amountClp: number;
    amountLabel: string;
    retentionMonths: number;
    detail: string;
  };
  opexBase: {
    monthlyClp: number;
    monthlyLabel: string;
    detail: string;
  };
  breakEven: {
    minStores: number;
    maxStores: number;
    label: string;
    detail: string;
  };
  tarapacaGoal100: {
    targetStores: number;
    monthlyNetProfitMinClp: number;
    monthlyNetProfitLabel: string;
    territory: string;
    detail: string;
  };
}

export interface TripleImpactData {
  social: {
    title: string;
    summary: string;
    bullets: readonly string[];
  };
  environmental: {
    title: string;
    summary: string;
    bullets: readonly string[];
  };
}

export interface SlideSpeakerGuide {
  slideNumber: string;
  slideId: string;
  title: string;
  shortTitle: string;
  timeRange: string;
  suggestedSeconds: number;
  bullets: readonly [string, string, string];
}

// ============================================================================
// 1. MARCA Y CONCEPTO COMERCIAL
// ============================================================================

export const BRAND_DATA: BrandIdentity = {
  name: "TuAlmacen.cl",
  concept: "Tu Caja Protegida",
  slogan: "Protege lo que vendes, recupera lo que hoy pierdes.",
  launchTerritory: "Región de Tarapacá, Chile",
  team: ["Kenjiro A.", "Jade C.", "Martín A.", "Matías A.", "Felipe R."],
  sloganProofs: [
    {
      id: "manual-notebook",
      headline: "81% de los almacenes aún opera en cuaderno",
      figure: "81%",
      detail: "Operación con lápiz y papel sin respaldo real de caja ni inventario.",
      source: "Catastro comercio de barrio Chile / El Diario Inmobiliario 2026",
      tone: "loss",
    },
    {
      id: "invisible-leakage",
      headline: "3% a 5% de la venta mensual se fuga en pérdidas invisibles",
      figure: "$150.000 – $250.000/mes",
      detail: "Pérdida mensual estimada en un local promedio que vende $5.000.000/mes.",
      source: "Estimación comercial sobre referencia V Estudio de Mermas CCS, ALTO y UAI",
      tone: "loss",
    },
    {
      id: "daily-shield-price",
      headline: "$29.900/mes (<$1.000/día) para frenar esa fuga desde el día 1",
      figure: "<$1.000/día",
      detail: "Tarifa fija accesible que se paga sola recuperando una fracción mínima de la merma actual.",
      source: "Estructura comercial TuAlmacen.cl (Plan Estándar)",
      tone: "brand",
    },
  ],
};

// ============================================================================
// 2. DATOS CRUDOS DEL PROBLEMA (SLIDE 2)
// ============================================================================

export const PROBLEM_DATA: ProblemData = {
  totalStoresChile: 146_000,
  homeBasedSharePct: 53,
  manualOperationPct: 81,
  retailShrinkageBenchmark: {
    pctOfSales: 1.14,
    pctLabel: "1,14%",
    annualLossUsd: "US$ 177 millones/año",
    salesFloorSharePct: 52,
    adminErrorSharePct: 16.8,
    source: "V Estudio de Mermas CCS, ALTO y UAI",
    context:
      "Incluso en grandes cadenas con cámaras, guardias y auditoría permanente se pierde 1,14% de las ventas.",
  },
  uncontrolledStoreLeakage: {
    minPct: 3,
    maxPct: 5,
    pctRangeLabel: "3% a 5%",
    referenceMonthlySalesClp: 5_000_000,
    minMonthlyLossClp: 150_000,
    maxMonthlyLossClp: 250_000,
    monthlyLossRangeLabel: "$150.000 a $250.000/mes",
    causes: [
      "Mermas no registradas",
      "Productos vencidos en estantería",
      "Robo hormiga en sala de ventas",
      "Fiados anotados a medias o sin cobrar",
    ],
  },
  dramaticProfitImpact: {
    netMarginMinPct: 3,
    netMarginMaxPct: 7,
    netMarginRangeLabel: "3% a 7%",
    monthlyNetProfitMinClp: 150_000,
    monthlyNetProfitMaxClp: 350_000,
    monthlyNetProfitRangeLabel: "$150.000 a $350.000 libres/mes",
    profitLostShareRangeLabel: "50% a 100% de su ganancia mensual",
    consequenceSummary:
      "Perder $150.000 a $250.000 al mes en un almacén con 3% a 7% de utilidad neta equivale a regalar entre la mitad y la totalidad de su ganancia libre.",
    consequences: [
      "Trabajar todo el mes prácticamente gratis",
      "Quedarse sin caja líquida para reponer mercadería clave",
      "Poner en riesgo directo el sustento familiar del propietario",
    ],
  },
  digitalizationUpside: {
    salesIncreaseSharePct: 55,
    headline:
      "El 55% de los almacenes digitalizados vía Sercotec logró aumentar sus ventas",
    programName: "Digitaliza tu Almacén (Sercotec)",
    source: "Diario Financiero / Sercotec",
  },
  headlineStats: [
    {
      id: "stores-chile",
      label: "Almacenes en Chile",
      value: "146.000",
      numericValue: 146_000,
      sublabel: "53% opera en el hogar del propietario",
      tooltipTitle: "Comercio de barrio a escala nacional",
      tooltipDescription:
        "Más de la mitad de los almacenes funciona directamente en la casa del dueño, mezclando la caja del negocio con el presupuesto familiar.",
      source: "Catastro comercio de barrio Chile / El Diario Inmobiliario 2026",
      tone: "neutral",
    },
    {
      id: "manual-ops",
      label: "Opera con lápiz y papel",
      value: "81%",
      numericValue: 81,
      sublabel: "Ventas, fiados e inventario en cuaderno",
      tooltipTitle: "Ceguera operativa cotidiana",
      tooltipDescription:
        "Ocho de cada diez almacenes no tienen forma rápida de saber cuánto ganaron realmente hoy ni qué productos se están fugando.",
      source: "Catastro comercio de barrio Chile / El Diario Inmobiliario 2026",
      tone: "loss",
    },
    {
      id: "retail-shrinkage",
      label: "Merma en grandes cadenas",
      value: "1,14%",
      numericValue: 1.14,
      sublabel: "US$ 177M/año (52% sala · 16,8% errores admin.)",
      tooltipTitle: "Piso mínimo de pérdida incluso con control profesional",
      tooltipDescription:
        "Si cadenas con cámaras y control estricto pierden 1,14% de sus ventas, un almacén en cuaderno sufre una fuga entre 3 y 4 veces mayor.",
      source: "V Estudio de Mermas CCS, ALTO y UAI",
      tone: "loss",
    },
    {
      id: "store-leakage",
      label: "Fuga real en almacén sin control",
      value: "$150k – $250k/mes",
      sublabel: "3% a 5% de un local que vende $5.000.000/mes",
      tooltipTitle: "Entre el 50% y el 100% de la ganancia mensual",
      tooltipDescription:
        "Con una utilidad neta de 3% a 7% ($150.000 a $350.000 libres/mes), esta fuga amenaza la reposición de mercadería y el ingreso familiar.",
      source: "Cálculo financiero TuAlmacen.cl sobre estructura de almacén promedio",
      tone: "loss",
    },
    {
      id: "sercotec-upside",
      label: "Aumentó ventas al digitalizarse",
      value: "55%",
      numericValue: 55,
      sublabel: "Almacenes del programa Digitaliza tu Almacén",
      tooltipTitle: "Digitalizar protege caja y además vende más",
      tooltipDescription:
        "Cuando el almacén ordena su stock y precios, evita quiebres en productos gancho y mejora la rotación diaria.",
      source: "Diario Financiero / Sercotec",
      tone: "brand",
    },
  ],
};

// ============================================================================
// 3. ARQUETIPO MARÍA ELENA Y ESCALA (SLIDE 3)
// ============================================================================

export const ARCHETYPE_DATA: ArchetypeData = {
  name: "María Elena",
  role: "Dueña de almacén / minimarket de barrio",
  location: "Región de Tarapacá, Chile",
  storySummary:
    "Administra cientos de productos con caja ajustada al peso diario. Sabe atender a sus vecinos mejor que nadie, pero tiene pánico a equivocarse con sistemas complejos, $0 capital para máquinas de $2.000.000 y no busca software en Google ni confía en vendedores desconocidos.",
  painPoints: [
    {
      id: "hundreds-skus",
      label: "Cientos de productos y caja ajustada",
      detail:
        "Cambia precios con cada factura del proveedor mientras atiende filas en hora punta.",
    },
    {
      id: "tech-fear",
      label: "Pánico a equivocarse en el mostrador",
      detail:
        "Teme apretar un botón equivocado, trabar la fila frente al cliente o perder sus cuentas.",
    },
    {
      id: "zero-capex",
      label: "$0 capital para máquinas caras",
      detail:
        "No puede inmovilizar $2.000.000 en equipos de caja cuando esa plata es su mercadería.",
      metric: "$0 capital para POS de $2.000.000",
    },
    {
      id: "trust-barrier",
      label: "No busca en Google ni compra en frío",
      detail:
        "Desconfía de desconocidos en la puerta; solo escucha a su contador, proveedor o vecino.",
    },
  ],
  buyingBehavior: {
    searchesSoftwareOnGoogle: false,
    trustsColdSellers: false,
    hardwareBudgetClp: 0,
    rejectedHardwareCostClp: 2_000_000,
    summary:
      "María Elena no necesita más funciones: necesita a alguien de confianza que le deje la caja lista el Día 1 usando el celular o computador que ya tiene.",
  },
  scale: {
    totalStoresChile: 146_000,
    segments: [
      "Almacenes de barrio",
      "Minimarkets",
      "Provisiones",
      "Panaderías",
    ],
    headline:
      "El mismo patrón de María Elena se repite en 146.000 locales a lo largo de Chile.",
  },
};

// ============================================================================
// 4. BENCHMARK COMPETITIVO CHILE (SLIDE 7)
// ============================================================================

export const BENCHMARK_DATA: readonly BenchmarkCompetitor[] = [
  {
    id: "cuaderno",
    name: "Cuaderno de papel",
    isOurBrand: false,
    initialInvestment: "$0",
    monthlyFee: "$0",
    catalogLoad: "100% manual",
    offlineCapability: "Sí",
    localSupport: "No",
    estimatedLeakageOrVerdict: "Fuga estimada: -$150k a -$250k/mes",
    verdictTone: "negative",
    hoverDetail: {
      title: "Lo más barato en apariencia, lo más caro en caja",
      description:
        "No cobra mensualidad, pero deja pasar mermas, vencimientos, robo hormiga y fiados sin cobrar por $150.000 a $250.000 al mes.",
      source: "Diagnóstico comercial TuAlmacen.cl / Catastro comercio de barrio 2026",
    },
  },
  {
    id: "pos-tradicional",
    name: "POS Tradicional (Hardware)",
    isOurBrand: false,
    initialInvestment: "~$2.000.000 CLP",
    monthlyFee: "Variable",
    catalogLoad: "Manual o cobro extra",
    offlineCapability: "Depende del equipo",
    localSupport: "Limitado / caro",
    estimatedLeakageOrVerdict: "Barrera financiera imposible",
    verdictTone: "negative",
    hoverDetail: {
      title: "Descapitaliza al almacenero antes de empezar",
      description:
        "Exige inmovilizar cerca de $2.000.000 CLP en compra de equipos, suma cobros por puesta en marcha y mantención técnica costosa.",
      source: "Cotizaciones mercado POS tradicional Chile",
    },
  },
  {
    id: "bsale",
    name: "Bsale (Plan Estándar POS)",
    isOurBrand: false,
    initialInvestment: "$0 hardware (requiere equipo)",
    monthlyFee: "1,9 UF + IVA (~$93.493 CLP/mes)",
    catalogLoad: "Autoservicio (hasta 30 días de habilitación)",
    offlineCapability: "Limitado",
    localSupport: "Mesa de ayuda remota",
    estimatedLeakageOrVerdict:
      "3x más caro y diseñado para pymes con equipo administrativo",
    verdictTone: "warning",
    hoverDetail: {
      title: "Sobredimensionado para el almacén de barrio",
      description:
        "Cuesta más del triple que TuAlmacen.cl, exige autogestionar la habilitación hasta 30 días y asume personal administrativo dedicado.",
      source: "Tarifario público Bsale Plan Estándar POS (1,9 UF + IVA)",
    },
  },
  {
    id: "haulmer",
    name: "Haulmer (OpenRetail)",
    isOurBrand: false,
    initialInvestment: "~$410.290 + IVA (anualidad + equipamiento base)",
    monthlyFee: "Renovación anual + hardware adicional (impresora/pistola)",
    catalogLoad: "Autoservicio",
    offlineCapability: "Depende del equipo",
    localSupport: "Remoto",
    estimatedLeakageOrVerdict: "Fricción de pago inicial y equipos",
    verdictTone: "warning",
    hoverDetail: {
      title: "Pago anual adelantado más compra de periféricos",
      description:
        "Obliga a desembolsar ~$410.290 + IVA al inicio y sumar impresora o pistola lectora, además de carga de catálogo por cuenta del cliente.",
      source: "Oferta pública Haulmer OpenRetail Chile",
    },
  },
  {
    id: "loyverse",
    name: "Loyverse",
    isOurBrand: false,
    initialInvestment: "Requiere tablet / hardware",
    monthlyFee: "Base gratis · Inventario Avanzado $25 USD/mes (~$24.000 CLP)",
    catalogLoad: "100% autoservicio",
    offlineCapability: "Parcial",
    localSupport: "Sin presencia en terreno en Chile",
    estimatedLeakageOrVerdict: "Deja solo a quien teme a la tecnología",
    verdictTone: "warning",
    hoverDetail: {
      title: "Sin acompañamiento humano en el mostrador",
      description:
        "Para controlar inventario real cobra $25 USD/mes (~$24.000 CLP), exige comprar tablet y obliga a configurar todo solo sin soporte local en Chile.",
      source: "Tarifario público Loyverse POS + Inventario Avanzado",
    },
  },
  {
    id: "tualmacen",
    name: "TuAlmacen.cl (Tu Caja Protegida)",
    isOurBrand: true,
    initialInvestment: "$0 (usa su celular/PC actual)",
    monthlyFee: "$29.900 CLP ($14.990 Pioneros)",
    catalogLoad: "Onboarding Concierge (nosotros cargamos todo el Día 1)",
    offlineCapability: "100% operativo siempre",
    localSupport: "Equipo humano presencial en Tarapacá",
    estimatedLeakageOrVerdict:
      "Único servicio llave en mano diseñado para el almacén de barrio",
    verdictTone: "positive",
    hoverDetail: {
      title: "Cero fricción, cero hardware y acompañamiento real",
      description:
        "Elimina la inversión inicial, funciona incluso sin conexión a internet y deja el local listo el Día 1 con soporte presencial en Tarapacá.",
      source: "Propuesta comercial TuAlmacen.cl",
    },
  },
];

// ============================================================================
// 5. GO-TO-MARKET Y UNIT ECONOMICS (SLIDES 8, 9 Y 10)
// ============================================================================

export const GTM_DATA: GoToMarketData = {
  discardedChannel: {
    channel: "Venta puerta a puerta en frío",
    reason:
      "Fracasa por desconfianza inmediata: el dueño de almacén no entrega su caja ni su tiempo a vendedores desconocidos.",
  },
  gatekeepers: [
    {
      id: "contadores",
      name: "Contadores de barrio",
      roleInTrust: "Asesores de confianza directa en impuestos y números del local",
      territoryNote: "Relación mensual recurrente con decenas de almacenes",
      commercialAdvantage:
        "Reciben orden tributario y financiero; nos recomiendan con credibilidad inmediata.",
    },
    {
      id: "mayoristas",
      name: "Distribuidores Mayoristas (ZOFRI y locales)",
      roleInTrust: "Proveedores frecuentes donde el almacenero repone su mercadería",
      territoryNote: "Concentración comercial estratégica en ZOFRI y distribuidoras de Tarapacá",
      commercialAdvantage:
        "Un cliente con caja ordenada compra más seguido y paga a tiempo.",
    },
    {
      id: "sindicatos",
      name: "Sindicatos y Agrupaciones de Comerciantes",
      roleInTrust: "Redes gremiales de pares donde se valida qué funciona en el barrio",
      territoryNote: "Acceso grupal a dueños con la misma realidad local",
      commercialAdvantage:
        "Multiplica la adopción por boca a boca verificado entre vecinos comerciantes.",
    },
  ],
  funnelSteps: [
    {
      step: 1,
      code: "01",
      title: "Lead Cálido",
      summary: "Recomendado directamente por un Gatekeeper de confianza.",
      keyDetail: "Llega con validación previa de su contador, mayorista o agrupación.",
      commercialGoal: "Romper la barrera de desconfianza antes de pisar el local.",
    },
    {
      step: 2,
      code: "02",
      title: "Demo In-Situ (5 min)",
      summary: "Demostración en vivo en su mostrador con su propio pan y bebidas.",
      keyDetail: "Sin presentaciones largas: ve su venta real protegida en 5 minutos.",
      commercialGoal: "Eliminar el miedo y demostrar velocidad en hora punta.",
    },
    {
      step: 3,
      code: "03",
      title: "Onboarding Concierge + 14 días Free Trial",
      summary: "Nosotros cargamos todo el catálogo el Día 1 y prueba 14 días gratis.",
      keyDetail: "Cero trabajo administrativo previo para el dueño del almacén.",
      commercialGoal: "Que compruebe en su propia caja el dinero que deja de perder.",
    },
    {
      step: 4,
      code: "04",
      title: "Compra Automatizada",
      summary: "Suscripción simple vía Webpay/Flow tras comprobar el valor real.",
      keyDetail: "$0 envío de hardware: opera desde el celular o PC que ya tiene.",
      commercialGoal: "Conversión sin fricción y cobro recurrente predecible.",
    },
    {
      step: 5,
      code: "05",
      title: "Retención Posventa Local",
      summary: "Trato humano local (no call-center), cocreación y estabilidad continua.",
      keyDetail: "Presencia real en Tarapacá que convierte al cliente en promotor.",
      commercialGoal: "Sostener retención de 24 meses y activar nuevos referidos.",
    },
  ],
};

export const UNIT_ECONOMICS_DATA: UnitEconomicsData = {
  standardPlan: {
    monthlyClp: 29_900,
    monthlyLabel: "$29.900/mes",
    dailyLabel: "<$1.000/día",
    description:
      "Tarifa estándar mensual. Representa menos de un quinto de la fuga mensual que hoy sufre un almacén promedio.",
  },
  pioneersPlan: {
    monthlyClp: 14_990,
    monthlyLabel: "$14.990/mes",
    cohortRange: "Primeros 10–20 locales",
    description:
      "Tarifa preferencial de lanzamiento para los primeros 10 a 20 almacenes fundadores en Tarapacá.",
  },
  cac: {
    rule: "100% de la 1ra cuota al vendedor",
    paybackMonths: 1,
    paybackLabel: "Recuperado en Mes 1",
    detail:
      "Esquema variable alineado a cierre real: sin sueldos fijos comerciales ociosos y con recuperación inmediata en el primer mes.",
  },
  ltv: {
    amountClp: 717_000,
    amountLabel: "~$717.000 CLP",
    retentionMonths: 24,
    detail:
      "Valor de vida estimado por cliente con 24 meses de permanencia gracias a soporte humano local y hábito diario de caja.",
  },
  opexBase: {
    monthlyClp: 205_000,
    monthlyLabel: "~$205.000/mes",
    detail:
      "Estructura operativa liviana que permite escalar margen sin requerir oficinas costosas ni despacho de equipos.",
  },
  breakEven: {
    minStores: 7,
    maxStores: 8,
    label: "7 a 8 locales",
    detail:
      "Con apenas 7 a 8 almacenes activos en tarifa estándar se cubre completamente la operación mensual base.",
  },
  tarapacaGoal100: {
    targetStores: 100,
    monthlyNetProfitMinClp: 2_700_000,
    monthlyNetProfitLabel: ">$2.700.000 CLP/mes",
    territory: "Región de Tarapacá",
    detail:
      "Alcanzar 100 locales activos en Tarapacá genera más de $2.700.000 CLP de utilidad neta mensual antes de expandir a nuevas regiones.",
  },
};

export const TRIPLE_IMPACT_DATA: TripleImpactData = {
  social: {
    title: "Impacto Social",
    summary:
      "Elimina el miedo tecnológico y democratiza el control financiero para dueños de almacén y sus familias.",
    bullets: [
      "Protege el sustento familiar en locales donde el 53% opera en el propio hogar.",
      "Reemplaza la ansiedad del cierre nocturno por claridad peso a peso sin exigir conocimientos avanzados.",
    ],
  },
  environmental: {
    title: "Impacto Ambiental",
    summary:
      "Política cero papel: fin definitivo al cuaderno de fiado, hojas sueltas y registros descartables.",
    bullets: [
      "Elimina el consumo recurrente de cuadernos, talonarios informales y comprobantes innecesarios.",
      "Reduce desperdicio de alimentos y mermas por vencimiento al alertar stock a tiempo.",
    ],
  },
};

// ============================================================================
// 6. NOTAS DE EXPOSITOR Y TIEMPOS (TOTAL EXACTO: 13:00 MIN = 780 SEGUNDOS)
// ============================================================================

export const SPEAKER_GUIDES: readonly SlideSpeakerGuide[] = [
  {
    slideNumber: "01",
    slideId: "slide-01",
    title: "Tu Caja Protegida",
    shortTitle: "Portada",
    timeRange: "0:00–1:00",
    suggestedSeconds: 60,
    bullets: [
      "Abrir directo con el concepto 'Tu Caja Protegida' y el slogan: protege lo que vendes, recupera lo que hoy pierdes.",
      "Anclar de inmediato los 3 números clave: 81% en cuaderno, 3%–5% de fuga mensual y $29.900/mes (<$1.000/día) para frenarla.",
      "Presentar al equipo y señalar que lanzamos en terreno desde la Región de Tarapacá.",
    ],
  },
  {
    slideNumber: "02",
    slideId: "slide-02",
    title: "La Fuga Silenciosa en Chile",
    shortTitle: "El Problema",
    timeRange: "1:00–2:30",
    suggestedSeconds: 90,
    bullets: [
      "Dimensionar el mercado: 146.000 almacenes en Chile (53% en el hogar del dueño) y 81% aún en lápiz y papel.",
      "Contrastar la merma de grandes cadenas (1,14% / US$ 177M según CCS-ALTO-UAI) con el 3%–5% ($150k–$250k/mes) de un almacén sin control.",
      "Rematar el golpe emocional y financiero: eso equivale al 50%–100% de su utilidad mensual, mientras el 55% digitalizado con Sercotec subió ventas.",
    ],
  },
  {
    slideNumber: "03",
    slideId: "slide-03",
    title: "María Elena y la Escala del Barrio",
    shortTitle: "María Elena",
    timeRange: "2:30–3:45",
    suggestedSeconds: 75,
    bullets: [
      "Contar la historia real de María Elena en Tarapacá: cientos de productos, caja ajustada y pánico a equivocarse frente a la fila.",
      "Subrayar las dos barreras clave: $0 capital para máquinas de $2.000.000 y cero búsqueda en Google ni confianza en vendedores fríos.",
      "Cerrar mostrando que María Elena no es un caso aislado: se repite en 146.000 almacenes, minimarkets, provisiones y panaderías.",
    ],
  },
  {
    slideNumber: "04",
    slideId: "slide-04",
    title: "TuAlmacen.cl: Tu Caja Protegida",
    shortTitle: "La Solución",
    timeRange: "3:45–5:00",
    suggestedSeconds: 75,
    bullets: [
      "Presentar TuAlmacen.cl como un escudo comercial llave en mano, no como un programa difícil de aprender.",
      "Enfatizar que funciona con el celular o computador que ya tiene en el mostrador ($0 inversión en equipos) y sigue vendiendo incluso sin internet.",
      "Conectar cada beneficio con dinero real: ventas rápidas en hora punta y cierre de caja sin descuadres.",
    ],
  },
  {
    slideNumber: "05",
    slideId: "slide-05",
    title: "Cómo Recupera tu Dinero Día a Día",
    shortTitle: "Blindaje Diario",
    timeRange: "5:00–6:15",
    suggestedSeconds: 75,
    bullets: [
      "Mostrar los 4 puntos donde hoy se escapa la plata: vueltos y turnos, fiados ordenados, alertas de vencimiento y reposición sin quiebres.",
      "Traducir el beneficio al lenguaje del dueño: dejar de trabajar gratis y recuperar entre $150.000 y $250.000 al mes.",
      "Destacar que la tranquilidad nocturna y el control desde el teléfono son tan valiosos como el ahorro directo.",
    ],
  },
  {
    slideNumber: "06",
    slideId: "slide-06",
    title: "Onboarding Concierge: Listo el Día 1",
    shortTitle: "Concierge Día 1",
    timeRange: "6:15–7:30",
    suggestedSeconds: 75,
    bullets: [
      "Explicar por qué otros sistemas fracasan en la primera semana: obligan al almacenero a cargar cientos de productos solo.",
      "Destacar nuestro diferencial humano: nosotros cargamos su catálogo el Día 1 y acompañamos en terreno en Tarapacá.",
      "Reforzar la prueba sin riesgo: 14 días gratis operando su propio local antes de pagar el primer peso.",
    ],
  },
  {
    slideNumber: "07",
    slideId: "slide-07",
    title: "Benchmark Competitivo Chile",
    shortTitle: "Benchmark",
    timeRange: "7:30–9:00",
    suggestedSeconds: 90,
    bullets: [
      "Recorrer las 6 alternativas: el cuaderno pierde $150k–$250k/mes y el POS tradicional exige ~$2.000.000 imposibles.",
      "Comparar frente a Bsale (~$93.493/mes, 3x más caro), Haulmer (~$410.290 + IVA inicial) y Loyverse ($25 USD/mes sin soporte local).",
      "Cerrar posicionando a TuAlmacen.cl ($29.900 / $14.990 Pioneros) como el único servicio llave en mano hecho para el barrio.",
    ],
  },
  {
    slideNumber: "08",
    slideId: "slide-08",
    title: "Go-To-Market: Redes de Confianza",
    shortTitle: "Go-To-Market",
    timeRange: "9:00–10:30",
    suggestedSeconds: 90,
    bullets: [
      "Explicar por qué descartamos la venta puerta a puerta en frío y entramos vía 3 Gatekeepers: contadores, mayoristas (ZOFRI/locales) y sindicatos.",
      "Recorrer el embudo B2B de 5 pasos: Lead cálido -> Demo in-situ de 5 min con su pan y bebidas -> Concierge + 14 días gratis.",
      "Cerrar con la conversión limpia vía Webpay/Flow ($0 envío de hardware) y retención local humana sin call-center.",
    ],
  },
  {
    slideNumber: "09",
    slideId: "slide-09",
    title: "Unit Economics y Meta Tarapacá",
    shortTitle: "Unit Economics",
    timeRange: "10:30–11:50",
    suggestedSeconds: 80,
    bullets: [
      "Presentar el modelo de ingresos: $29.900/mes estándar (<$1.000/día) y $14.990/mes Pioneros (primeros 10–20 locales).",
      "Destacar la sanidad financiera: CAC = 1ra cuota (recuperado en Mes 1), LTV ~$717.000 (24 meses) y OPEX base de solo ~$205.000/mes.",
      "Rematar con el punto de equilibrio en 7 a 8 locales y la meta de 100 locales en Tarapacá: >$2.700.000 CLP de utilidad neta mensual.",
    ],
  },
  {
    slideNumber: "10",
    slideId: "slide-10",
    title: "Triple Impacto y Cierre Comercial",
    shortTitle: "Cierre",
    timeRange: "11:50–13:00",
    suggestedSeconds: 70,
    bullets: [
      "Conectar rentabilidad con propósito: impacto social (fin al miedo tecnológico) y ambiental (política cero papel, fin al cuaderno de fiado).",
      "Invitar a sumarse al lanzamiento en Tarapacá y activar la cohorte Pioneros (primeros 10–20 almacenes).",
      "Cerrar mirando a la audiencia con el slogan: TuAlmacen.cl — Protege lo que vendes, recupera lo que hoy pierdes.",
    ],
  },
] as const;

export const PITCH_DATA = {
  brand: BRAND_DATA,
  problem: PROBLEM_DATA,
  archetype: ARCHETYPE_DATA,
  benchmark: BENCHMARK_DATA,
  gtm: GTM_DATA,
  unitEconomics: UNIT_ECONOMICS_DATA,
  tripleImpact: TRIPLE_IMPACT_DATA,
  speakerGuides: SPEAKER_GUIDES,
  totalDurationSeconds: 13 * 60,
} as const;
