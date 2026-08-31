import React from 'react';
import { Flame, Heart, Mic, Utensils, Sparkles, Dumbbell } from 'lucide-react';
import { ActiveTab } from '../types';
import { audioFX } from '../services/audioService';

interface FooterProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenVoice: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenVoice }) => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/80 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-zinc-800/60">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-yellow-400 flex items-center justify-center text-black font-black shadow-md shadow-yellow-400/20">
              <Flame className="w-5 h-5 fill-black" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-white">
                AURA<span className="text-yellow-400">FIT</span>
              </span>
              <p className="text-xs text-zinc-500">Voice-Powered Diets & Step-by-Step Exercise Guidance</p>
            </div>
          </div>

          {/* Quick Tab Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-zinc-400">
            <button
              onClick={() => { audioFX.playClick(); setActiveTab('assistant'); }}
              className="hover:text-yellow-400 transition-colors"
            >
              Voice AI Coach
            </button>
            <span className="text-zinc-700">•</span>
            <button
              onClick={() => { audioFX.playClick(); setActiveTab('diet_creator'); }}
              className="hover:text-yellow-400 transition-colors"
            >
              Diet Charts
            </button>
            <span className="text-zinc-700">•</span>
            <button
              onClick={() => { audioFX.playClick(); setActiveTab('diet_simplifier'); }}
              className="hover:text-yellow-400 transition-colors"
            >
              Nutrition Simplifier
            </button>
            <span className="text-zinc-700">•</span>
            <button
              onClick={() => { audioFX.playClick(); setActiveTab('workout_coach'); }}
              className="hover:text-yellow-400 transition-colors"
            >
              Workout Coach
            </button>
          </div>

          {/* Voice Prompt Shortcut */}
          <button
            onClick={() => {
              audioFX.playClick();
              onOpenVoice();
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-yellow-400/30 text-yellow-400 text-xs font-bold transition-all"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Speak Anytime</span>
          </button>

        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-zinc-500">
          <p>© 2026 AuraFit Voice Systems. Precision Biomechanics & Sports Nutrition.</p>
          <div className="flex items-center gap-1">
            <span>Built for peak performance & real results</span>
            <span className="text-yellow-400">⚡</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
