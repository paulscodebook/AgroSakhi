export interface CropGuide {
  name: string
  scientificName: string
  category: "cereal" | "pulse" | "oilseed" | "cash" | "vegetable" | "fruit"
  season: "kharif" | "rabi" | "zaid" | "perennial"
  climate: string[]
  soilRequirements: {
    type: string[]
    ph: string
    drainage: string
  }
  cultivation: {
    seedRate: string
    spacing: string
    depth: string
    sowingTime: string
    harvestTime: string
    duration: string
  }
  irrigation: {
    requirement: string
    criticalStages: string[]
    method: string[]
  }
  fertilizer: {
    organic: string
    nitrogen: string
    phosphorus: string
    potassium: string
    micronutrients: string[]
  }
  diseases: DiseaseInfo[]
  pests: PestInfo[]
  marketInfo: {
    averagePrice: number
    priceRange: string
    demandSeason: string[]
    storageLife: string
  }
  tips: string[]
}

export interface DiseaseInfo {
  name: string
  symptoms: string[]
  causes: string[]
  prevention: string[]
  treatment: string[]
  severity: "low" | "medium" | "high"
}

export interface PestInfo {
  name: string
  description: string
  damage: string[]
  identification: string[]
  prevention: string[]
  control: string[]
  naturalEnemies: string[]
}

export interface SoilManagement {
  soilType: string
  characteristics: string[]
  suitableCrops: string[]
  improvements: string[]
  fertilityManagement: string[]
  commonProblems: string[]
  solutions: string[]
}

export interface GovernmentScheme {
  name: string
  description: string
  eligibility: string[]
  benefits: string[]
  applicationProcess: string[]
  documents: string[]
  contactInfo: string
  states: string[]
}

