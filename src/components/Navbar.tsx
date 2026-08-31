import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Flame, 
  Utensils, 
  Dumbbell, 
  Sparkles, 
  HelpCircle,
  Activity,
  Bot
} from 'lucide-react';
import { ActiveTab } from '../types';
import { audioFX } from '../services/audioService';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isListening: boolean;
  isSpeaking: boolean;
  onToggleVoice: () => void;
  onOpenHelp: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isListening,
  isSpeaking,
  onToggleVoice,
  onOpenHelp
}) => {
  const [soundOn, setSoundOn] = useState<boolean>(true);

  useEffect(() => {
    audioFX.setSoundEnabled(soundOn);
  }, [soundOn]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    audioFX.setSoundEnabled(next);
    if (next) audioFX.playClick();
  };

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'assistant', label: 'Voice AI Coach', icon: <Bot className="w-4 h-4" /> },
    { id: 'diet_creator', label: 'Diet Charts', icon: <Utensils className="w-4 h-4" /> },
    { id: 'diet_simplifier', label: 'Diet Simplifier', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'workout_coach', label: 'Workout Guides', icon: <Dumbbell className="w-4 h-4" /> }
  ];

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo & Brand */}
        <div 
          onClick={() => { audioFX.playClick(); setActiveTab('assistant'); }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-yellow-400 flex items-center justify-center text-black font-black shadow-lg shadow-yellow-400/20 group-hover:scale-105 transition-transform duration-200">
            <Flame className="w-6 h-6 fill-black" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-yellow-400 transition-colors">
                AURA<span className="text-yellow-400">FIT</span>
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-yellow-400/10 text-yellow-400 border border-yellow-400/20">
                VOICE AI
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 hidden sm:block">Diets & Step-by-Step Workout Coach</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-zinc-900/90 rounded-xl border border-zinc-800">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  audioFX.playClick();
                  setActiveTab(item.id);
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-yellow-400 text-black shadow-sm shadow-yellow-400/30'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls & Voice State */}
        <div className="flex items-center gap-2.5">
          {/* Sound FX Toggle */}
          <button
            onClick={toggleSound}
            title={soundOn ? 'Mute Sound FX' : 'Unmute Sound FX'}
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-yellow-400 hover:border-yellow-400/30 transition-colors"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-zinc-600" />}
          </button>

          {/* Voice Help */}
          <button
            onClick={() => { audioFX.playClick(); onOpenHelp(); }}
            title="Voice Commands Guide"
            className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-yellow-400 hover:border-yellow-400/30 transition-colors hidden sm:flex items-center gap-1.5 text-xs font-medium"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Voice Guide</span>
          </button>

          {/* Master Voice Trigger */}
          <button
            onClick={() => {
              audioFX.playClick();
              onToggleVoice();
            }}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 border ${
              isListening
                ? 'bg-red-500 text-white border-red-400 shadow-lg shadow-red-500/30 animate-pulse'
                : isSpeaking
                ? 'bg-yellow-400 text-black border-yellow-300 shadow-lg shadow-yellow-400/30 animate-bounce'
                : 'bg-yellow-400 hover:bg-yellow-300 text-black border-yellow-400 shadow-md shadow-yellow-400/20'
            }`}
          >
            {isListening ? (
              <>
                <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                <Mic className="w-4 h-4" />
                <span>Listening...</span>
              </>
            ) : isSpeaking ? (
              <>
                <Activity className="w-4 h-4 animate-spin" />
                <span>Coach Speaking</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span>Speak to Coach</span>
              </>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Tab Bar */}
      <div className="md:hidden flex items-center justify-around px-2 py-1.5 bg-zinc-900 border-t border-zinc-800 overflow-x-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                audioFX.playClick();
                setActiveTab(item.id);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-yellow-400 text-black font-bold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
