
export interface AnalysisResult {
  whatMatters: string[];
  thingsAware: string[];
  uncertain: string[];
  guidance: string;
}

const SAMPLE_RESPONSES: Record<string, AnalysisResult> = {
  default: {
    whatMatters: [
      "High Sugar Content: The second ingredient is added sugar, which spikes blood glucose.",
      "Whole Grains: The primary ingredient is whole oats, providing beneficial fiber."
    ],
    thingsAware: [
      "Artificial Flavors: Contains unspecified flavoring agents.",
      "Palm Oil: High in saturated fats and raises sustainability concerns."
    ],
    uncertain: [
      "Carrageenan: Some studies suggest inflammation risk, but regulatory bodies consider it safe in moderation."
    ],
    guidance: "This is okay as an occasional treat due to the sugar content, but not ideal for an everyday breakfast."
  },
  clean: {
    whatMatters: [
      "Simple, Whole Ingredients: Everything listed is a recognizable, whole food.",
      "High Protein: Almonds and egg whites provide substantial satiety."
    ],
    thingsAware: [
      "Calorie Density: Healthy fats from nuts are calorie-dense, so portion control matters."
    ],
    uncertain: [],
    guidance: "A great everyday option. Balanced macronutrients and clean ingredients make this a healthy staple."
  },
  processed: {
    whatMatters: [
      "Ultra-Processed Profile: Contains multiple emulsifiers and preservatives.",
      "Refined Carbs: Enriched flour lacks the fiber and nutrients of whole grains."
    ],
    thingsAware: [
      "Sodium: Contains high levels of sodium phosphate.",
      "High Fructose Corn Syrup: A concentrated sugar source linked to metabolic issues."
    ],
    uncertain: [
      "Red 40: Behavioral effects in children are debated, but some prefer to avoid it."
    ],
    guidance: "Best limited. The high degree of processing and additives suggests this should be a rare indulgence rather than a regular meal."
  }
};

export async function analyzeIngredients(text: string): Promise<AnalysisResult> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  const lowerText = text.toLowerCase();

  if (lowerText.includes("sugar") || lowerText.includes("syrup") || lowerText.includes("fructose")) {
    return SAMPLE_RESPONSES.default;
  }
  
  if (lowerText.includes("almond") || lowerText.includes("oats") || lowerText.includes("dates")) {
    return SAMPLE_RESPONSES.clean;
  }
  
  if (lowerText.includes("red 40") || lowerText.includes("phosphate") || lowerText.includes("enriched")) {
    return SAMPLE_RESPONSES.processed;
  }

  // Fallback for short or empty text just to show something valid
  return SAMPLE_RESPONSES.default;
}
