import React, { useState, useEffect, useRef } from 'react';
import { 
  Dumbbell, 
  Play, 
  Pause, 
  SkipForward, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Flame, 
  Clock, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Wind, 
  Zap,
  RefreshCw,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WorkoutRoutine, Exercise, ExerciseStep } from '../types';
import { PRESET_WORKOUT_ROUTINES } from '../data/presetData';
import { fitnessAI } from '../services/geminiService';
import { speechService } from '../services/speechService';
import { audioFX } from '../services/audioService';

interface WorkoutCoachProps {
  currentRoutine: WorkoutRoutine;
  setCurrentRoutine: (routine: WorkoutRoutine) => void;
  isSpeaking: boolean;
}

export const WorkoutCoach: React.FC<WorkoutCoachProps> = ({
  currentRoutine,
  setCurrentRoutine,
  isSpeaking
}) => {
  // Workout Player State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentExerciseIdx, setCurrentExerciseIdx] = useState<number>(0);
  const [currentSet, setCurrentSet] = useState<number>(1);
  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isResting, setIsResting] = useState<boolean>(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(45);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  // Custom AI Generator State
  const [focusArea, setFocusArea] = useState<string>('Full Body');
  const [durationMinutes, setDurationMinutes] = useState<number>(20);
  const [equipment, setEquipment] = useState<string>('Dumbbells');
  const [level, setLevel] = useState<string>('Intermediate');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const timerRef = useRef<any>(null);

  const currentExercise: Exercise = currentRoutine.exercises[currentExerciseIdx] || currentRoutine.exercises[0];
  const currentStep: ExerciseStep = currentExercise?.steps[currentStepIdx] || currentExercise?.steps[0];

  // Timer Tick Effect
  useEffect(() => {
    if (isPlaying && !isCompleted) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 4 && prev > 1) {
            audioFX.playCountdownBeep(false);
          } else if (prev === 1) {
            audioFX.playCountdownBeep(true);
          }

          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, isResting, currentExerciseIdx, currentSet, isCompleted]);

  const handleTimerComplete = () => {
    if (!isResting) {
      // Completed set -> enter rest
      audioFX.playSetComplete();
      setIsResting(true);
      setSecondsRemaining(currentExercise.restSeconds || 30);
      speechService.speak(`Set ${currentSet} complete. Rest for ${currentExercise.restSeconds || 30} seconds.`);
    } else {
      // Completed rest -> next set or next exercise
      setIsResting(false);
      if (currentSet < currentExercise.sets) {
        const nextSet = currentSet + 1;
        setCurrentSet(nextSet);
        setSecondsRemaining(currentExercise.durationSeconds || 45);
        speechService.speak(`Rest complete. Begin Set ${nextSet} of ${currentExercise.name}.`);
      } else {
        // Move to next exercise
        if (currentExerciseIdx < currentRoutine.exercises.length - 1) {
          const nextIdx = currentExerciseIdx + 1;
          setCurrentExerciseIdx(nextIdx);
          setCurrentSet(1);
          setCurrentStepIdx(0);
          setSecondsRemaining(currentRoutine.exercises[nextIdx].durationSeconds || 45);
          speechService.speak(`Next exercise is ${currentRoutine.exercises[nextIdx].name}. Let's get into position.`);
        } else {
          // Workout finished!
          handleFinishWorkout();
        }
      }
    }
  };

  const handleStartWorkout = () => {
    audioFX.playClick();
    setIsPlaying(true);
    setIsCompleted(false);
    setSecondsRemaining(currentExercise.durationSeconds || 45);
    speechService.speak(`Starting ${currentRoutine.title}. First exercise: ${currentExercise.name}. ${currentExercise.voiceGuidanceNotes}`);
  };

  const handlePauseWorkout = () => {
    audioFX.playClick();
    setIsPlaying(!isPlaying);
  };

  const handleNextExercise = () => {
    audioFX.playClick();
    if (currentExerciseIdx < currentRoutine.exercises.length - 1) {
      const nextIdx = currentExerciseIdx + 1;
      setCurrentExerciseIdx(nextIdx);
      setCurrentSet(1);
      setCurrentStepIdx(0);
      setIsResting(false);
      setSecondsRemaining(currentRoutine.exercises[nextIdx].durationSeconds || 45);
      speechService.speak(`Switched to ${currentRoutine.exercises[nextIdx].name}. ${currentRoutine.exercises[nextIdx].voiceGuidanceNotes}`);
    } else {
      handleFinishWorkout();
    }
  };

  const handleResetWorkout = () => {
    audioFX.playClick();
    setIsPlaying(false);
    setCurrentExerciseIdx(0);
    setCurrentSet(1);
    setCurrentStepIdx(0);
    setIsResting(false);
    setSecondsRemaining(currentRoutine.exercises[0]?.durationSeconds || 45);
    setIsCompleted(false);
  };

  const handleFinishWorkout = () => {
    setIsPlaying(false);
    setIsCompleted(true);
    audioFX.playSetComplete();
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
    speechService.speak(`Congratulations! You crushed the entire ${currentRoutine.title}. Outstanding work!`);
  };

  const handleSpeakCurrentStep = (step: ExerciseStep) => {
    audioFX.playClick();
    const script = `Step ${step.stepNumber}: ${step.title}. ${step.instruction}. Form cue: ${step.formCue}. Breathing: ${step.breathingCue}. Avoid: ${step.commonMistake}`;
    speechService.speak(script);
  };

  const handleCustomWorkoutGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    audioFX.playClick();

    try {
      const routine = await fitnessAI.generateWorkoutRoutine({
        focusArea,
        durationMinutes: Number(durationMinutes),
        equipment,
        fitnessLevel: level
      });

      setCurrentRoutine(routine);
      handleResetWorkout();
      audioFX.playSetComplete();
      speechService.speak(`Your custom ${routine.title} is ready with ${routine.exercises.length} step-by-step exercises.`);
    } catch (err) {
      console.warn('Workout gen error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-xs font-bold mb-2">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>VOICE-COACHED EXERCISE MECHANICS</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Step-by-Step <span className="text-yellow-400">Workout Coach</span>
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Real-time voiced audio form cues, countdown interval timers, and biomechanical posture checkpoints for every exercise.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {isPlaying ? (
            <button
              onClick={handlePauseWorkout}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-black font-bold text-xs shadow-lg shadow-amber-400/20 hover:bg-amber-300 transition-all"
            >
              <Pause className="w-4 h-4" />
              <span>Pause Workout</span>
            </button>
          ) : (
            <button
              onClick={handleStartWorkout}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-yellow-400 text-black font-extrabold text-xs uppercase tracking-wide shadow-lg shadow-yellow-400/30 hover:bg-yellow-300 transition-all hover:scale-105"
            >
              <Play className="w-4 h-4 fill-black" />
              <span>Start Voiced Workout</span>
            </button>
          )}

          <button
            onClick={handleResetWorkout}
            className="p-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors"
            title="Reset Workout"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Workout Arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Active Workout Arena & Step By Step Instructions (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active Exercise Stage */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none ${
              isResting ? 'bg-cyan-500/10' : 'bg-yellow-400/10'
            }`} />

            {/* Exercise Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-zinc-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-yellow-400/10 text-yellow-400 text-[10px] font-extrabold uppercase tracking-wider">
                    Exercise {currentExerciseIdx + 1} of {currentRoutine.exercises.length}
                  </span>
                  <span className="text-xs text-zinc-500">•</span>
                  <span className="text-xs font-bold text-zinc-300">
                    Set {currentSet} / {currentExercise.sets}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mt-1.5">
                  {currentExercise.name}
                </h3>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider border ${
                  isResting
                    ? 'bg-cyan-950/80 border-cyan-800 text-cyan-400 animate-pulse'
                    : isPlaying
                    ? 'bg-yellow-400/10 border-yellow-400/30 text-yellow-400'
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                }`}>
                  {isResting ? 'REST INTERVAL' : isPlaying ? 'ACTIVE WORK SET' : 'READY TO START'}
                </span>
              </div>
            </div>

            {/* Circular Timer & Rep Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center mb-8">
              
              {/* Circular Countdown Ring */}
              <div className="sm:col-span-1 flex flex-col items-center justify-center">
                <div className={`relative w-36 h-36 rounded-full border-4 flex flex-col items-center justify-center shadow-2xl transition-all ${
                  isResting
                    ? 'border-cyan-400 bg-cyan-950/40 shadow-cyan-500/20'
                    : isPlaying
                    ? 'border-yellow-400 bg-zinc-950 shadow-yellow-400/20'
                    : 'border-zinc-700 bg-zinc-950'
                }`}>
                  <span className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                    {secondsRemaining}s
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mt-1">
                    {isResting ? 'Resting' : 'Set Timer'}
                  </span>
                </div>
              </div>

              {/* Exercise Targets & Muscle Groups */}
              <div className="sm:col-span-2 space-y-3">
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-center">
                    <div className="text-xs text-zinc-400">Target Reps</div>
                    <div className="text-sm font-black text-yellow-400 mt-0.5">{currentExercise.repsOrDuration}</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-center">
                    <div className="text-xs text-zinc-400">Rest</div>
                    <div className="text-sm font-black text-zinc-200 mt-0.5">{currentExercise.restSeconds}s</div>
                  </div>
                  <div className="p-3 rounded-2xl bg-zinc-950 border border-zinc-800 text-center">
                    <div className="text-xs text-zinc-400">Tempo</div>
                    <div className="text-sm font-black text-zinc-200 mt-0.5">{currentExercise.tempo || '2-0-1-0'}</div>
                  </div>
                </div>

                {/* Primary Muscles */}
                <div className="p-3 rounded-2xl bg-zinc-950/80 border border-zinc-800 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Primary Muscles:</span>
                  <span className="font-bold text-yellow-400">{currentExercise.targetMuscles.join(', ')}</span>
                </div>

                {/* Voice Guidance Note */}
                <div className="p-3.5 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-zinc-200 leading-relaxed italic">
                    "{currentExercise.voiceGuidanceNotes}"
                  </p>
                </div>

              </div>

            </div>

            {/* In-Arena Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-zinc-800">
              
              <div className="flex items-center gap-2">
                <button
                  onClick={handleTimerComplete}
                  className="px-4 py-2.5 rounded-xl bg-yellow-400 text-black font-bold text-xs hover:bg-yellow-300 transition-colors shadow-sm"
                >
                  {isResting ? 'Skip Rest & Begin Set' : 'Complete Set Early'}
                </button>

                <button
                  onClick={handleNextExercise}
                  className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold text-xs transition-colors flex items-center gap-1.5"
                >
                  <span>Next Exercise</span>
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => handleSpeakCurrentStep(currentStep)}
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-yellow-400/30 text-yellow-400 text-xs font-semibold hover:bg-zinc-800 transition-colors"
              >
                <Volume2 className="w-4 h-4" />
                <span>Coach Voice Form Cue</span>
              </button>

            </div>

          </div>

          {/* Step-by-Step Posture & Form Breakdown */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
            
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-white">
                  Step-by-Step Biomechanical Instructions
                </h4>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Follow these strict form steps to prevent injury and recruit 100% of target muscle fibers.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {currentExercise.steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border transition-all ${
                    currentStepIdx === idx
                      ? 'bg-zinc-950 border-yellow-400/60 shadow-lg shadow-yellow-400/5'
                      : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700'
                  }`}
                >
                  {/* Step Header */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-yellow-400 text-black font-black text-xs flex items-center justify-center">
                        {step.stepNumber}
                      </div>
                      <h5 className="text-sm font-bold text-white">{step.title}</h5>
                    </div>

                    <button
                      onClick={() => handleSpeakCurrentStep(step)}
                      className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-yellow-400 transition-colors"
                      title="Listen to this step"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Instruction */}
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed mb-4">
                    {step.instruction}
                  </p>

                  {/* Form Cue + Breathing + Common Mistake Badges */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-3 border-t border-zinc-800/80">
                    
                    {/* Key Form Cue */}
                    <div className="p-3 rounded-xl bg-yellow-400/5 border border-yellow-400/20">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-yellow-400 mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Form Cue</span>
                      </div>
                      <span className="text-zinc-300 text-xs">{step.formCue}</span>
                    </div>

                    {/* Breathing Pattern */}
                    <div className="p-3 rounded-xl bg-cyan-400/5 border border-cyan-400/20">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-cyan-400 mb-1">
                        <Wind className="w-3.5 h-3.5" />
                        <span>Breathing</span>
                      </div>
                      <span className="text-zinc-300 text-xs">{step.breathingCue}</span>
                    </div>

                    {/* Mistake to Avoid */}
                    <div className="p-3 rounded-xl bg-red-400/5 border border-red-400/20">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-red-400 mb-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Mistake to Avoid</span>
                      </div>
                      <span className="text-zinc-300 text-xs">{step.commonMistake}</span>
                    </div>

                  </div>

                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Right: Routine Selector & AI Custom Workout Builder (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Custom Workout Generator Form */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <h4 className="text-base font-bold text-white">Generate Custom Routine</h4>
            </div>

            <form onSubmit={handleCustomWorkoutGenerate} className="space-y-4">
              
              {/* Focus Area */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Focus Target
                </label>
                <select
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-yellow-400"
                >
                  <option value="Full Body HIIT">Full Body HIIT & Fat Burn</option>
                  <option value="Chest and Triceps Push">Upper Body Push (Chest & Shoulders)</option>
                  <option value="Back and Biceps Pull">Upper Body Pull (Back & Biceps)</option>
                  <option value="Legs and Glutes">Lower Body (Quads & Glutes)</option>
                  <option value="Core and Abs">Core & Abdominals</option>
                  <option value="Joint Mobility & Posture">Mobility & Active Recovery</option>
                </select>
              </div>

              {/* Duration Slider */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-300">Workout Duration</span>
                  <span className="text-yellow-400 font-extrabold">{durationMinutes} Mins</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full accent-yellow-400 cursor-pointer"
                />
              </div>

              {/* Equipment */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                  Equipment Available
                </label>
                <select
                  value={equipment}
                  onChange={(e) => setEquipment(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-yellow-400"
                >
                  <option value="Pair of Dumbbells">Dumbbells Only</option>
                  <option value="Bodyweight Only">Bodyweight (No Equipment)</option>
                  <option value="Kettlebells">Kettlebell</option>
                  <option value="Full Commercial Gym">Full Commercial Gym</option>
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full py-3 rounded-2xl bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-extrabold text-xs uppercase tracking-wide transition-all shadow-md shadow-yellow-400/20 flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Designing Biomechanics...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Workout</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Routine Library */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Curated Workout Routines
            </h4>

            <div className="space-y-3">
              {PRESET_WORKOUT_ROUTINES.map(routine => (
                <div
                  key={routine.id}
                  onClick={() => {
                    audioFX.playClick();
                    setCurrentRoutine(routine);
                    handleResetWorkout();
                  }}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                    currentRoutine.id === routine.id
                      ? 'bg-zinc-800 border-yellow-400 text-white'
                      : 'bg-zinc-950/50 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs">{routine.title}</span>
                    <span className="text-[10px] font-bold text-yellow-400">
                      {routine.durationMinutes} min
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-zinc-500 mt-1">
                    <span>🔥 ~{routine.caloriesBurnedEstimate} kcal</span>
                    <span>•</span>
                    <span>{routine.exercises.length} exercises</span>
                    <span>•</span>
                    <span className="capitalize">{routine.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Warmup & Cooldown Checkpoints */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-yellow-400 mb-2">
                <Flame className="w-4 h-4" />
                <span>Pre-Workout Warmup Checklist</span>
              </div>
              <ul className="space-y-1.5">
                {currentRoutine.warmupNotes.map((w, i) => (
                  <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                    <span className="text-yellow-400 font-bold">•</span>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-zinc-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 mb-2">
                <Wind className="w-4 h-4" />
                <span>Post-Workout Cooldown</span>
              </div>
              <ul className="space-y-1.5">
                {currentRoutine.cooldownNotes.map((c, i) => (
                  <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
