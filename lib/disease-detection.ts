// AI-powered crop disease detection from images
export interface DiseaseDetectionResult {
  disease: string
  confidence: number
  severity: "low" | "medium" | "high"
  treatment: string[]
  prevention: string[]
  affectedArea: number // percentage
}

export class CropDiseaseDetector {
  // Simulate AI disease detection (in real implementation, this would call an ML model)
  async detectDisease(imageData: string, cropType = "rice"): Promise<DiseaseDetectionResult> {
    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock disease detection results based on crop type
    const diseases = {
      rice: [
        {
          disease: "Bacterial Leaf Blight",
          confidence: 0.87,
          severity: "medium" as const,
          treatment: ["Apply copper-based fungicide", "Remove infected leaves", "Improve drainage"],
          prevention: ["Use resistant varieties", "Avoid overhead irrigation", "Maintain field hygiene"],
          affectedArea: 25,
        },
        {
          disease: "Brown Spot",
          confidence: 0.92,
          severity: "high" as const,
          treatment: ["Apply propiconazole", "Increase potassium fertilizer", "Remove infected debris"],
          prevention: ["Balanced fertilization", "Proper water management", "Seed treatment"],
          affectedArea: 40,
        },
      ],
      wheat: [
        {
          disease: "Rust Disease",
          confidence: 0.89,
          severity: "high" as const,
          treatment: ["Apply triazole fungicides", "Remove infected plants", "Spray at early stage"],
          prevention: ["Use resistant varieties", "Avoid late sowing", "Monitor weather conditions"],
          affectedArea: 35,
        },
      ],
      cotton: [
        {
          disease: "Bollworm",
          confidence: 0.85,
          severity: "medium" as const,
          treatment: ["Apply Bt spray", "Use pheromone traps", "Manual removal of larvae"],
          prevention: ["Plant Bt cotton", "Crop rotation", "Monitor regularly"],
          affectedArea: 20,
        },
      ],
    }

    // Randomly select a disease for the crop type
    const cropDiseases = diseases[cropType as keyof typeof diseases] || diseases.rice
    const randomDisease = cropDiseases[Math.floor(Math.random() * cropDiseases.length)]

    return randomDisease
  }

  // Get disease information in multiple languages
  getDiseaseInfo(disease: string, language: string): any {
    const diseaseInfo = {
      "Bacterial Leaf Blight": {
        hi: {
          name: "बैक्टीरियल लीफ ब्लाइट",
          description: "यह धान की एक गंभीर बैक्टीरियल बीमारी है जो पत्तियों को प्रभावित करती है।",
          symptoms: ["पत्तियों पर पीले धब्बे", "पत्तियों का सूखना", "उत्पादन में कमी"],
        },
        en: {
          name: "Bacterial Leaf Blight",
          description: "A serious bacterial disease of rice that affects the leaves.",
          symptoms: ["Yellow spots on leaves", "Leaf drying", "Reduced yield"],
        },
      },
      "Brown Spot": {
        hi: {
          name: "भूरे धब्बे की बीमारी",
          description: "धान में होने वाली एक फंगल बीमारी जो पत्तियों पर भूरे धब्बे बनाती है।",
          symptoms: ["पत्तियों पर भूरे धब्बे", "दाने का खराब होना", "पौधे का कमजोर होना"],
        },
        en: {
          name: "Brown Spot",
          description: "A fungal disease in rice that creates brown spots on leaves.",
          symptoms: ["Brown spots on leaves", "Grain discoloration", "Plant weakening"],
        },
      },
    }

    return (
      diseaseInfo[disease as keyof typeof diseaseInfo]?.[language] ||
      diseaseInfo[disease as keyof typeof diseaseInfo]?.en
    )
  }
}

export const cropDiseaseDetector = new CropDiseaseDetector()
