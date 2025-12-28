
export interface AnalysisResult {
  whatMatters: string[];
  thingsAware: string[];
  uncertain: string[];
  guidance: string;
}

const INGREDIENT_KNOWLEDGE: Record<string, { impact: string, aware?: string, uncertain?: string, clean: boolean }> = {
  "sugar": { impact: "Added sugar spikes blood glucose levels and can lead to energy crashes.", aware: "High consumption is linked to metabolic issues.", clean: false },
  "palm oil": { impact: "Contains high saturated fat levels.", aware: "Sustainability and heart health concerns.", clean: false },
  "whole oats": { impact: "Excellent source of complex carbs and beta-glucan fiber.", clean: true },
  "almonds": { impact: "Provides healthy monounsaturated fats and protein.", clean: true },
  "egg whites": { impact: "High-quality protein source for muscle repair.", clean: true },
  "red 40": { impact: "Artificial colorant with no nutritional value.", uncertain: "Debated links to hyperactivity in children.", clean: false },
  "high fructose corn syrup": { impact: "Concentrated fructose that bypasses normal metabolic signals.", aware: "Strongly linked to insulin resistance.", clean: false },
  "sodium phosphate": { impact: "Used as a preservative and texture enhancer.", aware: "High phosphorus intake can impact kidney health over time.", clean: false },
  "dates": { impact: "Natural sweetener with fiber and minerals.", clean: true },
  "kale": { impact: "Nutrient-dense leafy green rich in Vitamin K.", clean: true },
  "avocado": { impact: "Source of healthy fats and potassium.", clean: true }
};

export async function analyzeIngredients(text: string): Promise<AnalysisResult> {
  await new Promise(resolve => setTimeout(resolve, 1500));
  const lowerText = text.toLowerCase();
  
  const whatMatters: string[] = [];
  const thingsAware: string[] = [];
  const uncertain: string[] = [];
  let cleanPoints = 0;
  let processedPoints = 0;

  Object.entries(INGREDIENT_KNOWLEDGE).forEach(([ing, info]) => {
    if (lowerText.includes(ing)) {
      whatMatters.push(`${ing.charAt(0).toUpperCase() + ing.slice(1)}: ${info.impact}`);
      if (info.aware) thingsAware.push(info.aware);
      if (info.uncertain) uncertain.push(info.uncertain);
      if (info.clean) cleanPoints++; else processedPoints++;
    }
  });

  // Fallback if no keywords found
  if (whatMatters.length === 0) {
    return {
      whatMatters: ["General Composition: This product seems to have a mix of standard ingredients."],
      thingsAware: ["Moderation: As with any processed food, variety in your diet is key."],
      uncertain: [],
      guidance: "This looks like a standard option. Enjoy it in moderation as part of a balanced diet."
    };
  }

  // Dynamic Guidance Logic
  let guidance = "";
  if (cleanPoints > processedPoints) {
    guidance = "This is a high-quality, nutrient-dense choice. It's excellent as a regular part of your healthy diet.";
  } else if (processedPoints > 0 && cleanPoints === 0) {
    guidance = "This product is highly processed with several additives. It's best reserved for rare occasions.";
  } else {
    guidance = "This is a middle-of-the-road choice. It has some nutritional value but also contains processed elements, so enjoy it occasionally.";
  }

  return {
    whatMatters: whatMatters.slice(0, 3),
    thingsAware: Array.from(new Set(thingsAware)).slice(0, 2),
    uncertain: Array.from(new Set(uncertain)).slice(0, 1),
    guidance
  };
}
