import React from 'react';
import { 
  Mic, 
  Sparkles, 
  Utensils, 
  Dumbbell, 
  ShieldCheck, 
  ArrowRight,
  Zap,
  Volume2,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { audioFX } from '../services/audioService';

interface HeroSectionProps {
  isListening: boolean;
  isSpeaking: boolean;
  onStartListening: () => void;
  onSelectPrompt: (prompt: string) => void;
  onNavigateTab: (tab: 'diet_creator' | 'diet_simplifier' | 'workout_coach') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  isListening,
  isSpeaking,
  onStartListening,
  onSelectPrompt,
  onNavigateTab
}) => {
  const quickVoicePrompts = [
    { label: 'Create a 2,200 kcal high-protein diet chart', icon: '🥗', prompt: 'Create a 2200 kcal high-protein meal chart for fat loss' },
    { label: 'Simplify Intermittent Fasting in 30 seconds', icon: '⏱️', prompt: 'Simplify intermittent fasting 16:8 protocol for beginners' },
    { label: 'Step-by-step dumbbell squat form instructions', icon: '🏋️', prompt: 'Explain step by step workout instructions for dumbbell squats' },
    { label: 'Give me a 20-min HIIT fat burn routine', icon: '🔥', prompt: 'Create a 20-minute full body HIIT workout with form cues' }
  ];

  return (
    <section className="relative overflow-hidden bg-zinc-950 pt-8 pb-14 border-b border-zinc-800/60">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-12 right-10 w-72 h-72 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Feature Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-yellow-400/30 text-zinc-300 text-xs shadow-sm">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-ping" />
            <span className="font-semibold text-yellow-400">Next-Gen Voice Coach</span>
            <span className="text-zinc-600">|</span>
            <span className="text-zinc-400">Speak naturally for diets, nutrition & workout form</span>
          </div>
        </div>

        {/* Hero Headline & Value Prop */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.1]">
            Your Voice-Powered <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent">
              Diet & Workout Assistant
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Generate customized macro-precise diet charts, simplify complex nutrition concepts, and get step-by-step voiced coaching through every rep and set.
          </p>
        </div>

        {/* Central Voice Waveform & Trigger Action */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 text-center shadow-2xl relative group overflow-hidden">
            
            {/* Ambient Corner Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full blur-xl pointer-events-none" />

            {/* Audio Waveform Animation */}
            <div className="flex items-center justify-center gap-1.5 h-12 mb-6">
              <div className={`w-1.5 rounded-full bg-yellow-400 ${isListening || isSpeaking ? 'animate-wave-1' : 'h-3 opacity-40'}`} />
              <div className={`w-1.5 rounded-full bg-yellow-400 ${isListening || isSpeaking ? 'animate-wave-2' : 'h-5 opacity-50'}`} />
              <div className={`w-1.5 rounded-full bg-yellow-400 ${isListening || isSpeaking ? 'animate-wave-3' : 'h-8 opacity-70'}`} />
              <div className={`w-1.5 rounded-full bg-yellow-400 ${isListening || isSpeaking ? 'animate-wave-4' : 'h-10 opacity-90'}`} />
              <div className={`w-1.5 rounded-full bg-yellow-400 ${isListening || isSpeaking ? 'animate-wave-5' : 'h-7 opacity-70'}`} />
              <div className={`w-1.5 rounded-full bg-yellow-400 ${isListening || isSpeaking ? 'animate-wave-6' : 'h-4 opacity-50'}`} />
              <div className={`w-1.5 rounded-full bg-yellow-400 ${isListening || isSpeaking ? 'animate-wave-7' : 'h-2 opacity-40'}`} />
            </div>

            {/* Main Interactive Mic Button */}
            <button
              onClick={() => {
                audioFX.playMicStart();
                onStartListening();
              }}
              className={`relative inline-flex items-center justify-center w-24 h-24 rounded-full transition-all duration-300 ${
                isListening
                  ? 'bg-red-500 text-white shadow-2xl shadow-red-500/50 scale-105 animate-pulse'
                  : isSpeaking
                  ? 'bg-yellow-400 text-black shadow-2xl shadow-yellow-400/60 scale-105'
                  : 'bg-yellow-400 hover:bg-yellow-300 text-black shadow-xl shadow-yellow-400/30 hover:scale-105 active:scale-95'
              }`}
            >
              {/* Concentric Pulse Rings */}
              {isListening && (
                <>
                  <span className="absolute inset-0 rounded-full bg-red-400/30 animate-ping" />
                  <span className="absolute -inset-3 rounded-full border border-red-500/40 animate-pulse" />
                </>
              )}
              {isSpeaking && (
                <span className="absolute -inset-3 rounded-full border-2 border-yellow-400/50 animate-spin" />
              )}
              <Mic className="w-10 h-10" />
            </button>

            <div className="mt-4">
              <div className="text-sm font-bold text-white">
                {isListening ? (
                  <span className="text-red-400">Listening to your voice... Speak now</span>
                ) : isSpeaking ? (
                  <span className="text-yellow-400">Coach is speaking aloud...</span>
                ) : (
                  <span>Tap to Speak with AuraFit</span>
                )}
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Say something like: "Make a high-protein keto meal chart" or "Walk me through deadlift form"
              </p>
            </div>
          </div>
        </div>

        {/* Quick Voice Suggestion Chips */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="text-center text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
            Or try these popular voice prompts:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {quickVoicePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  audioFX.playClick();
                  onSelectPrompt(p.prompt);
                }}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-zinc-900/70 hover:bg-zinc-800 border border-zinc-800 hover:border-yellow-400/40 text-left text-xs font-medium text-zinc-300 hover:text-white transition-all duration-150 group"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className="text-base">{p.icon}</span>
                  <span className="truncate">{p.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-yellow-400 group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))}
          </div>
        </div>

        {/* 3 Core Functional Feature Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Card 1: Diet Chart Creator */}
          <div 
            onClick={() => { audioFX.playClick(); onNavigateTab('diet_creator'); }}
            className="p-6 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-yellow-400/40 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 mb-4 group-hover:bg-yellow-400 group-hover:text-black transition-colors">
              <Utensils className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
              Custom Diet Charts
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Macro-calibrated daily meals, exact portion sizes, recipes, food swap options, and interactive grocery checklists.
            </p>
            <div className="flex items-center gap-1 text-xs font-semibold text-yellow-400 group-hover:translate-x-1 transition-transform">
              <span>Create Diet Chart</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 2: Diet Simplifier */}
          <div 
            onClick={() => { audioFX.playClick(); onNavigateTab('diet_simplifier'); }}
            className="p-6 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-yellow-400/40 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 mb-4 group-hover:bg-yellow-400 group-hover:text-black transition-colors">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
              Diet & Nutrition Simplifier
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Translate complex nutritional protocols into simple 30-second voice summaries, food swaps, and debunked myths.
            </p>
            <div className="flex items-center gap-1 text-xs font-semibold text-yellow-400 group-hover:translate-x-1 transition-transform">
              <span>Explore Simplifier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Card 3: Step-by-Step Workout Coach */}
          <div 
            onClick={() => { audioFX.playClick(); onNavigateTab('workout_coach'); }}
            className="p-6 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-yellow-400/40 transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 mb-4 group-hover:bg-yellow-400 group-hover:text-black transition-colors">
              <Dumbbell className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
              Step-by-Step Workout Coach
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Interactive voice-directed workout player with interval timers, sets/reps tracking, tempo, and audio form cues.
            </p>
            <div className="flex items-center gap-1 text-xs font-semibold text-yellow-400 group-hover:translate-x-1 transition-transform">
              <span>Start Workout Coach</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