export const cropDatabase: Record<string, CropGuide> = {
  rice: {
    name: "Rice",
    scientificName: "Oryza sativa",
    category: "cereal",
    season: "kharif",
    climate: ["Tropical", "Sub-tropical", "Humid"],
    soilRequirements: {
      type: ["Clay", "Clay loam", "Silty clay"],
      ph: "5.5 - 7.0",
      drainage: "Poor to moderate (waterlogged conditions preferred)",
    },
    cultivation: {
      seedRate: "20-25 kg/hectare (transplanting), 60-80 kg/hectare (direct seeding)",
      spacing: "20cm x 15cm (transplanting)",
      depth: "2-3 cm",
      sowingTime: "June - July (Kharif), November - December (Rabi in some regions)",
      harvestTime: "October - November (Kharif)",
      duration: "120-150 days",
    },
    irrigation: {
      requirement: "High (1500-2000mm annually)",
      criticalStages: ["Tillering", "Panicle initiation", "Flowering", "Grain filling"],
      method: ["Flood irrigation", "Alternate wetting and drying", "Drip irrigation (for upland rice)"],
    },
    fertilizer: {
      organic: "10-15 tonnes FYM/hectare",
      nitrogen: "120-150 kg/hectare (split application)",
      phosphorus: "60-80 kg P2O5/hectare",
      potassium: "40-60 kg K2O/hectare",
      micronutrients: ["Zinc", "Iron", "Manganese"],
    },
    diseases: [
      {
        name: "Blast",
        symptoms: ["Diamond-shaped lesions on leaves", "Neck rot", "Panicle blast"],
        causes: ["Fungal infection (Magnaporthe oryzae)", "High humidity", "Excessive nitrogen"],
        prevention: ["Resistant varieties", "Balanced fertilization", "Proper spacing"],
        treatment: ["Tricyclazole spray", "Propiconazole application", "Copper fungicides"],
        severity: "high",
      },
      {
        name: "Brown Spot",
        symptoms: ["Brown oval spots on leaves", "Seedling blight", "Grain discoloration"],
        causes: ["Fungal infection (Bipolaris oryzae)", "Nutrient deficiency", "Water stress"],
        prevention: ["Seed treatment", "Balanced nutrition", "Proper water management"],
        treatment: ["Mancozeb spray", "Propiconazole application"],
        severity: "medium",
      },
    ],
    pests: [
      {
        name: "Stem Borer",
        description: "Larvae bore into rice stems causing deadhearts and whiteheads",
        damage: ["Deadhearts in vegetative stage", "Whiteheads in reproductive stage", "Yield loss"],
        identification: ["Circular holes in stems", "Frass near entry points", "Wilted tillers"],
        prevention: ["Early planting", "Resistant varieties", "Proper field sanitation"],
        control: ["Cartap hydrochloride", "Chlorantraniliprole", "Fipronil"],
        naturalEnemies: ["Trichogramma wasps", "Braconid wasps", "Spiders"],
      },
    ],
    marketInfo: {
      averagePrice: 2100,
      priceRange: "₹1800-2400 per quintal",
      demandSeason: ["October", "November", "December"],
      storageLife: "12-18 months with proper storage",
    },
    tips: [
      "Maintain 2-5cm water level in field during growing season",
      "Apply nitrogen in 3 splits: basal, tillering, and panicle initiation",
      "Use certified seeds for better yield and disease resistance",
      "Practice crop rotation to break pest and disease cycles",
      "Harvest at 80-85% maturity for better grain quality",
    ],
  },
  wheat: {
    name: "Wheat",
    scientificName: "Triticum aestivum",
    category: "cereal",
    season: "rabi",
    climate: ["Temperate", "Semi-arid", "Cool and dry"],
    soilRequirements: {
      type: ["Loamy", "Clay loam", "Sandy loam"],
      ph: "6.0 - 7.5",
      drainage: "Well-drained",
    },
    cultivation: {
      seedRate: "100-125 kg/hectare",
      spacing: "20-23 cm between rows",
      depth: "3-5 cm",
      sowingTime: "November - December",
      harvestTime: "March - April",
      duration: "120-150 days",
    },
    irrigation: {
      requirement: "Medium (450-650mm)",
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
      method: ["Furrow irrigation", "Sprinkler irrigation", "Drip irrigation"],
    },
    fertilizer: {
      organic: "8-10 tonnes FYM/hectare",
      nitrogen: "120-150 kg/hectare",
      phosphorus: "60-80 kg P2O5/hectare",
      potassium: "40-60 kg K2O/hectare",
      micronutrients: ["Zinc", "Iron", "Sulfur"],
    },
    diseases: [
      {
        name: "Rust (Yellow, Brown, Black)",
        symptoms: ["Rust-colored pustules on leaves", "Premature leaf senescence", "Reduced grain filling"],
        causes: ["Fungal infection", "Favorable weather conditions", "Susceptible varieties"],
        prevention: ["Resistant varieties", "Crop rotation", "Timely sowing"],
        treatment: ["Propiconazole", "Tebuconazole", "Mancozeb"],
        severity: "high",
      },
    ],
    pests: [
      {
        name: "Aphids",
        description: "Small sucking insects that feed on plant sap",
        damage: ["Yellowing of leaves", "Stunted growth", "Honeydew secretion"],
        identification: ["Small green/black insects", "Sticky honeydew", "Curled leaves"],
        prevention: ["Early sowing", "Balanced fertilization", "Natural predators"],
        control: ["Imidacloprid", "Thiamethoxam", "Dimethoate"],
        naturalEnemies: ["Ladybird beetles", "Lacewings", "Parasitic wasps"],
      },
    ],
    marketInfo: {
      averagePrice: 2015,
      priceRange: "₹1900-2200 per quintal",
      demandSeason: ["April", "May", "June"],
      storageLife: "8-12 months with proper storage",
    },
    tips: [
      "Sow when soil temperature is 18-22°C",
      "Apply first irrigation 20-25 days after sowing (CRI stage)",
      "Use certified seeds treated with fungicides",
      "Harvest when moisture content is 20-25%",
      "Store in moisture-proof containers to prevent pest infestation",
    ],
  },
}

