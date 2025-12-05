// ============================================
// OFFLINE VOICE INPUT/OUTPUT SERVICE
// ============================================

class VoiceServiceEngine {
  constructor() {
    this.recognition = null;
    this.synthesis = window.speechSynthesis;
    this.isListening = false;
    this.voices = [];
    this.initRecognition();
    this.loadVoices();
  }

  initRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;
    }
  }

  loadVoices() {
    const loadVoicesHandler = () => {
      this.voices = this.synthesis.getVoices();
    };
    
    loadVoicesHandler();
    if (this.synthesis.onvoiceschanged !== undefined) {
      this.synthesis.onvoiceschanged = loadVoicesHandler;
    }
  }

  // Get voice for specific language
  getVoiceForLanguage(lang) {
    const langMap = {
      'en': ['en-US', 'en-GB', 'en-IN', 'en'],
      'hi': ['hi-IN', 'hi', 'Hindi'],
      'kn': ['kn-IN', 'kn', 'Kannada']
    };

    const preferredLangs = langMap[lang] || langMap['en'];
    
    for (const preferred of preferredLangs) {
      const voice = this.voices.find(v => 
        v.lang.includes(preferred) || v.name.toLowerCase().includes(preferred.toLowerCase())
      );
      if (voice) return voice;
    }
    
    // Fallback to any available voice
    return this.voices[0];
  }

  // Start speech recognition
  startListening(language = 'en', onResult, onError, onEnd) {
    if (!this.recognition) {
      onError?.({ error: 'Speech recognition not supported' });
      return false;
    }

    const langMap = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'kn': 'kn-IN'
    };

    this.recognition.lang = langMap[language] || 'en-US';
    
    let finalTranscript = '';

    this.recognition.onresult = (event) => {
      let interimTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }
      
      onResult?.({
        finalTranscript,
        interimTranscript,
        isFinal: event.results[event.results.length - 1]?.isFinal
      });
    };

    this.recognition.onerror = (event) => {
      this.isListening = false;
      onError?.(event);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      onEnd?.(finalTranscript);
    };

    try {
      this.recognition.start();
      this.isListening = true;
      return true;
    } catch (e) {
      onError?.({ error: e.message });
      return false;
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  // Text to Speech
  speak(text, language = 'en', onEnd) {
    if (!this.synthesis) {
      console.error('Speech synthesis not supported');
      return;
    }

    // Cancel any ongoing speech
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voice = this.getVoiceForLanguage(language);
    
    if (voice) {
      utterance.voice = voice;
    }

    const langMap = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'kn': 'kn-IN'
    };
    
    utterance.lang = langMap[language] || 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onend = () => {
      onEnd?.();
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      onEnd?.();
    };

    this.synthesis.speak(utterance);
  }

  stopSpeaking() {
    if (this.synthesis) {
      this.synthesis.cancel();
    }
  }

  // Check if speech recognition is supported
  isRecognitionSupported() {
    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  }

  // Check if speech synthesis is supported
  isSynthesisSupported() {
    return 'speechSynthesis' in window;
  }

  // Get available languages for TTS
  getAvailableLanguages() {
    const languages = new Set();
    this.voices.forEach(voice => {
      const lang = voice.lang.split('-')[0];
      languages.add(lang);
    });
    return Array.from(languages);
  }
}

export const voiceService = new VoiceServiceEngine();
export default voiceService;