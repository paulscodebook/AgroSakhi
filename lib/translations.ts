export type Language = "hi" | "en" | "pa" | "gu" | "ta" | "te" | "bn" | "mr"

export interface Translations {
  // Header
  appTitle: string
  appSubtitle: string
  online: string
  offline: string

  // Quick Questions
  quickQuestions: string
  weatherUpdates: string
  cropAdvice: string
  financialHelp: string
  pestControl: string
  soilHealth: string
  marketPrices: string

  // Chat Interface
  welcomeMessage: string
  inputPlaceholder: string
  typing: string
  offlineMode: string

  // Categories
  weather: string
  crops: string
  finance: string
  pests: string
  soil: string
  market: string

  // Common Actions
  send: string
  voice: string
  language: string
}

export const translations: Record<Language, Translations> = {
  hi: {
    appTitle: "कृषि सलाहकार",
    appSubtitle: "आपका डिजिटल कृषि मित्र",
    online: "ऑनलाइन",
    offline: "ऑफलाइन",
    quickQuestions: "त्वरित प्रश्न:",
    weatherUpdates: "मौसम की जानकारी",
    cropAdvice: "फसल की सलाह",
    financialHelp: "वित्तीय सहायता",
    pestControl: "कीट नियंत्रण",
    soilHealth: "मिट्टी की जांच",
    marketPrices: "बाजार भाव",
    welcomeMessage: "नमस्ते! आपकी फसल से जुड़ी सभी जानकारियों के लिए मैं यहाँ हूँ। कैसे मदद कर सकता हूँ?",
    inputPlaceholder: "अपना प्रश्न यहाँ लिखें...",
    typing: "टाइप कर रहा है...",
    offlineMode: "ऑफलाइन मोड - संदेश सहेजे जा रहे हैं",
    weather: "मौसम",
    crops: "फसल",
    finance: "वित्त",
    pests: "कीट",
    soil: "मिट्टी",
    market: "बाजार",
    send: "भेजें",
    voice: "आवाज़",
    language: "भाषा",
  },
  en: {
    appTitle: "Agri Advisor",
    appSubtitle: "Your Digital Farm Assistant",
    online: "Online",
    offline: "Offline",
    quickQuestions: "Quick Questions:",
    weatherUpdates: "Weather Updates",
    cropAdvice: "Crop Advice",
    financialHelp: "Financial Help",
    pestControl: "Pest Control",
    soilHealth: "Soil Health",
    marketPrices: "Market Prices",
    welcomeMessage: "Hello! I'm here to help you with all your farming queries. How can I assist you today?",
    inputPlaceholder: "Type your question here...",
    typing: "Typing...",
    offlineMode: "Offline Mode - Messages will be sent when online",
    weather: "Weather",
    crops: "Crops",
    finance: "Finance",
    pests: "Pests",
    soil: "Soil",
    market: "Market",
    send: "Send",
    voice: "Voice",
    language: "Language",
  },
  pa: {
    appTitle: "ਖੇਤੀ ਸਲਾਹਕਾਰ",
    appSubtitle: "ਤੁਹਾਡਾ ਡਿਜੀਟਲ ਖੇਤੀ ਮਿੱਤਰ",
    online: "ਆਨਲਾਈਨ",
    offline: "ਆਫਲਾਈਨ",
    quickQuestions: "ਤੁਰੰਤ ਸਵਾਲ:",
    weatherUpdates: "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ",
    cropAdvice: "ਫਸਲ ਦੀ ਸਲਾਹ",
    financialHelp: "ਵਿੱਤੀ ਸਹਾਇਤਾ",
    pestControl: "ਕੀੜੇ ਨਿਯੰਤਰਣ",
    soilHealth: "ਮਿੱਟੀ ਦੀ ਜਾਂਚ",
    marketPrices: "ਮਾਰਕੀਟ ਰੇਟ",
    welcomeMessage: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡੇ ਖੇਤੀ ਸੰਬੰਧੀ ਸਾਰੇ ਸਵਾਲਾਂ ਦੀ ਮਦਦ ਲਈ ਹਾਂ। ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
    inputPlaceholder: "ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ...",
    typing: "ਟਾਈਪ ਕਰ ਰਿਹਾ ਹੈ...",
    offlineMode: "ਆਫਲਾਈਨ ਮੋਡ - ਸੰਦੇਸ਼ ਸੇਵ ਹੋ ਰਹੇ ਹਨ",
    weather: "ਮੌਸਮ",
    crops: "ਫਸਲ",
    finance: "ਵਿੱਤ",
    pests: "ਕੀੜੇ",
    soil: "ਮਿੱਟੀ",
    market: "ਮਾਰਕੀਟ",
    send: "ਭੇਜੋ",
    voice: "ਆਵਾਜ਼",
    language: "ਭਾਸ਼ਾ",
  },
  gu: {
    appTitle: "કૃષિ સલાહકાર",
    appSubtitle: "તમારો ડિજિટલ ખેતી મિત્ર",
    online: "ઓનલાઇન",
    offline: "ઓફલાઇન",
    quickQuestions: "ઝડપી પ્રશ્નો:",
    weatherUpdates: "હવામાન અપડેટ",
    cropAdvice: "પાકની સલાહ",
    financialHelp: "નાણાકીય સહાય",
    pestControl: "જંતુ નિયંત્રણ",
    soilHealth: "માટીની તપાસ",
    marketPrices: "બજાર ભાવ",
    welcomeMessage: "નમસ્તે! હું તમારા ખેતીના તમામ પ્રશ્નોમાં મદદ કરવા અહીં છું. કેવી રીતે મદદ કરી શકું?",
    inputPlaceholder: "તમારો પ્રશ્ન અહીં લખો...",
    typing: "ટાઇપ કરી રહ્યા છે...",
    offlineMode: "ઓફલાઇન મોડ - સંદેશા સેવ થઈ રહ્યા છે",
    weather: "હવામાન",
    crops: "પાક",
    finance: "નાણાં",
    pests: "જંતુ",
    soil: "માટી",
    market: "બજાર",
    send: "મોકલો",
    voice: "અવાજ",
    language: "ભાષા",
  },
  ta: {
    appTitle: "விவசாய ஆலோசகர்",
    appSubtitle: "உங்கள் டிஜிட்டல் விவசாய நண்பர்",
    online: "ஆன்லைன்",
    offline: "ஆஃப்லைன்",
    quickQuestions: "விரைவு கேள்விகள்:",
    weatherUpdates: "வானிலை தகவல்",
    cropAdvice: "பயிர் ஆலோசனை",
    financialHelp: "நிதி உதவி",
    pestControl: "பூச்சி கட்டுப்பாடு",
    soilHealth: "மண் பரிசோதனை",
    marketPrices: "சந்தை விலை",
    welcomeMessage: "வணக்கம்! உங்கள் விவசாய கேள்விகளுக்கு உதவ நான் இங்கே இருக்கிறேன். எப்படி உதவ முடியும்?",
    inputPlaceholder: "உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்...",
    typing: "தட்டச்சு செய்கிறது...",
    offlineMode: "ஆஃப்லைன் பயன்முறை - செய்திகள் சேமிக்கப்படுகின்றன",
    weather: "வானிலை",
    crops: "பயிர்கள்",
    finance: "நிதி",
    pests: "பூச்சிகள்",
    soil: "மண்",
    market: "சந்தை",
    send: "அனுப்பு",
    voice: "குரல்",
    language: "மொழி",
  },
  te: {
    appTitle: "వ్యవసాయ సలహాదారు",
    appSubtitle: "మీ డిజిటల్ వ్యవసాయ మిత్రుడు",
    online: "ఆన్‌లైన్",
    offline: "ఆఫ్‌లైన్",
    quickQuestions: "త్వరిత ప్రశ్నలు:",
    weatherUpdates: "వాతావరణ సమాచారం",
    cropAdvice: "పంట సలహా",
    financialHelp: "ఆర్థిక సహాయం",
    pestControl: "కీటక నియంత్రణ",
    soilHealth: "మట్టి పరీక్ష",
    marketPrices: "మార్కెట్ ధరలు",
    welcomeMessage: "నమస్కారం! మీ వ్యవసాయ ప్రశ్నలన్నింటికీ సహాయం చేయడానికి నేను ఇక్కడ ఉన్నాను. ఎలా సహాయం చేయగలను?",
    inputPlaceholder: "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
    typing: "టైప్ చేస్తోంది...",
    offlineMode: "ఆఫ్‌లైన్ మోడ్ - సందేశాలు సేవ్ అవుతున్నాయి",
    weather: "వాతావరణం",
    crops: "పంటలు",
    finance: "ఆర్థికం",
    pests: "కీటకాలు",
    soil: "మట్టి",
    market: "మార్కెట్",
    send: "పంపు",
    voice: "వాయిస్",
    language: "భాష",
  },
  bn: {
    appTitle: "কৃষি পরামর্শদাতা",
    appSubtitle: "আপনার ডিজিটাল কৃষি বন্ধু",
    online: "অনলাইন",
    offline: "অফলাইন",
    quickQuestions: "দ্রুত প্রশ্ন:",
    weatherUpdates: "আবহাওয়ার তথ্য",
    cropAdvice: "ফসলের পরামর্শ",
    financialHelp: "আর্থিক সহায়তা",
    pestControl: "পোকা নিয়ন্ত্রণ",
    soilHealth: "মাটি পরীক্ষা",
    marketPrices: "বাজার দর",
    welcomeMessage: "নমস্কার! আমি আপনার কৃষি সংক্রান্ত সব প্রশ্নের সাহায্য করতে এখানে আছি। কীভাবে সাহায্য করতে পারি?",
    inputPlaceholder: "আপনার প্রশ্ন এখানে লিখুন...",
    typing: "টাইপ করছে...",
    offlineMode: "অফলাইন মোড - বার্তা সেভ হচ্ছে",
    weather: "আবহাওয়া",
    crops: "ফসল",
    finance: "অর্থ",
    pests: "পোকা",
    soil: "মাটি",
    market: "বাজার",
    send: "পাঠান",
    voice: "কণ্ঠস্বর",
    language: "ভাষা",
  },
  mr: {
    appTitle: "कृषी सल्लागार",
    appSubtitle: "तुमचा डिजिटल शेती मित्र",
    online: "ऑनलाइन",
    offline: "ऑफलाइन",
    quickQuestions: "त्वरित प्रश्न:",
    weatherUpdates: "हवामान माहिती",
    cropAdvice: "पीक सल्ला",
    financialHelp: "आर्थिक मदत",
    pestControl: "कीड नियंत्रण",
    soilHealth: "माती तपासणी",
    marketPrices: "बाजार भाव",
    welcomeMessage: "नमस्कार! मी तुमच्या शेतीशी संबंधित सर्व प्रश्नांसाठी येथे आहे. कशी मदत करू शकतो?",
    inputPlaceholder: "तुमचा प्रश्न येथे लिहा...",
    typing: "टाइप करत आहे...",
    offlineMode: "ऑफलाइन मोड - संदेश सेव्ह होत आहेत",
    weather: "हवामान",
    crops: "पिके",
    finance: "वित्त",
    pests: "कीड",
    soil: "माती",
    market: "बाजार",
    send: "पाठवा",
    voice: "आवाज",
    language: "भाषा",
  },
}