export const soilManagementGuide: Record<string, SoilManagement> = {
  "black-cotton": {
    soilType: "Black Cotton Soil (Vertisols)",
    characteristics: [
      "High clay content (>30%)",
      "High water holding capacity",
      "Swells when wet, cracks when dry",
      "Rich in calcium and magnesium",
      "pH ranges from 7.5-8.5",
    ],
    suitableCrops: ["Cotton", "Sugarcane", "Wheat", "Jowar", "Tur", "Gram"],
    improvements: [
      "Add organic matter to improve structure",
      "Create drainage channels to prevent waterlogging",
      "Use gypsum to improve soil structure",
      "Practice deep plowing during dry season",
    ],
    fertilityManagement: [
      "Regular addition of farmyard manure",
      "Green manuring with leguminous crops",
      "Balanced NPK fertilization",
      "Micronutrient supplementation (especially zinc and iron)",
    ],
    commonProblems: [
      "Waterlogging during monsoon",
      "Hard pan formation",
      "Micronutrient deficiencies",
      "Salinity in some areas",
    ],
    solutions: [
      "Construct proper drainage system",
      "Use subsoiler to break hard pan",
      "Apply micronutrient fertilizers",
      "Use gypsum for saline soils",
    ],
  },
  alluvial: {
    soilType: "Alluvial Soil",
    characteristics: [
      "Formed by river deposits",
      "Good fertility and structure",
      "Well-drained to moderately drained",
      "pH ranges from 6.0-8.0",
      "Rich in potash but deficient in phosphorus",
    ],
    suitableCrops: ["Rice", "Wheat", "Sugarcane", "Cotton", "Jute", "Vegetables"],
    improvements: [
      "Regular organic matter addition",
      "Proper crop rotation",
      "Conservation tillage practices",
      "Integrated nutrient management",
    ],
    fertilityManagement: [
      "Balanced fertilizer application",
      "Organic manure incorporation",
      "Biofertilizer usage",
      "Crop residue management",
    ],
    commonProblems: [
      "Phosphorus deficiency",
      "Organic matter depletion",
      "Soil erosion in sloping areas",
      "Compaction due to heavy machinery",
    ],
    solutions: [
      "Apply phosphatic fertilizers",
      "Regular compost application",
      "Contour farming on slopes",
      "Controlled traffic farming",
    ],
  },
}

export const governmentSchemes: GovernmentScheme[] = [
  {
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    description: "Direct income support scheme providing ₹6000 per year to eligible farmer families",
    eligibility: [
      "Small and marginal farmers",
      "Landholding up to 2 hectares",
      "Valid Aadhaar card",
      "Bank account linked with Aadhaar",
    ],
    benefits: [
      "₹2000 per installment (3 installments per year)",
      "Direct bank transfer",
      "No intermediary involvement",
    ],
    applicationProcess: [
      "Visit PM-KISAN portal or CSC center",
      "Fill application form with required details",
      "Upload necessary documents",
      "Submit application for verification",
    ],
    documents: ["Aadhaar card", "Bank account details", "Land ownership documents", "Mobile number"],
    contactInfo: "PM-KISAN Helpline: 155261 or 011-24300606",
    states: ["All states and UTs"],
  },
  {
    name: "Soil Health Card Scheme",
    description: "Provides soil health cards to farmers with recommendations for appropriate dosage of nutrients",
    eligibility: ["All farmers", "Individual or group applications accepted", "Valid land documents required"],
    benefits: [
      "Free soil testing",
      "Customized fertilizer recommendations",
      "Improved crop productivity",
      "Reduced input costs",
    ],
    applicationProcess: [
      "Contact local agriculture extension officer",
      "Collect soil samples as per guidelines",
      "Submit samples at designated centers",
      "Receive soil health card with recommendations",
    ],
    documents: ["Land ownership documents", "Aadhaar card", "Application form"],
    contactInfo: "Contact local Agriculture Department",
    states: ["All states"],
  },
]

