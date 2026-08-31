export interface MacroBreakdown {
  calories: number;
  protein: number; // grams
  carbs: number; // grams
  fats: number; // grams
  fiber?: number; // grams
}

export interface MealItem {
  id: string;
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  prepTimeMinutes?: number;
  ingredients: string[];
  instructions?: string;
  swapOption?: string;
}

export interface MealSlot {
  id: string;
  name: string; // e.g. "Breakfast", "Mid-Morning Snack", "Lunch", "Pre-Workout", "Dinner"
  timeSuggestion?: string;
  targetCalories?: number;
  items: MealItem[];
  tips?: string;
}

export interface DietPlan {
  id: string;
  title: string;
  goal: 'fat_loss' | 'muscle_gain' | 'maintenance' | 'endurance' | 'custom';
  dietType: 'balanced' | 'high_protein' | 'keto' | 'mediterranean' | 'vegan' | 'vegetarian' | 'intermittent_fasting' | 'paleo' | 'custom';
  targetCalories: number;
  macros: MacroBreakdown;
  summary: string;
  meals: MealSlot[];
  hydrationLiters: number;
  groceryList: string[];
  dosAndDonts: {
    dos: string[];
    donts: string[];
  };
  coachVoiceNotes?: string;
  imageUrl?: string;
}

export interface DietConcept {
  id: string;
  name: string;
  tagline: string;
  category: 'diet_type' | 'nutrition_concept' | 'supplement' | 'myth_buster';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  simpleExplanation: string; // Plain English 3-sentence summary
  howItWorks: string[];
  whoIsItFor: string;
  whoShouldAvoid: string;
  sampleDay: string;
  pros: string[];
  cons: string[];
  commonMyths: { myth: string; fact: string }[];
  foodSwaps: { insteadOf: string; chooseThis: string; why: string }[];
  audioScript: string;
}

export interface ExerciseStep {
  stepNumber: number;
  title: string;
  instruction: string;
  formCue: string;
  commonMistake: string;
  breathingCue: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: 'strength' | 'hiit' | 'cardio' | 'mobility' | 'core';
  targetMuscles: string[];
  secondaryMuscles?: string[];
  equipment: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  sets: number;
  repsOrDuration: string; // e.g. "12 reps" or "45 seconds"
  durationSeconds?: number;
  restSeconds: number;
  tempo?: string; // e.g. "3-1-1-0"
  imageUrl?: string;
  steps: ExerciseStep[];
  voiceGuidanceNotes: string;
  safetyWarning?: string;
}

export interface WorkoutRoutine {
  id: string;
  title: string;
  tagline: string;
  category: 'Full Body' | 'Upper Body' | 'Lower Body' | 'HIIT / Cardio' | 'Core & Abs' | 'Mobility';
  durationMinutes: number;
  caloriesBurnedEstimate: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  equipmentRequired: string[];
  description: string;
  exercises: Exercise[];
  warmupNotes: string[];
  cooldownNotes: string[];
  imageUrl?: string;
}

export interface VoiceMessage {
  id: string;
  sender: 'user' | 'assistant' | 'coach';
  text: string;
  timestamp: Date;
  category?: 'diet' | 'workout' | 'simplifier' | 'general';
  actionData?: {
    type: 'diet_plan' | 'workout' | 'concept';
    data: any;
  };
}

export type ActiveTab = 'assistant' | 'diet_creator' | 'diet_simplifier' | 'workout_coach';
