import { DietPlan, DietConcept, WorkoutRoutine } from '../types';

export const PRESET_DIET_PLANS: DietPlan[] = [
  {
    id: 'high-protein-fat-loss',
    title: 'High-Protein Lean Shred (2,100 kcal)',
    goal: 'fat_loss',
    dietType: 'high_protein',
    targetCalories: 2100,
    macros: {
      calories: 2100,
      protein: 180,
      carbs: 185,
      fats: 65,
      fiber: 38
    },
    summary: 'A satiety-maximizing fat loss protocol focused on preserving lean muscle mass, stable blood sugar, and high thermal effect of food (TEF).',
    hydrationLiters: 3.5,
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    coachVoiceNotes: 'Focus on consuming 35-40g of protein in each meal. Keep carbs timed around your training session for maximum glycogen replenishment and energy.',
    meals: [
      {
        id: 'm1',
        name: 'Breakfast: Power Fuel Scramble',
        timeSuggestion: '08:00 AM',
        targetCalories: 520,
        tips: 'Cook with olive oil spray to keep fats within bounds while keeping flavor high.',
        items: [
          {
            id: 'i1',
            name: 'Whole Eggs + Liquid Egg Whites',
            portion: '2 whole eggs + 150g egg whites',
            calories: 240,
            protein: 32,
            carbs: 2,
            fats: 10,
            ingredients: ['2 pasture-raised eggs', '150g egg whites', 'pinch of sea salt', 'black pepper', 'spinach leaves'],
            instructions: 'Whisk eggs with whites and salt. Scramble gently with baby spinach over medium heat.'
          },
          {
            id: 'i2',
            name: 'Steel-Cut Oats with Berries & Whey',
            portion: '50g dry oats + 1 scoop vanilla isolate + 80g blueberries',
            calories: 280,
            protein: 26,
            carbs: 42,
            fats: 4,
            ingredients: ['50g rolled oats', '1 scoop whey isolate', '80g fresh blueberries', 'cinnamon powder'],
            swapOption: 'Swap oats for 2 slices of toasted sprouted Ezekiel grain bread.'
          }
        ]
      },
      {
        id: 'm2',
        name: 'Lunch: Grilled Lemon Herb Chicken & Quinoa',
        timeSuggestion: '01:00 PM',
        targetCalories: 580,
        tips: 'Prep chicken in batches with smoked paprika, garlic, and rosemary for easy weekday meals.',
        items: [
          {
            id: 'i3',
            name: 'Marinated Grilled Chicken Breast',
            portion: '200g cooked breast',
            calories: 330,
            protein: 62,
            carbs: 0,
            fats: 7,
            ingredients: ['200g chicken breast', 'lemon juice', '1 tsp extra virgin olive oil', 'oregano', 'garlic powder'],
            instructions: 'Grill or air-fry at 190°C (375°F) for 14-16 minutes until internal temperature reaches 74°C (165°F).'
          },
          {
            id: 'i4',
            name: 'Tri-Color Fluffy Quinoa & Asparagus',
            portion: '140g cooked quinoa + 120g grilled asparagus',
            calories: 250,
            protein: 8,
            carbs: 45,
            fats: 5,
            ingredients: ['140g quinoa', '120g asparagus spears', 'cracked black pepper'],
            swapOption: 'Swap quinoa for 200g baked sweet potato.'
          }
        ]
      },
      {
        id: 'm3',
        name: 'Pre/Post Workout: Greek Yogurt Berry Parfait',
        timeSuggestion: '04:30 PM',
        targetCalories: 340,
        tips: 'Consume 60 to 90 minutes before your workout or immediately after training.',
        items: [
          {
            id: 'i5',
            name: 'Non-Fat Greek Yogurt & Almonds',
            portion: '220g 0% Greek Yogurt + 15g sliced raw almonds + 1 tsp raw honey',
            calories: 340,
            protein: 25,
            carbs: 28,
            fats: 11,
            ingredients: ['220g Plain Greek yogurt', '15g sliced almonds', '1 tsp honey', 'dash of cinnamon']
          }
        ]
      },
      {
        id: 'm4',
        name: 'Dinner: Wild Salmon & Roasted Medley',
        timeSuggestion: '07:30 PM',
        targetCalories: 660,
        tips: 'Rich in Omega-3 EPA & DHA fatty acids to reduce systemic workout inflammation and improve overnight recovery.',
        items: [
          {
            id: 'i6',
            name: 'Pan-Seared Atlantic Salmon',
            portion: '180g fresh salmon fillet',
            calories: 380,
            protein: 40,
            carbs: 0,
            fats: 22,
            ingredients: ['180g wild salmon fillet', 'coarse sea salt', 'dill', 'half lemon slice']
          },
          {
            id: 'i7',
            name: 'Roasted Broccoli, Bell Peppers & Jasmine Rice',
            portion: '130g steamed jasmine rice + 150g broccoli florets',
            calories: 280,
            protein: 7,
            carbs: 58,
            fats: 2,
            ingredients: ['130g Jasmine rice', '150g steamed broccoli', 'red bell pepper slices']
          }
        ]
      }
    ],
    groceryList: [
      'Boneless skinless chicken breast (1 kg)',
      'Wild Atlantic salmon fillets (500g)',
      'Pasture-raised eggs & liquid egg whites',
      '0% Fat Greek yogurt (1 tub)',
      'Whey protein isolate (Vanilla)',
      'Rolled oats & Quinoa',
      'Jasmine rice & Sweet potatoes',
      'Fresh blueberries, baby spinach, asparagus & broccoli',
      'Raw almonds, extra virgin olive oil, lemons'
    ],
    dosAndDonts: {
      dos: [
        'Drink 500ml water immediately upon waking to kickstart hydration',
        'Prioritize 1.6-2.2g of protein per kg of body weight',
        'Eat fibrous leafy greens with lunch and dinner for gut fullness and micronutrients',
        'Take a 10-minute light stroll after your largest meal to improve glucose partitioning'
      ],
      donts: [
        'Do not drink liquid sugar or sugary coffee syrups',
        'Avoid snacking mindlessly after 9:00 PM',
        'Do not eliminate dietary fats completely—hormone synthesis requires minimum 0.7g/kg'
      ]
    }
  },
  {
    id: 'clean-bulk-hypertrophy',
    title: 'Clean Muscle Hypertrophy Surge (2,850 kcal)',
    goal: 'muscle_gain',
    dietType: 'balanced',
    targetCalories: 2850,
    macros: {
      calories: 2850,
      protein: 210,
      carbs: 340,
      fats: 78,
      fiber: 44
    },
    summary: 'A structured surplus meal chart engineered for progressive muscle hypertrophy with minimal adipose fat accumulation.',
    hydrationLiters: 4.0,
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=80',
    coachVoiceNotes: 'Ensure your post-workout meal contains fast-digesting carbohydrates paired with 40g of lean protein to stimulate muscle protein synthesis (MPS).',
    meals: [
      {
        id: 'cb1',
        name: 'Breakfast: Anabolic Monster Bowl',
        timeSuggestion: '07:30 AM',
        targetCalories: 750,
        tips: 'Easy to digest and loaded with complex carbohydrates for sustained lifting stamina.',
        items: [
          {
            id: 'cbi1',
            name: 'Overnight Oats with Peanut Butter & Banana',
            portion: '90g oats + 1.5 scoops whey + 25g natural peanut butter + 1 banana',
            calories: 750,
            protein: 52,
            carbs: 95,
            fats: 20,
            ingredients: ['90g oats', '1.5 scoops whey protein', '25g peanut butter', '1 ripe banana', 'almond milk']
          }
        ]
      },
      {
        id: 'cb2',
        name: 'Lunch: 93/7 Lean Beef Power Bowl',
        timeSuggestion: '12:30 PM',
        targetCalories: 780,
        tips: 'Ground beef provides natural creatine, zinc, and bioavailable iron for peak power output.',
        items: [
          {
            id: 'cbi2',
            name: 'Seasoned Lean Ground Beef & Basmati Rice',
            portion: '200g 93% lean ground beef + 220g basmati rice + roasted zucchini',
            calories: 780,
            protein: 55,
            carbs: 88,
            fats: 22,
            ingredients: ['200g lean beef', '220g basmati rice', 'diced zucchini', 'avocado oil spray', 'taco seasoning']
          }
        ]
      },
      {
        id: 'cb3',
        name: 'Pre-Workout Snack: Rice Cakes & Honey Turkey',
        timeSuggestion: '04:00 PM',
        targetCalories: 420,
        items: [
          {
            id: 'cbi3',
            name: 'Crispy Rice Cakes with Deli Turkey & Honey',
            portion: '4 brown rice cakes + 120g sliced turkey breast + 1 tbsp honey',
            calories: 420,
            protein: 34,
            carbs: 62,
            fats: 4,
            ingredients: ['4 rice cakes', '120g turkey breast', '1 tbsp raw honey', 'sea salt']
          }
        ]
      },
      {
        id: 'cb4',
        name: 'Dinner: Slow-Cooked Chicken Pasta Primavera',
        timeSuggestion: '08:00 PM',
        targetCalories: 900,
        items: [
          {
            id: 'cbi4',
            name: 'Whole Grain Penne with Shredded Chicken & Marinara',
            portion: '110g dry whole grain pasta + 200g chicken breast + 150g marinara + 20g parmesan',
            calories: 900,
            protein: 69,
            carbs: 95,
            fats: 24,
            ingredients: ['Whole grain pasta', 'chicken breast', 'crushed tomato marinara', 'grated parmesan cheese', 'basil']
          }
        ]
      }
    ],
    groceryList: [
      '93% Lean ground beef & turkey breast',
      'Chicken breasts (1.5 kg)',
      'Basmati rice & Whole grain penne pasta',
      'Rolled oats & Rice cakes',
      'Natural creamy peanut butter',
      'Whey protein isolate',
      'Bananas, zucchini, bell peppers, marinara sauce',
      'Parmesan cheese & pure clover honey'
    ],
    dosAndDonts: {
      dos: [
        'Hit within +/- 5% of your daily caloric surplus target',
        'Space protein evenly every 3 to 4.5 hours across the day',
        'Salt your meals generously to aid intracellular hydration and muscular pumps'
      ],
      donts: [
        'Do not dirty bulk on ultra-processed trans fats that spike visceral fat',
        'Never skip your pre-workout carbohydrate feeding'
      ]
    }
  },
  {
    id: 'keto-fat-burner',
    title: 'Ketogenic Metabolic Reset (1,950 kcal)',
    goal: 'fat_loss',
    dietType: 'keto',
    targetCalories: 1950,
    macros: {
      calories: 1950,
      protein: 135,
      carbs: 25,
      fats: 145,
      fiber: 22
    },
    summary: 'Ultra low-carb, moderate protein, high healthy-fat ketogenic protocol designed to induce nutritional ketosis and burn fatty acids.',
    hydrationLiters: 4.0,
    imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=1200&q=80',
    coachVoiceNotes: 'Electrolytes are paramount on keto. Supplement sodium (4-5g), potassium (1g), and magnesium (400mg) daily to prevent the keto flu.',
    meals: [
      {
        id: 'k1',
        name: 'Breakfast: Keto Avocado & Egg Skillet',
        timeSuggestion: '08:30 AM',
        targetCalories: 560,
        items: [
          {
            id: 'ki1',
            name: '3 Whole Pasture Eggs + 1 Hass Avocado',
            portion: '3 large eggs + 1 medium avocado cooked in 1 tbsp grass-fed butter',
            calories: 560,
            protein: 24,
            carbs: 6,
            fats: 48,
            ingredients: ['3 eggs', '1 avocado', '1 tbsp butter', 'chives', 'Himalayan pink salt']
          }
        ]
      },
      {
        id: 'k2',
        name: 'Lunch: Bacon & Walnut Caesar Bowl',
        timeSuggestion: '01:00 PM',
        targetCalories: 620,
        items: [
          {
            id: 'ki2',
            name: 'Crispy Bacon & Grilled Chicken Caesar Salad',
            portion: '160g chicken thighs + 2 strips pasture bacon + romaine + 2 tbsp Caesar dressing + parmesan',
            calories: 620,
            protein: 48,
            carbs: 4,
            fats: 46,
            ingredients: ['Chicken thighs', 'sugar-free bacon', 'romaine lettuce', 'Caesar dressing', 'shaved parmesan']
          }
        ]
      },
      {
        id: 'k3',
        name: 'Dinner: Grass-Fed Ribeye & Garlic Butter Asparagus',
        timeSuggestion: '07:30 PM',
        targetCalories: 770,
        items: [
          {
            id: 'ki3',
            name: 'Cast Iron Ribeye Steak with Herb Butter',
            portion: '220g ribeye steak + 150g asparagus sautéed in garlic ghee',
            calories: 770,
            protein: 63,
            carbs: 5,
            fats: 55,
            ingredients: ['Grass-fed ribeye steak', '150g asparagus', '1 tbsp grass-fed ghee', 'minced garlic', 'rosemary']
          }
        ]
      }
    ],
    groceryList: [
      'Grass-fed ribeye steaks & chicken thighs',
      'Sugar-free bacon & Pasture eggs',
      'Hass avocados (4-5)',
      'Grass-fed butter & ghee',
      'Shaved parmesan cheese & full fat Caesar dressing',
      'Romaine lettuce, asparagus, spinach, chives',
      'Electrolyte drink mix (zero sugar)'
    ],
    dosAndDonts: {
      dos: [
        'Keep total net carbs strictly below 25-30g per day',
        'Add sea salt to your water throughout the morning',
        'Include healthy monounsaturated fats from avocados and extra virgin olive oil'
      ],
      donts: [
        'Do not consume hidden sugars in processed condiments or dressings',
        'Do not fear dietary fats—fat is your primary cellular fuel source on keto'
      ]
    }
  }
];

