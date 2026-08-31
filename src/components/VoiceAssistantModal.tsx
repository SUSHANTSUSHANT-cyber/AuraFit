import React, { useState, useRef, useEffect } from 'react';
import { 
  Mic, 
  MicOff, 
  Send, 
  Volume2, 
  VolumeX, 
  Bot, 
  User, 
  Sparkles, 
  RefreshCw, 
  ArrowRight,
  Utensils,
  Dumbbell,
  CheckCircle,
  Copy
} from 'lucide-react';
import { VoiceMessage, ActiveTab, DietPlan, WorkoutRoutine } from '../types';
import { speechService } from '../services/speechService';
import { audioFX } from '../services/audioService';

interface VoiceAssistantModalProps {
  messages: VoiceMessage[];
  isListening: boolean;
  isSpeaking: boolean;
  currentTranscript: string;
  isGenerating: boolean;
  onSendMessage: (text: string) => void;
  onToggleVoice: () => void;
  onSelectDietPlan: (plan: DietPlan) => void;
  onSelectWorkout: (workout: WorkoutRoutine) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({
  messages,
  isListening,
  isSpeaking,
  currentTranscript,
  isGenerating,
  onSendMessage,
  onToggleVoice,
  onSelectDietPlan,
  onSelectWorkout,
  setActiveTab
}) => {
  const [inputText, setInputText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, currentTranscript, isGenerating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isGenerating) return;
    audioFX.playClick();
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleSpeakMessage = (text: string) => {
    audioFX.playClick();
    speechService.speak(text);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const samplePrompts = [
    'Create a 2,000 kcal high-protein vegetarian meal plan',
    'Simplify carb cycling and who should do it',
    'Step-by-step instructions for barbell deadlift form',
    'What should I eat 1 hour before a heavy workout?'
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
      
      {/* Assistant Header Card */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 mb-6 shadow-xl relative overflow-hidden">
        
        {/* Glowing Background Ring */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className={`w-16 h-16 rounded-2xl bg-zinc-800 border-2 flex items-center justify-center text-yellow-400 shadow-xl ${
                isListening ? 'border-red-500 text-red-400 animate-pulse' : isSpeaking ? 'border-yellow-400 animate-glow-yellow' : 'border-zinc-700'
              }`}>
                <Bot className="w-8 h-8" />
              </div>
              <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-zinc-900 ${
                isListening ? 'bg-red-500 animate-ping' : isSpeaking ? 'bg-yellow-400' : 'bg-emerald-500'
              }`} />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">AuraFit Voice Coach</h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-yellow-400/10 text-yellow-400 border border-yellow-400/20">
                  Online
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                {isListening ? (
                  <span className="text-red-400 font-semibold animate-pulse">
                    Listening to your voice... Speak anytime
                  </span>
                ) : isSpeaking ? (
                  <span className="text-yellow-400 font-semibold">
                    Speaking response aloud...
                  </span>
                ) : isGenerating ? (
                  <span className="text-zinc-300">Formulating fitness intelligence...</span>
                ) : (
                  <span>Ready. Tap microphone to speak or type below.</span>
                )}
              </p>
            </div>
          </div>

          {/* Master Voice Trigger Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                audioFX.playMicStart();
                onToggleVoice();
              }}
              className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-bold transition-all shadow-lg ${
                isListening
                  ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/30 animate-pulse'
                  : isSpeaking
                  ? 'bg-yellow-400 hover:bg-yellow-300 text-black shadow-yellow-400/40'
                  : 'bg-yellow-400 hover:bg-yellow-300 text-black shadow-yellow-400/20 hover:scale-105 active:scale-95'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>{isListening ? 'Stop Listening' : isSpeaking ? 'Stop Coach Voice' : 'Tap to Speak'}</span>
            </button>
          </div>

        </div>

        {/* Live Audio Waveform */}
        {(isListening || isSpeaking) && (
          <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-center gap-1.5">
            <span className="text-xs font-medium text-yellow-400 mr-2">
              {isListening ? 'Mic Input Active' : 'Synthesizing Speech'}
            </span>
            <div className="w-1 rounded-full bg-yellow-400 animate-wave-1" />
            <div className="w-1 rounded-full bg-yellow-400 animate-wave-2" />
            <div className="w-1 rounded-full bg-yellow-400 animate-wave-3" />
            <div className="w-1 rounded-full bg-yellow-400 animate-wave-4" />
            <div className="w-1 rounded-full bg-yellow-400 animate-wave-5" />
            <div className="w-1 rounded-full bg-yellow-400 animate-wave-6" />
            <div className="w-1 rounded-full bg-yellow-400 animate-wave-7" />
          </div>
        )}
      </div>

      {/* Messages Transcript Container */}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-3xl p-4 sm:p-6 min-h-[380px] max-h-[500px] overflow-y-auto mb-4 space-y-4">
        
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400 shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                isUser
                  ? 'bg-yellow-400 text-black font-medium shadow-md shadow-yellow-400/10'
                  : 'bg-zinc-800/90 border border-zinc-700/60 text-zinc-100'
              }`}>
                
                {/* Message Header */}
                <div className="flex items-center justify-between gap-4 mb-2 pb-1.5 border-b border-white/10 text-[11px] opacity-75">
                  <span className="font-bold">{isUser ? 'You (Spoken/Typed)' : 'AuraFit Coach'}</span>
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                {/* Message Content */}
                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </div>

                {/* Interactive Action Shortcuts if Diet or Workout is attached */}
                {msg.actionData && (
                  <div className="mt-3 pt-3 border-t border-zinc-700/50 flex flex-wrap items-center gap-2">
                    {msg.actionData.type === 'diet_plan' && (
                      <button
                        onClick={() => {
                          audioFX.playClick();
                          onSelectDietPlan(msg.actionData?.data);
                          setActiveTab('diet_creator');
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-400 text-black font-bold text-xs hover:bg-yellow-300 transition-colors shadow-sm"
                      >
                        <Utensils className="w-3.5 h-3.5" />
                        <span>Open Diet Chart</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {msg.actionData.type === 'workout' && (
                      <button
                        onClick={() => {
                          audioFX.playClick();
                          onSelectWorkout(msg.actionData?.data);
                          setActiveTab('workout_coach');
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-400 text-black font-bold text-xs hover:bg-yellow-300 transition-colors shadow-sm"
                      >
                        <Dumbbell className="w-3.5 h-3.5" />
                        <span>Start Voiced Workout</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {msg.actionData.type === 'concept' && (
                      <button
                        onClick={() => {
                          audioFX.playClick();
                          setActiveTab('diet_simplifier');
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-400/20 text-yellow-300 border border-yellow-400/30 font-semibold text-xs hover:bg-yellow-400/30 transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>View Simplifier Hub</span>
                      </button>
                    )}
                  </div>
                )}

                {/* Message Audio / Copy Controls */}
                {!isUser && (
                  <div className="mt-3 flex items-center gap-2 pt-2 border-t border-zinc-700/40 text-[11px] text-zinc-400">
                    <button
                      onClick={() => handleSpeakMessage(msg.text)}
                      className="flex items-center gap-1 hover:text-yellow-400 transition-colors"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Replay Voice</span>
                    </button>
                    <span className="text-zinc-600">•</span>
                    <button
                      onClick={() => handleCopy(msg.id, msg.text)}
                      className="flex items-center gap-1 hover:text-zinc-200 transition-colors"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-xl bg-yellow-400 flex items-center justify-center text-black font-bold shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Live Interim Transcript */}
        {isListening && currentTranscript && (
          <div className="flex justify-end gap-3">
            <div className="max-w-[75%] rounded-2xl p-3 bg-zinc-800/80 border border-yellow-400/40 text-yellow-300 text-xs italic animate-pulse">
              <div className="text-[10px] font-bold uppercase tracking-wider text-yellow-400 mb-1">
                Listening...
              </div>
              "{currentTranscript}"
            </div>
            <div className="w-8 h-8 rounded-xl bg-yellow-400/50 flex items-center justify-center text-black shrink-0">
              <Mic className="w-4 h-4 animate-bounce" />
            </div>
          </div>
        )}

        {/* AI Loading State */}
        {isGenerating && (
          <div className="flex items-center gap-3 text-xs text-yellow-400">
            <div className="w-8 h-8 rounded-xl bg-zinc-800 flex items-center justify-center">
              <RefreshCw className="w-4 h-4 animate-spin text-yellow-400" />
            </div>
            <span>Coach is analyzing and generating response...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Carousel */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-3 no-scrollbar">
        <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider whitespace-nowrap">
          Suggestions:
        </span>
        {samplePrompts.map((sp, idx) => (
          <button
            key={idx}
            onClick={() => {
              audioFX.playClick();
              onSendMessage(sp);
            }}
            className="px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-yellow-400/30 text-[11px] text-zinc-300 hover:text-white whitespace-nowrap transition-colors"
          >
            {sp}
          </button>
        ))}
      </div>

      {/* Bottom Text Input Bar */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask about calories, meal plans, workout form, or nutrition..."
            className="w-full bg-zinc-900 border border-zinc-800 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 rounded-2xl px-4 py-3.5 text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors"
          />
        </div>

        <button
          type="button"
          onClick={() => {
            audioFX.playMicStart();
            onToggleVoice();
          }}
          className={`p-3.5 rounded-2xl border transition-all ${
            isListening
              ? 'bg-red-500 border-red-400 text-white animate-pulse'
              : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-yellow-400 hover:border-yellow-400/40'
          }`}
          title={isListening ? 'Stop Listening' : 'Voice Input'}
        >
          <Mic className="w-5 h-5" />
        </button>

        <button
          type="submit"
          disabled={!inputText.trim() || isGenerating}
          className="p-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 disabled:opacity-40 disabled:cursor-not-allowed text-black font-bold shadow-md shadow-yellow-400/20 transition-all"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

    </div>
  );
};
