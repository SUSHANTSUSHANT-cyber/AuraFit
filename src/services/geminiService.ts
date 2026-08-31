import { GoogleGenAI, Type } from '@google/genai';
import { DietPlan, WorkoutRoutine, DietConcept } from '../types';
import { PRESET_DIET_PLANS, PRESET_DIET_CONCEPTS, PRESET_WORKOUT_ROUTINES } from '../data/presetData';

// Initialize Gemini client using environment variable
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY || '';
  if (!apiKey) {
    console.warn('Gemini API key is not configured in environment variables.');
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
};

export class FitnessAIService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = getGeminiClient();
  }

  // 1. Natural Language Voice Query / Assistant Router
  public async handleVoiceAssistantQuery(userPrompt: string): Promise<{
    spokenResponse: string;
    displayText: string;
    actionType?: 'diet_plan' | 'workout' | 'simplifier' | 'general';
    data?: any;
  }> {
    try {
      const systemInstruction = `
You are AuraFit Voice Coach, an elite, friendly, science-based fitness coach and sports nutritionist.
Your job is to respond concisely, authoritatively, and warmly to user voice commands regarding diets, meal plans, macro tracking, workout routines, and step-by-step exercise instructions.

Guidelines:
1. Always keep the spoken summary punchy, encouraging, and easy to listen to (2-4 spoken sentences).
2. If the user asks for a diet chart or meal plan (e.g. "make a 2000 calorie diet", "keto diet chart", "high protein vegetarian plan"), acknowledge their goal and formulate a high-yield plan.
3. If the user asks to explain or simplify a diet or concept (e.g. "simplify intermittent fasting", "explain creatine", "is keto good for fat loss"), provide a crystal clear 30-second breakdown.
4. If the user asks for a workout routine or step-by-step instructions for an exercise (e.g. "give me a 20 min HIIT workout", "how do I do dumbbell squats", "step by step bench press form"), provide exact form cues, tempo, and sets.
5. Return clean JSON matching the requested structure.
`;

      const response = await this.ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              spokenResponse: {
                type: Type.STRING,
                description: 'Short 2-4 sentence voice script to be spoken aloud by text-to-speech.'
              },
              displayText: {
                type: Type.STRING,
                description: 'Formatted markdown response shown on the UI screen with key tips, bullet points, and numbers.'
              },
              actionType: {
                type: Type.STRING,
                description: 'Category of intent: "diet_plan", "workout", "simplifier", or "general".'
              }
            },
            required: ['spokenResponse', 'displayText', 'actionType']
          }
        }
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return {
          spokenResponse: parsed.spokenResponse || 'Here is what I prepared for you.',
          displayText: parsed.displayText || response.text,
          actionType: parsed.actionType || 'general',
          data: parsed
        };
      }
    } catch (err) {
      console.warn('Gemini voice query fallback:', err);
    }

    // Smart local fallback if offline or rate-limited
    const lower = userPrompt.toLowerCase();
    if (lower.includes('diet') || lower.includes('meal') || lower.includes('calories') || lower.includes('protein')) {
      const preset = PRESET_DIET_PLANS[0];
      return {
        spokenResponse: `I've prepared a ${preset.title} for you with ${preset.targetCalories} calories and ${preset.macros.protein} grams of protein. Check out the meal breakdown below!`,
        displayText: `### ${preset.title}\n\n**Target:** ${preset.targetCalories} kcal | **Protein:** ${preset.macros.protein}g | **Carbs:** ${preset.macros.carbs}g | **Fats:** ${preset.macros.fats}g\n\n${preset.summary}\n\n**Coach Tip:** ${preset.coachVoiceNotes}`,
        actionType: 'diet_plan',
        data: preset
      };
    } else if (lower.includes('workout') || lower.includes('exercise') || lower.includes('hiit') || lower.includes('squat')) {
      const workout = PRESET_WORKOUT_ROUTINES[0];
      return {
        spokenResponse: `Let's crush this ${workout.title}! It's a ${workout.durationMinutes} minute session burning around ${workout.caloriesBurnedEstimate} calories. Ready to start?`,
        displayText: `### ${workout.title}\n\n**Duration:** ${workout.durationMinutes} mins | **Level:** ${workout.level}\n\n${workout.description}\n\n**Exercises Included:**\n${workout.exercises.map(e => `- **${e.name}**: ${e.sets} sets x ${e.repsOrDuration}`).join('\n')}`,
        actionType: 'workout',
        data: workout
      };
    } else {
      const concept = PRESET_DIET_CONCEPTS[0];
      return {
        spokenResponse: `Here is a clear breakdown of ${concept.name}. ${concept.simpleExplanation}`,
        displayText: `### ${concept.name}\n\n${concept.simpleExplanation}\n\n**Key Principles:**\n${concept.howItWorks.map(h => `- ${h}`).join('\n')}`,
        actionType: 'simplifier',
        data: concept
      };
    }
  }

  // 2. Generate Custom Diet Chart
  public async generateDietChart(params: {
    calories: number;
    goal: string;
    dietPreference: string;
    allergiesOrDislikes?: string;
    mealsPerDay: number;
    activityLevel?: string;
  }): Promise<DietPlan> {
    try {
      const prompt = `
Generate a structured, scientifically sound 1-day personalized Diet Chart for:
- Target Calories: ${params.calories} kcal
- Goal: ${params.goal}
- Diet Preference: ${params.dietPreference}
- Excluded Foods / Allergies: ${params.allergiesOrDislikes || 'None'}
- Number of Meals: ${params.mealsPerDay} meals/day
- Activity Level: ${params.activityLevel || 'Moderate'}

Include exact grams, calories, proteins, carbs, fats, easy step-by-step prep instructions, grocery checklist, hydration goal, and coach voice notes.
`;

      const response = await this.ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are an Olympic sports nutritionist. Generate exact macro math, delicious real ingredients, and realistic portions in JSON format.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              goal: { type: Type.STRING },
              dietType: { type: Type.STRING },
              targetCalories: { type: Type.NUMBER },
              macros: {
                type: Type.OBJECT,
                properties: {
                  calories: { type: Type.NUMBER },
                  protein: { type: Type.NUMBER },
                  carbs: { type: Type.NUMBER },
                  fats: { type: Type.NUMBER },
                  fiber: { type: Type.NUMBER }
                },
                required: ['calories', 'protein', 'carbs', 'fats']
              },
              summary: { type: Type.STRING },
              hydrationLiters: { type: Type.NUMBER },
              coachVoiceNotes: { type: Type.STRING },
              meals: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    timeSuggestion: { type: Type.STRING },
                    targetCalories: { type: Type.NUMBER },
                    tips: { type: Type.STRING },
                    items: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          name: { type: Type.STRING },
                          portion: { type: Type.STRING },
                          calories: { type: Type.NUMBER },
                          protein: { type: Type.NUMBER },
                          carbs: { type: Type.NUMBER },
                          fats: { type: Type.NUMBER },
                          ingredients: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                          },
                          instructions: { type: Type.STRING },
                          swapOption: { type: Type.STRING }
                        },
                        required: ['id', 'name', 'portion', 'calories', 'protein', 'carbs', 'fats', 'ingredients']
                      }
                    }
                  },
                  required: ['id', 'name', 'items']
                }
              },
              groceryList: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              dosAndDonts: {
                type: Type.OBJECT,
                properties: {
                  dos: { type: Type.ARRAY, items: { type: Type.STRING } },
                  donts: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ['dos', 'donts']
              }
            },
            required: ['title', 'targetCalories', 'macros', 'summary', 'meals', 'groceryList', 'dosAndDonts']
          }
        }
      });

      if (response.text) {
        const plan = JSON.parse(response.text) as DietPlan;
        plan.id = plan.id || `custom-diet-${Date.now()}`;
        plan.imageUrl = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80';
        return plan;
      }
    } catch (e) {
      console.warn('Gemini custom diet fallback:', e);
    }

    // Return calibrated preset
    const fallback = { ...PRESET_DIET_PLANS[0] };
    fallback.targetCalories = params.calories;
    fallback.title = `${params.dietPreference.toUpperCase()} Diet Plan (${params.calories} kcal)`;
    return fallback;
  }

  // 3. Simplify Any Diet or Nutrition Concept
  public async simplifyDietConcept(topic: string): Promise<DietConcept> {
    try {
      const prompt = `
Simplify and explain the nutrition / diet concept "${topic}" in plain, crystal clear English.
Provide:
- A simple 3-sentence explanation that anyone can understand without jargon
- How it physiologically works (3 bullet points)
- Who it is best for and who should avoid it
- Pros & Cons
- 2 common myths debunked with scientific facts
- 3 smart food swaps
- A 30-second audio script for a voice coach to speak aloud
`;

      const response = await this.ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are a master science communicator and registered dietitian. Debunk BS myths and make nutrition dead simple.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              tagline: { type: Type.STRING },
              category: { type: Type.STRING },
              difficulty: { type: Type.STRING },
              simpleExplanation: { type: Type.STRING },
              howItWorks: { type: Type.ARRAY, items: { type: Type.STRING } },
              whoIsItFor: { type: Type.STRING },
              whoShouldAvoid: { type: Type.STRING },
              sampleDay: { type: Type.STRING },
              pros: { type: Type.ARRAY, items: { type: Type.STRING } },
              cons: { type: Type.ARRAY, items: { type: Type.STRING } },
              commonMyths: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    myth: { type: Type.STRING },
                    fact: { type: Type.STRING }
                  },
                  required: ['myth', 'fact']
                }
              },
              foodSwaps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    insteadOf: { type: Type.STRING },
                    chooseThis: { type: Type.STRING },
                    why: { type: Type.STRING }
                  },
                  required: ['insteadOf', 'chooseThis', 'why']
                }
              },
              audioScript: { type: Type.STRING }
            },
            required: ['name', 'tagline', 'simpleExplanation', 'howItWorks', 'pros', 'cons', 'commonMyths', 'foodSwaps', 'audioScript']
          }
        }
      });

      if (response.text) {
        const concept = JSON.parse(response.text) as DietConcept;
        concept.id = concept.id || `concept-${Date.now()}`;
        return concept;
      }
    } catch (e) {
      console.warn('Gemini simplify concept fallback:', e);
    }

    const matched = PRESET_DIET_CONCEPTS.find(c => c.name.toLowerCase().includes(topic.toLowerCase())) || PRESET_DIET_CONCEPTS[0];
    return matched;
  }

  // 4. Generate Step-by-Step Custom Workout
  public async generateWorkoutRoutine(params: {
    focusArea: string;
    durationMinutes: number;
    equipment: string;
    fitnessLevel: string;
  }): Promise<WorkoutRoutine> {
    try {
      const prompt = `
Create a complete, step-by-step voiced Workout Routine for:
- Focus Area: ${params.focusArea}
- Duration: ${params.durationMinutes} minutes
- Equipment Available: ${params.equipment}
- Level: ${params.fitnessLevel}

Each exercise MUST have:
1. Exact Sets, Reps or Time Duration, and Rest Period
2. Target muscles & secondary muscles
3. Step-by-step numbered breakdown with explicit FORM CUES, COMMON MISTAKES to avoid, and BREATHING PATTERNS
4. A voice coach guidance audio script
`;

      const response = await this.ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are a certified CSCS Strength & Conditioning Coach. Emphasize biomechanics, joint safety, and progressive overload.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              tagline: { type: Type.STRING },
              category: { type: Type.STRING },
              durationMinutes: { type: Type.NUMBER },
              caloriesBurnedEstimate: { type: Type.NUMBER },
              level: { type: Type.STRING },
              equipmentRequired: { type: Type.ARRAY, items: { type: Type.STRING } },
              description: { type: Type.STRING },
              warmupNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
              cooldownNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
              exercises: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    name: { type: Type.STRING },
                    category: { type: Type.STRING },
                    targetMuscles: { type: Type.ARRAY, items: { type: Type.STRING } },
                    secondaryMuscles: { type: Type.ARRAY, items: { type: Type.STRING } },
                    equipment: { type: Type.STRING },
                    difficulty: { type: Type.STRING },
                    sets: { type: Type.NUMBER },
                    repsOrDuration: { type: Type.STRING },
                    durationSeconds: { type: Type.NUMBER },
                    restSeconds: { type: Type.NUMBER },
                    tempo: { type: Type.STRING },
                    voiceGuidanceNotes: { type: Type.STRING },
                    steps: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          stepNumber: { type: Type.NUMBER },
                          title: { type: Type.STRING },
                          instruction: { type: Type.STRING },
                          formCue: { type: Type.STRING },
                          commonMistake: { type: Type.STRING },
                          breathingCue: { type: Type.STRING }
                        },
                        required: ['stepNumber', 'title', 'instruction', 'formCue', 'commonMistake', 'breathingCue']
                      }
                    }
                  },
                  required: ['id', 'name', 'targetMuscles', 'sets', 'repsOrDuration', 'restSeconds', 'steps', 'voiceGuidanceNotes']
                }
              }
            },
            required: ['title', 'tagline', 'durationMinutes', 'exercises', 'warmupNotes', 'cooldownNotes']
          }
        }
      });

      if (response.text) {
        const routine = JSON.parse(response.text) as WorkoutRoutine;
        routine.id = routine.id || `workout-${Date.now()}`;
        routine.imageUrl = 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80';
        return routine;
      }
    } catch (e) {
      console.warn('Gemini custom workout fallback:', e);
    }

    const fallback = { ...PRESET_WORKOUT_ROUTINES[0] };
    fallback.title = `${params.focusArea} Workout (${params.durationMinutes} Min)`;
    fallback.durationMinutes = params.durationMinutes;
    return fallback;
  }
}

export const fitnessAI = new FitnessAIService();
