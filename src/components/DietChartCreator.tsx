import React, { useState } from 'react';
import { 
  Utensils, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Check, 
  Plus, 
  Download, 
  Printer, 
  Flame, 
  Droplet, 
  Clock, 
  RefreshCw,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { DietPlan, MealSlot } from '../types';
import { PRESET_DIET_PLANS } from '../data/presetData';
import { fitnessAI } from '../services/geminiService';
import { speechService } from '../services/speechService';
import { audioFX } from '../services/audioService';

interface DietChartCreatorProps {
  currentPlan: DietPlan;
  setCurrentPlan: (plan: DietPlan) => void;
  isSpeaking: boolean;
}

export const DietChartCreator: React.FC<DietChartCreatorProps> = ({
  currentPlan,
  setCurrentPlan,
  isSpeaking
}) => {
  const [goal, setGoal] = useState<'fat_loss' | 'muscle_gain' | 'maintenance'>('fat_loss');
  const [dietType, setDietType] = useState<string>('high_protein');
  const [targetCalories, setTargetCalories] = useState<number>(2100);
  const [mealsPerDay, setMealsPerDay] = useState<number>(4);
  const [allergies, setAllergies] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [expandedMeal, setExpandedMeal] = useState<string | null>('m1');
  const [checkedGrocery, setCheckedGrocery] = useState<Record<string, boolean>>({});

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsGenerating(true);
    audioFX.playClick();

    try {
      const plan = await fitnessAI.generateDietChart({
        calories: Number(targetCalories),
        goal: goal === 'fat_loss' ? 'Fat Loss & Muscle Retention' : goal === 'muscle_gain' ? 'Lean Muscle Mass Hypertrophy' : 'Energy & Maintenance',
        dietPreference: dietType,
        allergiesOrDislikes: allergies,
        mealsPerDay: mealsPerDay
      });

      setCurrentPlan(plan);
      audioFX.playSetComplete();

      // Read audio coach note
      if (plan.coachVoiceNotes) {
        speechService.speak(`Diet chart generated for ${plan.targetCalories} calories. ${plan.coachVoiceNotes}`);
      }
    } catch (err) {
      console.warn('Diet generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectPreset = (preset: DietPlan) => {
    audioFX.playClick();
    setCurrentPlan(preset);
    setTargetCalories(preset.targetCalories);
    setDietType(preset.dietType);
  };

  const handleVoiceReadout = () => {
    audioFX.playClick();
    if (isSpeaking) {
      speechService.stopSpeaking();
    } else {
      const mealSummary = currentPlan.meals.map(m => 
        `${m.name}: ${m.items.map(i => `${i.portion} ${i.name}`).join(', ')}`
      ).join('. ');

      const fullScript = `Here is your ${currentPlan.title}. Daily goal is ${currentPlan.targetCalories} calories with ${currentPlan.macros.protein} grams of protein, ${currentPlan.macros.carbs} grams of carbs, and ${currentPlan.macros.fats} grams of fat. ${mealSummary}. Don't forget to drink ${currentPlan.hydrationLiters} liters of water.`;
      
      speechService.speak(fullScript);
    }
  };

  const toggleGroceryItem = (item: string) => {
    audioFX.playClick();
    setCheckedGrocery(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const handlePrint = () => {
    audioFX.playClick();
    window.print();
  };

  // Macro math percentages
  const proteinCals = currentPlan.macros.protein * 4;
  const carbsCals = currentPlan.macros.carbs * 4;
  const fatsCals = currentPlan.macros.fats * 9;
  const totalCalculated = proteinCals + carbsCals + fatsCals || 1;
  const proteinPercent = Math.round((proteinCals / totalCalculated) * 100);
  const carbsPercent = Math.round((carbsCals / totalCalculated) * 100);
  const fatsPercent = Math.round((fatsCals / totalCalculated) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-xs font-bold mb-2">
            <Utensils className="w-3.5 h-3.5" />
            <span>MACRO PRECISION DIET ENGINE</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Personalized <span className="text-yellow-400">Diet Charts</span>
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Voice-guided meal schedules with exact grams, macronutrient splits, and instant grocery checklists.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleVoiceReadout}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
              isSpeaking
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/20 animate-pulse'
                : 'bg-zinc-900 hover:bg-zinc-800 border border-yellow-400/40 text-yellow-400'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{isSpeaking ? 'Stop Audio' : 'Listen to Diet Plan'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs font-medium transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Chart</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Generator Form & Presets (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Custom Diet Builder Form */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <h3 className="text-base font-bold text-white">Create Custom Plan</h3>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4">
              
              {/* Primary Goal */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Fitness Goal
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'fat_loss', label: 'Fat Loss' },
                    { id: 'muscle_gain', label: 'Muscle Gain' },
                    { id: 'maintenance', label: 'Maintain' }
                  ].map(g => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id as any)}
                      className={`py-2 px-2 rounded-xl text-xs font-bold transition-colors ${
                        goal === g.id
                          ? 'bg-yellow-400 text-black'
                          : 'bg-zinc-800/80 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Calories Slider */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-300">Daily Calorie Target</span>
                  <span className="text-yellow-400 font-extrabold">{targetCalories} kcal</span>
                </div>
                <input
                  type="range"
                  min={1200}
                  max={4000}
                  step={50}
                  value={targetCalories}
                  onChange={(e) => setTargetCalories(Number(e.target.value))}
                  className="w-full accent-yellow-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 mt-1">
                  <span>1,200 (Cut)</span>
                  <span>2,400 (Moderate)</span>
                  <span>4,000 (Bulk)</span>
                </div>
              </div>

              {/* Diet Protocol / Type */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Diet Preference
                </label>
                <select
                  value={dietType}
                  onChange={(e) => setDietType(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-yellow-400"
                >
                  <option value="high_protein">High-Protein Balanced</option>
                  <option value="keto">Ketogenic (Ultra Low Carb)</option>
                  <option value="mediterranean">Mediterranean Heart-Healthy</option>
                  <option value="vegetarian">High-Protein Vegetarian</option>
                  <option value="vegan">Plant-Based / Vegan Athlete</option>
                  <option value="intermittent_fasting">Intermittent Fasting (16:8)</option>
                </select>
              </div>

              {/* Number of Meals */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Meals Per Day
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[3, 4, 5, 6].map(num => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setMealsPerDay(num)}
                      className={`py-1.5 rounded-xl text-xs font-bold transition-colors ${
                        mealsPerDay === num
                          ? 'bg-yellow-400 text-black'
                          : 'bg-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      {num} Meals
                    </button>
                  ))}
                </div>
              </div>

              {/* Allergies / Excluded foods */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                  Allergies / Foods to Avoid (Optional)
                </label>
                <input
                  type="text"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  placeholder="e.g. Dairy, peanuts, shellfish, gluten..."
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-yellow-400"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full py-3 rounded-2xl bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-extrabold text-xs tracking-wide uppercase transition-all shadow-md shadow-yellow-400/20 flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Calculating Macros & Meals...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Diet Chart</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Presets */}
          <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Curated Meal Presets
            </h4>
            <div className="space-y-2">
              {PRESET_DIET_PLANS.map(p => (
                <div
                  key={p.id}
                  onClick={() => handleSelectPreset(p)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                    currentPlan.id === p.id
                      ? 'bg-zinc-800/90 border-yellow-400 text-white'
                      : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs">{p.title}</span>
                    <span className="text-[10px] font-bold text-yellow-400">{p.targetCalories} kcal</span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-zinc-500 mt-1">
                    <span>P: {p.macros.protein}g</span>
                    <span>C: {p.macros.carbs}g</span>
                    <span>F: {p.macros.fats}g</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Complete Diet Chart View (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Macro Summary Card */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            
            {/* Header with Title & Calories */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-800">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-yellow-400/10 text-yellow-400 text-[10px] font-extrabold uppercase tracking-wider">
                  Active Diet Chart
                </span>
                <h3 className="text-2xl font-black text-white mt-1">
                  {currentPlan.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                  {currentPlan.summary}
                </p>
              </div>

              {/* Total Daily Calorie Badge */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-yellow-400/30 text-center sm:text-right shrink-0">
                <div className="text-2xl font-black text-yellow-400">{currentPlan.targetCalories}</div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Total Kcal / Day</div>
              </div>
            </div>

            {/* Macro Breakdown Visualizer */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              
              {/* Protein */}
              <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                  <span>Protein</span>
                  <span className="text-yellow-400 font-bold">{proteinPercent}%</span>
                </div>
                <div className="text-xl font-black text-white mb-2">{currentPlan.macros.protein}g</div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${proteinPercent}%` }} />
                </div>
                <div className="text-[10px] text-zinc-500 mt-1.5">{currentPlan.macros.protein * 4} kcal</div>
              </div>

              {/* Carbs */}
              <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                  <span>Carbs</span>
                  <span className="text-amber-400 font-bold">{carbsPercent}%</span>
                </div>
                <div className="text-xl font-black text-white mb-2">{currentPlan.macros.carbs}g</div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: `${carbsPercent}%` }} />
                </div>
                <div className="text-[10px] text-zinc-500 mt-1.5">{currentPlan.macros.carbs * 4} kcal</div>
              </div>

              {/* Fats */}
              <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                  <span>Fats</span>
                  <span className="text-orange-400 font-bold">{fatsPercent}%</span>
                </div>
                <div className="text-xl font-black text-white mb-2">{currentPlan.macros.fats}g</div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-400 rounded-full" style={{ width: `${fatsPercent}%` }} />
                </div>
                <div className="text-[10px] text-zinc-500 mt-1.5">{currentPlan.macros.fats * 9} kcal</div>
              </div>

              {/* Hydration */}
              <div className="p-4 rounded-2xl bg-zinc-950/70 border border-zinc-800">
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-1">
                  <span className="flex items-center gap-1">
                    <Droplet className="w-3 h-3 text-cyan-400" />
                    <span>Water</span>
                  </span>
                  <span className="text-cyan-400 font-bold">Daily</span>
                </div>
                <div className="text-xl font-black text-white mb-2">{currentPlan.hydrationLiters} L</div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full w-3/4" />
                </div>
                <div className="text-[10px] text-zinc-500 mt-1.5">~8-10 glasses</div>
              </div>

            </div>

            {/* Coach Voice Notes Callout */}
            {currentPlan.coachVoiceNotes && (
              <div className="p-4 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-yellow-400 text-black font-black flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-yellow-400 uppercase tracking-wider">Coach Voice Note</div>
                  <p className="text-xs text-zinc-300 mt-0.5 leading-relaxed">{currentPlan.coachVoiceNotes}</p>
                </div>
              </div>
            )}

          </div>

          {/* Detailed Meal Slots Accordion */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
              Daily Meal Schedule ({currentPlan.meals.length} Meals)
            </h4>

            {currentPlan.meals.map((meal: MealSlot) => {
              const isExpanded = expandedMeal === meal.id;
              const mealTotalProtein = meal.items.reduce((acc, i) => acc + i.protein, 0);
              const mealTotalCalories = meal.items.reduce((acc, i) => acc + i.calories, 0);

              return (
                <div
                  key={meal.id}
                  className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden transition-all shadow-md"
                >
                  {/* Meal Slot Header */}
                  <div
                    onClick={() => {
                      audioFX.playClick();
                      setExpandedMeal(isExpanded ? null : meal.id);
                    }}
                    className="p-5 flex items-center justify-between cursor-pointer hover:bg-zinc-800/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-yellow-400 font-bold text-xs">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h5 className="text-sm font-bold text-white">{meal.name}</h5>
                          {meal.timeSuggestion && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-medium">
                              {meal.timeSuggestion}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {meal.items.length} items • {mealTotalCalories} kcal • {mealTotalProtein}g protein
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          audioFX.playClick();
                          speechService.speak(`${meal.name}. Includes: ${meal.items.map(i => `${i.portion} ${i.name}`).join(', ')}`);
                        }}
                        className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-yellow-400 transition-colors"
                        title="Listen to this meal"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>

                      {isExpanded ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                    </div>
                  </div>

                  {/* Meal Slot Expanded Details */}
                  {isExpanded && (
                    <div className="p-5 pt-0 border-t border-zinc-800/60 bg-zinc-950/40 space-y-4">
                      
                      {meal.tips && (
                        <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 italic">
                          💡 <span className="font-semibold text-zinc-300">Prep Tip:</span> {meal.tips}
                        </div>
                      )}

                      {/* Items */}
                      <div className="space-y-3">
                        {meal.items.map((item) => (
                          <div
                            key={item.id}
                            className="p-4 rounded-xl bg-zinc-900 border border-zinc-800/80"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                              <div>
                                <span className="text-xs font-bold text-white">{item.name}</span>
                                <div className="text-xs text-yellow-400 font-medium">{item.portion}</div>
                              </div>

                              <div className="flex items-center gap-3 text-xs bg-zinc-950 px-3 py-1.5 rounded-lg border border-zinc-800 shrink-0">
                                <span className="font-bold text-white">{item.calories} kcal</span>
                                <span className="text-zinc-600">|</span>
                                <span className="text-yellow-400">P: {item.protein}g</span>
                                <span className="text-amber-400">C: {item.carbs}g</span>
                                <span className="text-orange-400">F: {item.fats}g</span>
                              </div>
                            </div>

                            {/* Ingredients */}
                            {item.ingredients && item.ingredients.length > 0 && (
                              <div className="text-xs text-zinc-400 mb-2">
                                <span className="font-semibold text-zinc-300">Ingredients:</span> {item.ingredients.join(', ')}
                              </div>
                            )}

                            {/* Instructions */}
                            {item.instructions && (
                              <div className="text-xs text-zinc-400 mb-2">
                                <span className="font-semibold text-zinc-300">Preparation:</span> {item.instructions}
                              </div>
                            )}

                            {/* Swap option */}
                            {item.swapOption && (
                              <div className="text-[11px] text-yellow-400/90 bg-yellow-400/5 px-2.5 py-1.5 rounded-lg border border-yellow-400/10">
                                🔄 <span className="font-semibold">Alternative Swap:</span> {item.swapOption}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Grocery Checklist & Do's/Don'ts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Interactive Grocery List */}
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-yellow-400" />
                  <h4 className="text-sm font-bold text-white">Smart Grocery List</h4>
                </div>
                <span className="text-[11px] text-zinc-400">
                  {Object.values(checkedGrocery).filter(Boolean).length} / {currentPlan.groceryList.length} checked
                </span>
              </div>

              <div className="space-y-2">
                {currentPlan.groceryList.map((item, idx) => {
                  const isChecked = !!checkedGrocery[item];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleGroceryItem(item)}
                      className={`p-2.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-colors text-xs ${
                        isChecked
                          ? 'bg-zinc-950 border-zinc-800 text-zinc-500 line-through'
                          : 'bg-zinc-800/60 border-zinc-700/60 text-zinc-200 hover:border-yellow-400/30'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                        isChecked ? 'bg-yellow-400 border-yellow-400 text-black' : 'border-zinc-600'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span>{item}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dos & Don'ts Checklist */}
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
              
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Protocol Do's</span>
                </div>
                <ul className="space-y-2">
                  {currentPlan.dosAndDonts.dos.map((d, i) => (
                    <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-zinc-800">
                <div className="flex items-center gap-2 text-xs font-bold text-red-400 mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>Protocol Don'ts</span>
                </div>
                <ul className="space-y-2">
                  {currentPlan.dosAndDonts.donts.map((d, i) => (
                    <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-red-400 font-bold">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
