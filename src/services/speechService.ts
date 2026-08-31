// Speech Recognition & Speech Synthesis Service

export interface SpeechRecognitionResultEvent {
  transcript: string;
  isFinal: boolean;
}

class SpeechService {
  private recognition: any = null;
  private isListening: boolean = false;
  private isSpeaking: boolean = false;
  private onResultCallback: ((event: SpeechRecognitionResultEvent) => void) | null = null;
  private onStateChangeCallback: ((listening: boolean, speaking: boolean) => void) | null = null;
  private selectedVoice: SpeechSynthesisVoice | null = null;
  private speechRate: number = 1.0;
  private speechPitch: number = 1.0;
  private voicesLoaded: boolean = false;

  constructor() {
    this.initRecognition();
    this.initVoices();
  }

  private initRecognition() {
    if (typeof window === 'undefined') return;

    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionClass) {
      this.recognition = new SpeechRecognitionClass();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.lang = 'en-US';

      this.recognition.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        if (this.onResultCallback) {
          if (finalTranscript) {
            this.onResultCallback({ transcript: finalTranscript.trim(), isFinal: true });
          } else if (interimTranscript) {
            this.onResultCallback({ transcript: interimTranscript.trim(), isFinal: false });
          }
        }
      };

      this.recognition.onerror = (event: any) => {
        console.warn('Speech recognition event:', event.error);
        if (event.error !== 'no-speech') {
          this.isListening = false;
          this.notifyState();
        }
      };

      this.recognition.onend = () => {
        this.isListening = false;
        this.notifyState();
      };
    }
  }

  private initVoices() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const load = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        this.voicesLoaded = true;
        // Prefer natural English voices (Google US English, Samantha, Daniel, Natural, Alex)
        const preferred = voices.find(v => 
          (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Karen')) && v.lang.startsWith('en')
        ) || voices.find(v => v.lang.startsWith('en')) || voices[0];
        
        if (preferred) {
          this.selectedVoice = preferred;
        }
      }
    };

    load();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  public isSupported(): { recognition: boolean; synthesis: boolean } {
    if (typeof window === 'undefined') return { recognition: false, synthesis: false };
    const recognition = !!((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
    const synthesis = 'speechSynthesis' in window;
    return { recognition, synthesis };
  }

  public startListening(onResult: (event: SpeechRecognitionResultEvent) => void): boolean {
    if (!this.recognition) {
      this.initRecognition();
      if (!this.recognition) return false;
    }

    // Stop speaking if currently speaking
    this.stopSpeaking();

    this.onResultCallback = onResult;
    try {
      this.recognition.start();
      this.isListening = true;
      this.notifyState();
      return true;
    } catch (e) {
      console.warn('Could not start recognition (already active?):', e);
      return false;
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
      this.isListening = false;
      this.notifyState();
    }
  }

  public speak(
    text: string, 
    options?: { 
      onStart?: () => void; 
      onEnd?: () => void;
      rate?: number;
      pitch?: number;
    }
  ): Promise<void> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !window.speechSynthesis) {
        options?.onEnd?.();
        resolve();
        return;
      }

      // Cancel any ongoing speech
      this.stopSpeaking();

      // Clean text of markdown asterisks/bullets for clean audio reading
      const cleanText = text
        .replace(/[*_#`~[\]]/g, '')
        .replace(/https?:\/\/\S+/g, '')
        .replace(/•/g, ', ')
        .trim();

      if (!cleanText) {
        options?.onEnd?.();
        resolve();
        return;
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      if (this.selectedVoice) {
        utterance.voice = this.selectedVoice;
      }
      utterance.rate = options?.rate ?? this.speechRate;
      utterance.pitch = options?.pitch ?? this.speechPitch;

      utterance.onstart = () => {
        this.isSpeaking = true;
        this.notifyState();
        options?.onStart?.();
      };

      utterance.onend = () => {
        this.isSpeaking = false;
        this.notifyState();
        options?.onEnd?.();
        resolve();
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis error:', e);
        this.isSpeaking = false;
        this.notifyState();
        options?.onEnd?.();
        resolve();
      };

      window.speechSynthesis.speak(utterance);
    });
  }

  public stopSpeaking() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      this.isSpeaking = false;
      this.notifyState();
    }
  }

  public setVoice(voice: SpeechSynthesisVoice) {
    this.selectedVoice = voice;
  }

  public getVoices(): SpeechSynthesisVoice[] {
    if (typeof window === 'undefined' || !window.speechSynthesis) return [];
    return window.speechSynthesis.getVoices();
  }

  public setRate(rate: number) {
    this.speechRate = Math.max(0.7, Math.min(1.5, rate));
  }

  public subscribeState(callback: (listening: boolean, speaking: boolean) => void) {
    this.onStateChangeCallback = callback;
  }

  private notifyState() {
    if (this.onStateChangeCallback) {
      this.onStateChangeCallback(this.isListening, this.isSpeaking);
    }
  }
}

export const speechService = new SpeechService();