export const languageNames: Record<Language, string> = {
  hi: "हिंदी",
  en: "English",
  pa: "ਪੰਜਾਬੀ",
  gu: "ગુજરાતી",
  ta: "தமிழ்",
  te: "తెలుగు",
  bn: "বাংলা",
  mr: "मराठी",
}

export function getTranslation(language: Language): Translations {
  return translations[language] || translations.en
}

export function detectLanguage(text: string): Language {
  // Simple language detection based on script
  const devanagariRegex = /[\u0900-\u097F]/
  const bengaliRegex = /[\u0980-\u09FF]/
  const gujaratiRegex = /[\u0A80-\u0AFF]/
  const gurmukhiRegex = /[\u0A00-\u0A7F]/
  const tamilRegex = /[\u0B80-\u0BFF]/
  const teluguRegex = /[\u0C00-\u0C7F]/

  if (devanagariRegex.test(text)) {
    // Could be Hindi or Marathi - default to Hindi
    return "hi"
  } else if (bengaliRegex.test(text)) {
    return "bn"
  } else if (gujaratiRegex.test(text)) {
    return "gu"
  } else if (gurmukhiRegex.test(text)) {
    return "pa"
  } else if (tamilRegex.test(text)) {
    return "ta"
  } else if (teluguRegex.test(text)) {
    return "te"
  }

  return "en" // Default to English
}
