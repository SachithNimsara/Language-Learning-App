// Text-to-Speech utility using Web Speech API
export const speakText = (text: string, lang: string = 'es-ES'): void => {
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map language codes to speech synthesis voices
    const langMap: Record<string, string> = {
      'es': 'es-ES',
      'fr': 'fr-FR',
      'de': 'de-DE',
      'it': 'it-IT',
      'pt': 'pt-PT',
      'ja': 'ja-JP',
    };

    utterance.lang = langMap[lang] || lang;
    utterance.rate = 0.9; // Slightly slower for learning
    utterance.pitch = 1;
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
  } else {
    console.warn('Text-to-speech not supported in this browser');
  }
};

export const stopSpeaking = (): void => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

// Get available voices for a language
export const getVoices = (lang: string): SpeechSynthesisVoice[] => {
  if ('speechSynthesis' in window) {
    const voices = window.speechSynthesis.getVoices();
    return voices.filter(voice => voice.lang.startsWith(lang));
  }
  return [];
};