export function searchKnowledgeBase(query: string, language = "en"): any[] {
  const results: any[] = []
  const normalizedQuery = query.toLowerCase()

  // Search in crop database
  Object.values(cropDatabase).forEach((crop) => {
    if (
      crop.name.toLowerCase().includes(normalizedQuery) ||
      crop.category.includes(normalizedQuery) ||
      crop.season.includes(normalizedQuery)
    ) {
      results.push({
        type: "crop",
        data: crop,
        relevance: calculateRelevance(query, crop.name + " " + crop.category),
      })
    }
  })

  // Search in diseases
  Object.values(cropDatabase).forEach((crop) => {
    crop.diseases.forEach((disease) => {
      if (
        disease.name.toLowerCase().includes(normalizedQuery) ||
        disease.symptoms.some((symptom) => symptom.toLowerCase().includes(normalizedQuery))
      ) {
        results.push({
          type: "disease",
          data: { ...disease, cropName: crop.name },
          relevance: calculateRelevance(query, disease.name),
        })
      }
    })
  })

  // Search in pests
  Object.values(cropDatabase).forEach((crop) => {
    crop.pests.forEach((pest) => {
      if (
        pest.name.toLowerCase().includes(normalizedQuery) ||
        pest.description.toLowerCase().includes(normalizedQuery)
      ) {
        results.push({
          type: "pest",
          data: { ...pest, cropName: crop.name },
          relevance: calculateRelevance(query, pest.name),
        })
      }
    })
  })

  // Search in soil management
  Object.values(soilManagementGuide).forEach((soil) => {
    if (
      soil.soilType.toLowerCase().includes(normalizedQuery) ||
      soil.suitableCrops.some((crop) => crop.toLowerCase().includes(normalizedQuery))
    ) {
      results.push({
        type: "soil",
        data: soil,
        relevance: calculateRelevance(query, soil.soilType),
      })
    }
  })

  // Search in government schemes
  governmentSchemes.forEach((scheme) => {
    if (
      scheme.name.toLowerCase().includes(normalizedQuery) ||
      scheme.description.toLowerCase().includes(normalizedQuery)
    ) {
      results.push({
        type: "scheme",
        data: scheme,
        relevance: calculateRelevance(query, scheme.name),
      })
    }
  })

  // Sort by relevance and return top results
  return results.sort((a, b) => b.relevance - a.relevance).slice(0, 5)
}

function calculateRelevance(query: string, text: string): number {
  const queryWords = query.toLowerCase().split(" ")
  const textWords = text.toLowerCase().split(" ")

  let matches = 0
  queryWords.forEach((queryWord) => {
    if (textWords.some((textWord) => textWord.includes(queryWord))) {
      matches++
    }
  })

  return matches / queryWords.length
}

export function getSeasonalRecommendations(month: number): any {
  const recommendations = {
    kharif: {
      months: [6, 7, 8, 9],
      activities: [
        "Prepare fields for kharif sowing",
        "Sow rice, cotton, sugarcane, maize",
        "Ensure proper drainage for excess water",
        "Monitor for pest attacks",
        "Apply first dose of fertilizers",
      ],
      crops: ["Rice", "Cotton", "Sugarcane", "Maize", "Jowar", "Bajra"],
    },
    rabi: {
      months: [11, 12, 1, 2, 3],
      activities: [
        "Prepare fields for rabi sowing",
        "Sow wheat, gram, peas, mustard",
        "Arrange for irrigation facilities",
        "Apply pre-sowing fertilizers",
        "Plan crop rotation",
      ],
      crops: ["Wheat", "Gram", "Peas", "Mustard", "Barley", "Lentil"],
    },
    zaid: {
      months: [4, 5],
      activities: [
        "Sow summer crops with assured irrigation",
        "Focus on water conservation",
        "Grow fodder crops",
        "Prepare for monsoon crops",
        "Maintain farm equipment",
      ],
      crops: ["Watermelon", "Cucumber", "Fodder crops", "Green vegetables"],
    },
  }

  if (recommendations.kharif.months.includes(month)) {
    return { season: "Kharif", ...recommendations.kharif }
  } else if (recommendations.rabi.months.includes(month)) {
    return { season: "Rabi", ...recommendations.rabi }
  } else {
    return { season: "Zaid", ...recommendations.zaid }
  }
}
