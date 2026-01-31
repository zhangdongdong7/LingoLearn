export function useSpeech() {
  const speak = (text: string, lang = 'en-US') => {
    if (!('speechSynthesis' in window)) return
    const utter = new SpeechSynthesisUtterance(text)
    utter.lang = lang
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utter)
  }

  return { speak }
}
