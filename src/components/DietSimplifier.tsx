import React, { useState } from 'react';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Flame, 
  Lightbulb, 
  RefreshCw,
  Repeat
} from 'lucide-react';
import { DietConcept } from '../types';
import { PRESET_DIET_CONCEPTS } from '../data/presetData';
import { fitnessAI } from '../services/geminiService';
import { speechService } from '../services/speechService';
import { audioFX } from '../services/audioService';

interface DietSimplifierProps {
  isSpeaking: boolean;
}

export const DietSimplifier: React.FC<DietSimplifierProps> = ({ isSpeaking }) => {
  const [selectedConcept, setSelectedConcept] = useState<DietConcept>(PRESET_DIET_CONCEPTS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [customTopic, setCustomTopic] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSelectConcept = (concept: DietConcept) => {
    audioFX.playClick();
    setSelectedConcept(concept);
  };

  const handleVoiceListen = () => {
    audioFX.playClick();
    if (isSpeaking) {
      speechService.stopSpeaking();
    } else {
      const script = `${selectedConcept.name}. ${selectedConcept.simpleExplanation} Here is how it works: ${selectedConcept.howItWorks.join('. ')}`;
      speechService.speak(script);
    }
  };

  const handleCustomSimplify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim() || isGenerating) return;
    audioFX.playClick();
    setIsGenerating(true);

    try {
      const simplified = await fitnessAI.simplifyDietConcept(customTopic.trim());
      setSelectedConcept(simplified);
      audioFX.playSetComplete();

      // Read audio
      speechService.speak(`${simplified.name}. ${simplified.simpleExplanation}`);
    } catch (err) {
      console.warn('Simplifier error:', err);
    } finally {
      setIsGenerating(false);
      setCustomTopic('');
    }
  };

  const filteredPresets = PRESET_DIET_CONCEPTS.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.simpleExplanation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NUTRITION SIMPLIFIER & MYTH BUSTER</span>
          </div>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Diets <span className="text-yellow-400">Decoded & Simplified</span>
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Cut through conflicting diet trends, fake fitness advice, and food myths with crystal clear 30-second science breakdowns.
          </p>
        </div>

        {/* Voice Audio Button */}
        <button
          onClick={handleVoiceListen}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md ${
            isSpeaking
              ? 'bg-red-500 text-white shadow-red-500/30 animate-pulse'
              : 'bg-yellow-400 hover:bg-yellow-300 text-black shadow-yellow-400/20'
          }`}
        >
          {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          <span>{isSpeaking ? 'Stop Audio Guide' : `Listen to ${selectedConcept.name}`}</span>
        </button>
      </div>

      {/* AI Search & Simplify Input */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 mb-8 shadow-xl">
        <form onSubmit={handleCustomSimplify} className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="Enter any diet, supplement, or food myth (e.g. 'Seed oils', 'Creatine timing', 'Carnivore diet')..."
              className="w-full bg-zinc-950 border border-zinc-800 focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 rounded-2xl pl-11 pr-4 py-3.5 text-xs sm:text-sm text-white placeholder-zinc-500 outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={!customTopic.trim() || isGenerating}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-extrabold text-xs uppercase tracking-wide transition-all shadow-md shadow-yellow-400/20 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Simplifying...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Simplify with AI</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Topic Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 mt-4 border-t border-zinc-800/80 no-scrollbar">
          <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider whitespace-nowrap">
            Popular Topics:
          </span>
          {PRESET_DIET_CONCEPTS.map(concept => (
            <button
              key={concept.id}
              onClick={() => handleSelectConcept(concept)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedConcept.id === concept.id
                  ? 'bg-yellow-400 text-black shadow-sm'
                  : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700'
              }`}
            >
              {concept.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Concept Showcase Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Deep Concept Breakdown (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Hero Concept Card */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-400 text-xs font-extrabold uppercase tracking-wider">
                {selectedConcept.category.replace('_', ' ')} • {selectedConcept.difficulty}
              </span>
              <button
                onClick={handleVoiceListen}
                className="flex items-center gap-1.5 text-xs text-yellow-400 hover:text-yellow-300 font-semibold"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>30-Second Voice Script</span>
              </button>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
              {selectedConcept.name}
            </h3>
            <p className="text-sm font-medium text-yellow-400 mb-6">
              "{selectedConcept.tagline}"
            </p>

            {/* Plain English 3-Sentence Explanation Box */}
            <div className="p-5 rounded-2xl bg-zinc-950 border border-yellow-400/20 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-yellow-400 mb-2">
                <Lightbulb className="w-4 h-4" />
                <span>The 30-Second Summary</span>
              </div>
              <p className="text-sm text-zinc-200 leading-relaxed">
                {selectedConcept.simpleExplanation}
              </p>
            </div>

            {/* How it Works 3 Steps */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                How It Works (Physiological Science)
              </h4>
              <div className="space-y-2.5">
                {selectedConcept.howItWorks.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-zinc-950/60 border border-zinc-800/80">
                    <div className="w-6 h-6 rounded-lg bg-yellow-400/10 text-yellow-400 font-bold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </div>
                    <span className="text-xs text-zinc-300 leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Pros */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-800/30">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>The Real Benefits</span>
                </div>
                <ul className="space-y-2">
                  {selectedConcept.pros.map((p, i) => (
                    <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-emerald-400">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div className="p-4 rounded-2xl bg-red-950/20 border border-red-800/30">
                <div className="flex items-center gap-2 text-xs font-bold text-red-400 mb-3">
                  <XCircle className="w-4 h-4" />
                  <span>Potential Drawbacks</span>
                </div>
                <ul className="space-y-2">
                  {selectedConcept.cons.map((c, i) => (
                    <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                      <span className="text-red-400">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

          {/* Eat This vs Swap That Visual Comparison */}
          {selectedConcept.foodSwaps && selectedConcept.foodSwaps.length > 0 && (
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <Repeat className="w-5 h-5 text-yellow-400" />
                <h4 className="text-base font-bold text-white">
                  Smart Food Swaps ({selectedConcept.name})
                </h4>
              </div>

              <div className="space-y-4">
                {selectedConcept.foodSwaps.map((swap, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                      
                      {/* Instead of */}
                      <div className="p-3 rounded-xl bg-red-950/30 border border-red-900/30">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-red-400 mb-1">
                          ❌ Instead Of
                        </div>
                        <div className="text-xs font-bold text-zinc-200">{swap.insteadOf}</div>
                      </div>

                      {/* Choose this */}
                      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-900/30">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                          ✅ Choose This (Smart Swap)
                        </div>
                        <div className="text-xs font-bold text-yellow-400">{swap.chooseThis}</div>
                      </div>

                    </div>

                    <p className="text-xs text-zinc-400 mt-3 pt-2.5 border-t border-zinc-800/80">
                      💡 <span className="font-semibold text-zinc-300">Why it works:</span> {swap.why}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Myth vs Fact Debunker */}
          {selectedConcept.commonMyths && selectedConcept.commonMyths.length > 0 && (
            <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <Flame className="w-5 h-5 text-yellow-400" />
                <h4 className="text-base font-bold text-white">
                  Myth vs Fact Spotlight
                </h4>
              </div>

              <div className="space-y-4">
                {selectedConcept.commonMyths.map((m, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-2">
                    <div className="flex items-start gap-2 text-xs">
                      <span className="font-bold text-red-400 shrink-0">MYTH:</span>
                      <span className="text-zinc-300 font-medium italic">"{m.myth}"</span>
                    </div>
                    <div className="flex items-start gap-2 text-xs pt-2 border-t border-zinc-800/60">
                      <span className="font-bold text-emerald-400 shrink-0">FACT:</span>
                      <span className="text-white">{m.fact}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right: Who Is It For & Concept Browser (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Target Audience Profile */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl space-y-4">
            <h4 className="text-sm font-bold text-white">Ideal Candidate Profile</h4>
            
            <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                🎯 Best Suited For
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {selectedConcept.whoIsItFor}
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400 mb-1">
                ⚠️ Who Should Avoid / Caution
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {selectedConcept.whoShouldAvoid}
              </p>
            </div>
          </div>

          {/* Quick Concept Library List */}
          <div className="bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-xl">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
              Explore All Diet Concepts
            </h4>

            <div className="space-y-2">
              {PRESET_DIET_CONCEPTS.map(concept => (
                <div
                  key={concept.id}
                  onClick={() => handleSelectConcept(concept)}
                  className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                    selectedConcept.id === concept.id
                      ? 'bg-zinc-800 border-yellow-400 text-white'
                      : 'bg-zinc-950/50 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs">{concept.name}</span>
                    <span className="text-[10px] uppercase font-bold text-yellow-400">
                      {concept.category.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 line-clamp-1 mt-1">
                    {concept.tagline}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
