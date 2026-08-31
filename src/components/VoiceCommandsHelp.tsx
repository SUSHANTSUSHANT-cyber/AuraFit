import React from 'react';
import { X, Mic, Utensils, Sparkles, Dumbbell, Play, Volume2, ArrowRight } from 'lucide-react';
import { audioFX } from '../services/audioService';

interface VoiceCommandsHelpProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCommand: (command: string) => void;
}

export const VoiceCommandsHelp: React.FC<VoiceCommandsHelpProps> = ({
  isOpen,
  onClose,
  onSelectCommand
}) => {
  if (!isOpen) return null;

  const categories = [
    {
      title: 'Diet Charts & Meal Schedules',
      icon: <Utensils className="w-4 h-4 text-yellow-400" />,
      commands: [
        'Create a 2,000 calorie high-protein meal chart',
        'Make me a vegetarian fat loss diet plan with 140g protein',
        'Build a keto meal plan under 25g net carbs',
        'Give me a budget meal prep chart under $60 a week'
      ]
    },
    {
      title: 'Diet & Nutrition Simplifier',
      icon: <Sparkles className="w-4 h-4 text-yellow-400" />,
      commands: [
        'Simplify intermittent fasting in 30 seconds',
        'Explain how a calorie deficit works simply',
        'Debunk the myth of eating carbs late at night',
        'Is creatine monohydrate safe to take daily?'
      ]
    },
    {
      title: 'Step-by-Step Exercise Instructions',
      icon: <Dumbbell className="w-4 h-4 text-yellow-400" />,
      commands: [
        'Explain step by step workout instructions for dumbbell squats',
        'How do I maintain perfect form on Romanian deadlifts?',
        'Walk me through bench press elbow angle and setup',
        'Give me form cues to stop lower back pain on bent-over rows'
      ]
    },
    {
      title: 'Live Voiced Workout Controls',
      icon: <Play className="w-4 h-4 text-yellow-400" />,
      commands: [
        'Start a 20-minute full body HIIT workout',
        'Give me an upper body dumbbell pump routine',
        'Read aloud the form cue for this exercise',
        'Create a 15-minute core and abs sculpt workout'
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-400 flex items-center justify-center text-black font-black">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Voice Command Guide</h3>
              <p className="text-xs text-zinc-400">Speak naturally to AuraFit — tap any example below to try it!</p>
            </div>
          </div>

          <button
            onClick={() => {
              audioFX.playClick();
              onClose();
            }}
            className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="space-y-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
                {cat.icon}
                <span>{cat.title}</span>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {cat.commands.map((cmd, cIdx) => (
                  <button
                    key={cIdx}
                    onClick={() => {
                      audioFX.playClick();
                      onSelectCommand(cmd);
                      onClose();
                    }}
                    className="flex items-center justify-between p-3 rounded-xl bg-zinc-950/80 hover:bg-zinc-800 border border-zinc-800/80 hover:border-yellow-400/40 text-left text-xs text-zinc-200 hover:text-white transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <Volume2 className="w-3.5 h-3.5 text-zinc-500 group-hover:text-yellow-400 transition-colors" />
                      <span>"{cmd}"</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="mt-6 pt-4 border-t border-zinc-800 text-center text-xs text-zinc-500">
          💡 Pro-tip: You can speak naturally in complete sentences, specify your calorie goals, allergies, and workout preferences.
        </div>

      </div>
    </div>
  );
};