export const PRESET_DIET_CONCEPTS: DietConcept[] = [
  {
    id: 'macro-tracking',
    name: 'Macro Tracking (IIFYM)',
    tagline: 'Understand the 3 macronutrients that dictate 90% of your body composition',
    category: 'nutrition_concept',
    difficulty: 'Beginner',
    simpleExplanation: 'Everything you eat breaks down into Proteins (4 cal/g), Carbohydrates (4 cal/g), and Fats (9 cal/g). Hitting your personalized macro targets allows you to gain muscle or lose fat while enjoying food flexibility.',
    howItWorks: [
      'Protein: Rebuilds muscle fibers, stimulates protein synthesis, and maximizes satiety.',
      'Carbohydrates: Primary fuel for intense workouts, nervous system function, and glycogen storage.',
      'Fats: Essential for testosterone, thyroid, and cellular hormone production.'
    ],
    whoIsItFor: 'Anyone wanting precise body transformation without restrictive "forbidden food" lists.',
    whoShouldAvoid: 'Individuals with a history of disordered eating or food fixation stress.',
    sampleDay: 'Target: 2,000 kcal (160g Protein, 200g Carbs, 60g Fats). Adjust meals dynamically to hit these totals.',
    pros: [
      'No food is banned',
      '100% scientific predictability for weight change',
      'Teaches true portion awareness and nutritional literacy'
    ],
    cons: [
      'Requires a digital food scale for accurate measurement',
      'Can feel tedious during the first 1-2 weeks'
    ],
    commonMyths: [
      {
        myth: 'Eating carbs after 7 PM automatically turns into fat.',
        fact: 'Fat storage is determined by net 24-hour caloric balance, not the clock on the wall.'
      },
      {
        myth: 'You must eat every 2 hours to keep your metabolism fast.',
        fact: 'Total daily protein and calories matter infinitely more than meal frequency.'
      }
    ],
    foodSwaps: [
      {
        insteadOf: 'Standard 80/20 Ground Beef',
        chooseThis: '93/7 Lean Ground Beef or Ground Turkey',
        why: 'Saves 15g fat per serving while providing equal protein and zinc.'
      },
      {
        insteadOf: 'Full-fat Sour Cream',
        chooseThis: '0% Fat Plain Greek Yogurt',
        why: 'Same creamy texture with 5x more protein and zero saturated fat.'
      },
      {
        insteadOf: 'Granola with Added Sugar',
        chooseThis: 'Rolled Oats + Puffed Rice + Cinnamon',
        why: 'Cuts 18g of hidden corn syrup while keeping crunchy breakfast volume.'
      }
    ],
    audioScript: 'Macro tracking is the cornerstone of modern sports nutrition. By tracking proteins, carbs, and fats, you take complete control of fat loss or muscle gain without cutting out your favorite meals.'
  },
  {
    id: 'intermittent-fasting',
    name: 'Intermittent Fasting (16:8 Protocol)',
    tagline: 'Time-restricted feeding for effortless calorie control and insulin sensitivity',
    category: 'diet_type',
    difficulty: 'Beginner',
    simpleExplanation: 'You eat all your daily meals within an 8-hour window (e.g. 12:00 PM to 8:00 PM) and fast with water, black coffee, or unsweetened tea for the remaining 16 hours.',
    howItWorks: [
      'Fasting Window (16 hrs): Insulin levels plummet, allowing adipose fatty acids to be mobilized for cellular energy.',
      'Eating Window (8 hrs): Consume 2-3 nutrient-dense meals that satisfy your daily macro requirements.',
      'Autophagy: Cellular clean-up mechanisms are activated during extended fasting intervals.'
    ],
    whoIsItFor: 'Busy professionals, people who prefer eating larger satisfying meals rather than tiny snacks all day.',
    whoShouldAvoid: 'Underweight individuals, pregnant women, or athletes training multi-session days.',
    sampleDay: 'Fast from 8 PM to 12 PM next day (16 hrs). Meal 1 at 12 PM (650 kcal), Snack at 4 PM (350 kcal), Meal 2 at 7:30 PM (900 kcal).',
    pros: [
      'Simple to adhere to—no morning breakfast prep needed',
      'Improves insulin sensitivity and morning mental focus',
      'Makes caloric restriction feel much easier'
    ],
    cons: [
      'Can cause hunger pangs during the first 3-5 days',
      'Harder to hit 200g+ protein in only 2 meals for heavy bodybuilders'
    ],
    commonMyths: [
      {
        myth: 'Skipping breakfast destroys your metabolism.',
        fact: 'Controlled trials show 16:8 fasting maintains resting metabolic rate just like continuous calorie restriction.'
      },
      {
        myth: 'Your body enters "starvation mode" after 14 hours of fasting.',
        fact: 'True starvation mode only happens after multi-day involuntary nutrient deprivation.'
      }
    ],
    foodSwaps: [
      {
        insteadOf: 'Morning Latte with 25g Sugar',
        chooseThis: 'Black Coffee or Green Tea with Cinnamon',
        why: 'Zero calories, preserves fasted state, and blunts appetite via caffeine.'
      }
    ],
    audioScript: 'Intermittent fasting simplifies your daily routine. By delaying your first meal until noon, you can enjoy bigger, more satisfying lunches and dinners while effortlessly remaining in a fat-burning deficit.'
  },
  {
    id: 'calorie-deficit-explained',
    name: 'Calorie Deficit & Energy Balance',
    tagline: 'The First Law of Thermodynamics applied to sustainable fat loss',
    category: 'nutrition_concept',
    difficulty: 'Beginner',
    simpleExplanation: 'A calorie deficit occurs when you consume fewer calories than your Total Daily Energy Expenditure (TDEE). A safe, sustainable deficit of 300 to 500 kcal per day leads to 0.5 to 1 lb of pure fat loss per week.',
    howItWorks: [
      'TDEE = BMR (Basal Metabolic Rate) + NEAT (Daily Movement) + EAT (Exercise) + TEF (Digestion).',
      'When intake is lower than TDEE, the body draws the remaining energy deficit from stored triglycerides.'
    ],
    whoIsItFor: 'Anyone wanting to lose body fat sustainably without rebound weight regain.',
    whoShouldAvoid: 'None; it is the universal physiological driver of all fat loss diets.',
    sampleDay: 'TDEE is 2,400 kcal. Daily Target is 1,900 kcal (500 kcal deficit). Result: steady 1 lb fat loss per week.',
    pros: [
      '100% scientifically backed',
      'Allows sustainable pace without chronic hormonal crash',
      'Preserves muscle when combined with resistance training'
    ],
    cons: [
      'Requires honest tracking of cooking oils, sauces, and beverages'
    ],
    commonMyths: [
      {
        myth: 'You can out-train a bad diet with 2 hours of cardio.',
        fact: 'A single donut takes 4 minutes to eat (350 kcal) and 45 minutes of intense running to burn off.'
      }
    ],
    foodSwaps: [
      {
        insteadOf: 'Pouring Olive Oil from Bottle (300 kcal)',
        chooseThis: '1-Second Olive Oil Spray (15 kcal)',
        why: 'Instantly saves 285 empty liquid calories without sacrificing non-stick cooking.'
      },
      {
        insteadOf: 'Standard Soda Can (150 kcal)',
        chooseThis: 'Sparkling Lemon Water or Zero-Cal Soda',
        why: 'Eliminates 38 grams of refined high fructose corn syrup.'
      }
    ],
    audioScript: 'Energy balance is the ultimate law of fat loss. A modest 400-calorie deficit combined with high protein and strength training guarantees fat loss while keeping your metabolism resilient.'
  },
  {
    id: 'creatine-monohydrate',
    name: 'Creatine Monohydrate Decoded',
    tagline: 'The most research-proven natural strength and cognitive supplement in human history',
    category: 'supplement',
    difficulty: 'Beginner',
    simpleExplanation: 'Creatine saturates intramuscular phosphocreatine stores, which rapidly regenerates ATP (cellular energy) during high-intensity lifts, boosting strength by 5-15% and drawing intracellular water for fuller muscle bellies.',
    howItWorks: [
      'Phosphocreatine donates a phosphate group to ADP to synthesize new ATP during heavy 1-8 rep lifting sets.',
      'Increases cellular hydration inside muscle fibers, signaling protein synthesis pathways.'
    ],
    whoIsItFor: 'Strength athletes, gym goers, sprinters, vegetarians, and anyone seeking cognitive and power improvements.',
    whoShouldAvoid: 'Individuals with pre-existing diagnosed chronic kidney disease (consult physician).',
    sampleDay: 'Take 5 grams of pure Creapure Creatine Monohydrate with water or a post-workout shake every single day.',
    pros: [
      'Extremely safe with over 700 peer-reviewed clinical trials',
      'Increases power output, rep stamina, and muscle volume',
      'Inexpensive and odorless'
    ],
    cons: [
      'Causes 1-3 lbs of initial intramuscular water weight gain (which is beneficial for muscle performance)'
    ],
    commonMyths: [
      {
        myth: 'Creatine causes hair loss or kidney failure.',
        fact: 'Decades of longitudinal clinical research show zero causal link between creatine monohydrate and hair loss or organ damage in healthy individuals.'
      },
      {
        myth: 'You must do a high-dose loading phase.',
        fact: 'Taking a steady 5g daily reaches full muscle saturation in 3-4 weeks with zero digestive discomfort.'
      }
    ],
    foodSwaps: [
      {
        insteadOf: 'Overpriced Fancy Buffered Creatine / HCL',
        chooseThis: '100% Pure Creatine Monohydrate (200 mesh micronized)',
        why: 'Monohydrate is the gold-standard form used in 99% of all positive clinical studies and costs 70% less.'
      }
    ],
    audioScript: 'Creatine monohydrate is nature\'s power booster. Just 5 grams a day saturates your muscles with phosphocreatine, helping you push out 2 extra heavy reps and recover faster.'
  }
];

