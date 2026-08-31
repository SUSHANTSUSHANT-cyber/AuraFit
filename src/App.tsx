import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { DietChartCreator } from './components/DietChartCreator';
import { DietSimplifier } from './components/DietSimplifier';
import { WorkoutCoach } from './components/WorkoutCoach';
import { VoiceCommandsHelp } from './components/VoiceCommandsHelp';
import { Footer } from './components/Footer';
import { ActiveTab, VoiceMessage, DietPlan, WorkoutRoutine } from './types';
import { PRESET_DIET_PLANS, PRESET_WORKOUT_ROUTINES } from './data/presetData';
import { speechService, SpeechRecognitionResultEvent } from './services/speechService';
import { fitnessAI } from './services/geminiService';
import { audioFX } from './services/audioService';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('assistant');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [currentTranscript, setCurrentTranscript] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

  // Active Data State
  const [currentDietPlan, setCurrentDietPlan] = useState<DietPlan>(PRESET_DIET_PLANS[0]);
  const [currentWorkout, setCurrentWorkout] = useState<WorkoutRoutine>(PRESET_WORKOUT_ROUTINES[0]);

  // Messages History
  const [messages, setMessages] = useState<VoiceMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: "👋 Welcome to AuraFit! I am your AI Voice Fitness Coach. I can create custom diet charts, simplify complex diets and nutrition myths, and coach you step-by-step through workouts with real-time form cues.\n\nTry tapping the microphone and saying:\n• 'Create a 2,200 kcal high-protein meal chart'\n• 'Simplify intermittent fasting in 30 seconds'\n• 'Step-by-step dumbbell squat instructions'",
      timestamp: new Date(),
      category: 'general'
    }
  ]);

  // Subscribe to speech state changes
  useEffect(() => {
    speechService.subscribeState((listening, speaking) => {
      setIsListening(listening);
      setIsSpeaking(speaking);
    });
  }, []);

  // Handle incoming voice prompt
  const handleProcessUserVoicePrompt = useCallback(async (promptText: string) => {
    if (!promptText.trim()) return;

    // Add user message
    const userMsg: VoiceMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsGenerating(true);
    setCurrentTranscript('');

    try {
      const result = await fitnessAI.handleVoiceAssistantQuery(promptText);

      // Add assistant message
      const assistantMsg: VoiceMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        text: result.displayText,
        timestamp: new Date(),
        category: result.actionType,
        actionData: result.data ? { type: result.actionType as any, data: result.data } : undefined
      };

      setMessages(prev => [...prev, assistantMsg]);

      // If a diet plan was returned, update diet state
      if (result.actionType === 'diet_plan' && result.data?.meals) {
        setCurrentDietPlan(result.data);
      } else if (result.actionType === 'workout' && result.data?.exercises) {
        setCurrentWorkout(result.data);
      }

      // Voice read the response
      if (result.spokenResponse) {
        speechService.speak(result.spokenResponse);
      }
    } catch (err) {
      console.warn('Voice query error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  // Voice recognition toggle
  const handleToggleVoice = useCallback(() => {
    if (isListening) {
      speechService.stopListening();
    } else {
      speechService.stopSpeaking();
      setCurrentTranscript('');
      const started = speechService.startListening((event: SpeechRecognitionResultEvent) => {
        setCurrentTranscript(event.transcript);
        if (event.isFinal && event.transcript.trim()) {
          speechService.stopListening();
          handleProcessUserVoicePrompt(event.transcript.trim());
        }
      });

      if (!started) {
        // Speech recognition not supported in this browser -> fallback guidance
        setMessages(prev => [
          ...prev,
          {
            id: `fallback-${Date.now()}`,
            sender: 'assistant',
            text: "Microphone access is not supported or was blocked. You can type any fitness, diet, or workout query in the box below!",
            timestamp: new Date()
          }
        ]);
      }
    }
  }, [isListening, handleProcessUserVoicePrompt]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-yellow-400 selection:text-black">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isListening={isListening}
        isSpeaking={isSpeaking}
        onToggleVoice={handleToggleVoice}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      {/* Main Content Body */}
      <main className="flex-1">
        
        {/* If on Assistant tab, show Hero + Assistant Hub */}
        {activeTab === 'assistant' && (
          <>
            <HeroSection
              isListening={isListening}
              isSpeaking={isSpeaking}
              onStartListening={handleToggleVoice}
              onSelectPrompt={handleProcessUserVoicePrompt}
              onNavigateTab={(tab) => {
                setActiveTab(tab);
              }}
            />

            <VoiceAssistantModal
              messages={messages}
              isListening={isListening}
              isSpeaking={isSpeaking}
              currentTranscript={currentTranscript}
              isGenerating={isGenerating}
              onSendMessage={handleProcessUserVoicePrompt}
              onToggleVoice={handleToggleVoice}
              onSelectDietPlan={(plan) => setCurrentDietPlan(plan)}
              onSelectWorkout={(workout) => setCurrentWorkout(workout)}
              setActiveTab={setActiveTab}
            />
          </>
        )}

        {/* Diet Chart Creator Tab */}
        {activeTab === 'diet_creator' && (
          <DietChartCreator
            currentPlan={currentDietPlan}
            setCurrentPlan={setCurrentDietPlan}
            isSpeaking={isSpeaking}
          />
        )}

        {/* Diet Simplifier Tab */}
        {activeTab === 'diet_simplifier' && (
          <DietSimplifier
            isSpeaking={isSpeaking}
          />
        )}

        {/* Step-by-Step Workout Coach Tab */}
        {activeTab === 'workout_coach' && (
          <WorkoutCoach
            currentRoutine={currentWorkout}
            setCurrentRoutine={setCurrentWorkout}
            isSpeaking={isSpeaking}
          />
        )}

      </main>

      {/* Voice Help Drawer/Modal */}
      <VoiceCommandsHelp
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        onSelectCommand={(cmd) => {
          handleProcessUserVoicePrompt(cmd);
          setActiveTab('assistant');
        }}
      />

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenVoice={handleToggleVoice}
      />

    </div>
  );
}

export default App;