export const PRESET_WORKOUT_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'full-body-shred-hiit',
    title: 'Full-Body Shred & Metabolic Blast',
    tagline: 'High-energy fat incineration with compound bodyweight & dumbbell mechanics',
    category: 'HIIT / Cardio',
    durationMinutes: 25,
    caloriesBurnedEstimate: 310,
    level: 'Intermediate',
    equipmentRequired: ['Pair of Dumbbells (or Bodyweight)', 'Exercise Mat'],
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    description: 'A dynamic circuit designed to spike your heart rate, torch subcutaneous fat, and engage upper, lower, and core muscular groups in under 30 minutes.',
    warmupNotes: [
      '60 seconds Jumping Jacks or Arm Circles',
      '60 seconds Hip Openers & Deep Bodyweight Squats',
      '30 seconds Inchworms into World\'s Greatest Stretch'
    ],
    cooldownNotes: [
      '60 seconds Child\'s Pose breathing deep diaphragmatic breaths',
      '45 seconds Standing Quad Stretch (each leg)',
      '45 seconds Cross-Body Shoulder & Tricep Stretch'
    ],
    exercises: [
      {
        id: 'ex1',
        name: 'Goblet Squat to Overhead Press (Thruster)',
        category: 'hiit',
        targetMuscles: ['Quadriceps', 'Glutes', 'Deltoids', 'Core'],
        secondaryMuscles: ['Triceps', 'Upper Back'],
        equipment: '1 or 2 Dumbbells',
        difficulty: 'Intermediate',
        sets: 4,
        repsOrDuration: '12 reps',
        durationSeconds: 45,
        restSeconds: 30,
        tempo: '2-0-1-0',
        voiceGuidanceNotes: 'Keep your chest tall as you descend. Drive aggressively through your heels and transfer the upward momentum straight into a clean overhead press.',
        steps: [
          {
            stepNumber: 1,
            title: 'Setup & Stance',
            instruction: 'Stand with feet shoulder-width apart, toes flared slightly out at 15 degrees. Hold a dumbbell vertically against your chest with both hands.',
            formCue: 'Elbows tucked tight, core braced like you are about to take a punch.',
            commonMistake: 'Rounding the lower back or letting elbows flare wide.',
            breathingCue: 'Inhale deep into your belly as you prepare to squat.'
          },
          {
            stepNumber: 2,
            title: 'Controlled Descent',
            instruction: 'Hinge at the hips and push knees out over your middle toes until thighs are at least parallel to the floor.',
            formCue: 'Weight centered over midfoot and heels, torso upright.',
            commonMistake: 'Knees caving inward or heels lifting off the floor.',
            breathingCue: 'Hold your breath pressure momentarily at the bottom.'
          },
          {
            stepNumber: 3,
            title: 'Explosive Drive & Press',
            instruction: 'Drive through the floor explosively. As you reach full hip extension, press the dumbbell straight overhead to lockout.',
            formCue: 'Biceps finish inline with your ears at the top.',
            commonMistake: 'Arching the lower back excessively during the press.',
            breathingCue: 'Exhale forcefully at the top of the press.'
          }
        ]
      },
      {
        id: 'ex2',
        name: 'Renegade Rows to Push-Up',
        category: 'strength',
        targetMuscles: ['Latissimus Dorsi', 'Pectorals', 'Core / Obliques'],
        secondaryMuscles: ['Biceps', 'Triceps', 'Shoulders'],
        equipment: 'Pair of Hex Dumbbells',
        difficulty: 'Intermediate',
        sets: 3,
        repsOrDuration: '10 reps (5 rows per side + push-up)',
        durationSeconds: 50,
        restSeconds: 35,
        tempo: '2-1-1-0',
        voiceGuidanceNotes: 'Fight the urge to let your hips twist during the row. Squeeze your glutes and pull the dumbbell right toward your hip crease.',
        steps: [
          {
            stepNumber: 1,
            title: 'Plank Foundation',
            instruction: 'Assume a high plank position with hands gripping the dumbbell handles directly under your shoulders. Widen feet slightly for stability.',
            formCue: 'Create a straight line from crown of head to heels.',
            commonMistake: 'Sagging lower back or hiking hips up in a tent shape.',
            breathingCue: 'Inhale steady rhythmic breaths.'
          },
          {
            stepNumber: 2,
            title: 'Single-Arm Row',
            instruction: 'Row one dumbbell up toward your ribcage, driving elbow past your torso while resisting hip rotation.',
            formCue: 'Pull with your back muscles, not just your wrist.',
            commonMistake: 'Swinging the torso side to side.',
            breathingCue: 'Exhale on the pull, inhale as you lower the weight.'
          },
          {
            stepNumber: 3,
            title: 'Full Chest Push-Up',
            instruction: 'After rowing both sides, lower your chest between the dumbbells until elbows hit 90 degrees, then press back up.',
            formCue: 'Keep shoulders packed away from your ears.',
            commonMistake: 'Flaring elbows out at 90 degrees like a T.',
            breathingCue: 'Exhale as you press the ground away.'
          }
        ]
      },
      {
        id: 'ex3',
        name: 'Mountain Climbers to Plank Jacks',
        category: 'cardio',
        targetMuscles: ['Rectus Abdominis', 'Hip Flexors', 'Shoulders'],
        secondaryMuscles: ['Calves', 'Quadriceps'],
        equipment: 'Bodyweight',
        difficulty: 'Beginner',
        sets: 3,
        repsOrDuration: '40 seconds continuous',
        durationSeconds: 40,
        restSeconds: 25,
        voiceGuidanceNotes: 'Keep your hips low and shoulders right over your wrists. Fast, explosive knees followed by rhythmic plank jacks.',
        steps: [
          {
            stepNumber: 1,
            title: 'Knee Drives',
            instruction: 'In a solid high plank, drive knees alternately toward your chest in a rapid running motion for 20 seconds.',
            formCue: 'Light on the balls of your feet, core locked tight.',
            commonMistake: 'Bouncing your hips high in the air.',
            breathingCue: 'Breathe rhythmically in through nose, out through mouth.'
          },
          {
            stepNumber: 2,
            title: 'Plank Jacks Transition',
            instruction: 'Without resting, jump both feet wide and back together like a horizontal jumping jack for the remaining 20 seconds.',
            formCue: 'Maintain steady upper body tension without swaying.',
            commonMistake: 'Letting your head drop down.',
            breathingCue: 'Keep quick, crisp exhalations.'
          }
        ]
      },
      {
        id: 'ex4',
        name: 'Dumbbell Romanian Deadlift to Shrug',
        category: 'strength',
        targetMuscles: ['Hamstrings', 'Glutes', 'Lower Back', 'Traps'],
        secondaryMuscles: ['Forearms', 'Upper Back'],
        equipment: 'Pair of Dumbbells',
        difficulty: 'Intermediate',
        sets: 3,
        repsOrDuration: '12 reps',
        durationSeconds: 45,
        restSeconds: 40,
        tempo: '3-1-1-0',
        voiceGuidanceNotes: 'Hinge back as if closing a car door with your glutes. Feel the deep stretch in your hamstrings, then squeeze glutes hard at the top.',
        steps: [
          {
            stepNumber: 1,
            title: 'The Posterior Hinge',
            instruction: 'Hold dumbbells in front of thighs. Unlock knees slightly, then push hips backwards as dumbbells trace down along your shins.',
            formCue: 'Neutral spine, shoulder blades pulled down into back pockets.',
            commonMistake: 'Squatting with bent knees rather than hinging hips back.',
            breathingCue: 'Inhale on the slow 3-second descent.'
          },
          {
            stepNumber: 2,
            title: 'Hamstring Contraction & Shrug',
            instruction: 'Once you feel maximum hamstring tension below knees, drive hips forward to stand and finish with a strong shoulder shrug.',
            formCue: 'Lock out glutes firmly without hyperextending lower spine.',
            commonMistake: 'Leaning backward at the top.',
            breathingCue: 'Exhale forcefully as you reach full vertical stance.'
          }
        ]
      }
    ]
  },
  {
    id: 'upper-body-power-pump',
    title: 'Upper-Body Hypertrophy & Posture Sculpt',
    tagline: 'Chest, back, shoulder cap definition with injury-preventative posture alignment',
    category: 'Upper Body',
    durationMinutes: 30,
    caloriesBurnedEstimate: 260,
    level: 'Intermediate',
    equipmentRequired: ['Pair of Dumbbells', 'Bench or Floor Mat'],
    imageUrl: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
    description: 'A dedicated push-pull workout sculpting defined deltoids, a wider back V-taper, and reinforced rotator cuff stabilizers.',
    warmupNotes: [
      'Band pull-aparts or Doorway chest stretches (60s)',
      'Scapular push-ups & Arm rotations (60s)'
    ],
    cooldownNotes: [
      'Chest doorway stretch (45s each arm)',
      'Lat stretch hanging or on wall (60s)'
    ],
    exercises: [
      {
        id: 'ub1',
        name: 'Dumbbell Floor Press (or Bench Press)',
        category: 'strength',
        targetMuscles: ['Pectoralis Major', 'Anterior Deltoids', 'Triceps'],
        secondaryMuscles: ['Serratus Anterior'],
        equipment: 'Pair of Dumbbells',
        difficulty: 'Beginner',
        sets: 4,
        repsOrDuration: '10-12 reps',
        durationSeconds: 45,
        restSeconds: 45,
        tempo: '3-0-1-0',
        voiceGuidanceNotes: 'Tuck elbows at a 45-degree angle. Press up and slightly inward over your mid-chest while keeping your shoulder blades pinned.',
        steps: [
          {
            stepNumber: 1,
            title: 'Positioning & Scapular Retraction',
            instruction: 'Lie flat on your back, knees bent, feet flat on the floor. Hold dumbbells with arms extended over chest.',
            formCue: 'Pinch shoulder blades together beneath you like holding a pencil.',
            commonMistake: 'Shoulders rolling forward off the floor.',
            breathingCue: 'Inhale deep before lowering.'
          },
          {
            stepNumber: 2,
            title: 'Controlled Lowering',
            instruction: 'Lower dumbbells with a 3-second tempo until upper arms gently touch the floor at roughly a 45-degree angle to your ribs.',
            formCue: 'Forearms remain perpendicular to the ground.',
            commonMistake: 'Letting dumbbells slam onto the floor.',
            breathingCue: 'Maintain tight abdominal brace.'
          },
          {
            stepNumber: 3,
            title: 'Squeeze & Press',
            instruction: 'Drive dumbbells straight up over your chest until arms are extended without locking elbows harshly.',
            formCue: 'Focus on squeezing your chest muscles together.',
            commonMistake: 'Banging the dumbbells together at the top.',
            breathingCue: 'Exhale through the sticking point.'
          }
        ]
      },
      {
        id: 'ub2',
        name: 'Bent-Over Dumbbell Rows (Neutral Grip)',
        category: 'strength',
        targetMuscles: ['Latissimus Dorsi', 'Rhomboids', 'Rear Deltoids'],
        secondaryMuscles: ['Biceps', 'Erector Spinae'],
        equipment: 'Pair of Dumbbells',
        difficulty: 'Intermediate',
        sets: 4,
        repsOrDuration: '12 reps',
        durationSeconds: 45,
        restSeconds: 45,
        tempo: '2-1-1-0',
        voiceGuidanceNotes: 'Keep your torso angled at 45 degrees. Pull elbows back toward your pockets, pausing for 1 full second at peak contraction.',
        steps: [
          {
            stepNumber: 1,
            title: 'Hinge Setup',
            instruction: 'Stand feet hip-width, hinge hips back 45 degrees, dumbbells hanging naturally below shoulders with palms facing each other.',
            formCue: 'Flat back, neck neutral, eyes gazing 4 feet in front on floor.',
            commonMistake: 'Rounding the upper back or looking straight up.',
            breathingCue: 'Deep belly breath.'
          },
          {
            stepNumber: 2,
            title: 'Row to Hips',
            instruction: 'Drive elbows back and up along your ribs, pulling dumbbells toward your hip bones.',
            formCue: 'Squeeze shoulder blades together firmly at the top for 1 second.',
            commonMistake: 'Pulling straight up into your armpits.',
            breathingCue: 'Exhale on the pull, inhale on controlled release.'
          }
        ]
      },
      {
        id: 'ub3',
        name: 'Lateral Raises with Controlled Negative',
        category: 'strength',
        targetMuscles: ['Lateral Deltoids'],
        secondaryMuscles: ['Traps'],
        equipment: 'Light Dumbbells',
        difficulty: 'Beginner',
        sets: 3,
        repsOrDuration: '15 reps',
        durationSeconds: 45,
        restSeconds: 30,
        tempo: '2-0-1-0',
        voiceGuidanceNotes: 'Lead with your elbows, not your hands. Imagine pouring out two pitchers of water at the top for round 3D shoulder caps.',
        steps: [
          {
            stepNumber: 1,
            title: 'Stance & Slight Forward Lean',
            instruction: 'Stand upright with a micro-bend in elbows, dumbbells at sides. Lean forward just 5 degrees.',
            formCue: 'Core tight, glutes engaged to prevent swinging momentum.',
            commonMistake: 'Using leg drive or body momentum to swing weights up.',
            breathingCue: 'Inhale before starting the raise.'
          },
          {
            stepNumber: 2,
            title: 'Lift to Shoulder Height',
            instruction: 'Raise arms out to sides until elbows reach shoulder height. Control the descent for 2 full seconds.',
            formCue: 'Keep pinkies slightly higher than thumbs.',
            commonMistake: 'Shrugging traps up to your ears.',
            breathingCue: 'Exhale smoothly on the way up.'
          }
        ]
      }
    ]
  }
];
