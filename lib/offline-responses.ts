import type { Language } from "./translations"

export interface OfflineResponse {
  query: string[]
  responses: Record<Language, string>
  category: string
}

export const offlineResponses: OfflineResponse[] = [
  {
    query: ["weather", "मौसम", "हवामान", "ਮੌਸਮ"],
    responses: {
      hi: "मुझे खुशी होगी कि मैं आपको मौसम की जानकारी दूं, लेकिन अभी इंटरनेट कनेक्शन नहीं है। जैसे ही कनेक्शन वापस आएगा, मैं आपको ताज़ा मौसम की जानकारी दूंगा।",
      en: "I'd be happy to provide weather information, but there's no internet connection right now. As soon as we're back online, I'll get you the latest weather updates.",
      pa: "ਮੈਂ ਤੁਹਾਨੂੰ ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਦੇਣ ਵਿੱਚ ਖੁਸ਼ ਹੋਵਾਂਗਾ, ਪਰ ਇਸ ਸਮੇਂ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਨਹੀਂ ਹੈ।",
      gu: "હું તમને હવામાનની માહિતી આપવામાં ખુશ થઈશ, પરંતુ અત્યારે ઇન્ટરનેટ કનેક્શન નથી.",
      ta: "வானிலை தகவல்களை வழங்க நான் மகிழ்ச்சியடைவேன், ஆனால் இப்போது இணைய இணைப்பு இல்லை.",
      te: "వాతావరణ సమాచారం అందించడంలో నేను సంతోషిస్తాను, కానీ ప్రస్తుతం ఇంటర్నెట్ కనెక్షన్ లేదు.",
      bn: "আমি আবহাওয়ার তথ্য প্রদান করতে খুশি হব, কিন্তু এখন ইন্টারনেট সংযোগ নেই।",
      mr: "मला हवामानाची माहिती देण्यात आनंद होईल, परंतु सध्या इंटरनेट कनेक्शन नाही।",
    },
    category: "weather",
  },
  {
    query: ["rice", "धान", "चावल", "ਚਾਵਲ"],
    responses: {
      hi: "धान की खेती के बारे में: यह खरीफ की मुख्य फसल है। बुआई जून-जुलाई में करते हैं। अधिक पानी की जरूरत होती है। मुख्य रोग: ब्लास्ट, ब्राउन स्पॉट। अधिक जानकारी के लिए इंटरनेट कनेक्शन का इंतज़ार करें।",
      en: "About rice cultivation: It's a major Kharif crop. Sowing time is June-July. Requires high water. Main diseases: Blast, Brown Spot. Wait for internet connection for more detailed information.",
      pa: "ਚਾਵਲ ਦੀ ਖੇਤੀ ਬਾਰੇ: ਇਹ ਖਰੀਫ ਦੀ ਮੁੱਖ ਫਸਲ ਹੈ। ਬੀਜਣ ਦਾ ਸਮਾਂ ਜੂਨ-ਜੁਲਾਈ ਹੈ।",
      gu: "ચોખાની ખેતી વિશે: આ ખરીફની મુખ્ય પાક છે. વાવણીનો સમય જૂન-જુલાઈ છે.",
      ta: "அரிசி சாகுபடி பற்றி: இது கரீஃப் பருவத்தின் முக்கிய பயிர். விதைப்பு காலம் ஜூன்-ஜூலை.",
      te: "వరి సాగు గురించి: ఇది ఖరీఫ్ ప్రధాన పంట. విత్తనాల కాలం జూన్-జూలై.",
      bn: "ধান চাষ সম্পর্কে: এটি খরিফের প্রধান ফসল। বপনের সময় জুন-জুলাই।",
      mr: "तांदूळ लागवडीबद्दल: हे खरीप हंगामातील मुख्य पीक आहे. पेरणीचा काळ जून-जुलै.",
    },
    category: "crops",
  },
  {
    query: ["wheat", "गेहूं", "ਕਣਕ"],
    responses: {
      hi: "गेहूं की खेती: यह रबी की मुख्य फसल है। बुआई नवंबर-दिसंबर में करते हैं। मध्यम पानी की जरूरत। मुख्य रोग: रस्ट, स्मट। बाजार भाव लगभग ₹2000-2100 प्रति क्विंटल।",
      en: "Wheat cultivation: Major Rabi crop. Sowing time November-December. Medium water requirement. Main diseases: Rust, Smut. Market price around ₹2000-2100 per quintal.",
      pa: "ਕਣਕ ਦੀ ਖੇਤੀ: ਰਬੀ ਦੀ ਮੁੱਖ ਫਸਲ। ਬੀਜਣ ਦਾ ਸਮਾਂ ਨਵੰਬਰ-ਦਸੰਬਰ।",
      gu: "ઘઉંની ખેતી: રબીની મુખ્ય પાક. વાવણીનો સમય નવેમ્બર-ડિસેમ્બર.",
      ta: "கோதுமை சாகுபடி: ரபி பருவத்தின் முக்கிய பயிர். விதைப்பு காலம் நவம்பர்-டிசம்பர்.",
      te: "గోధుమ సాగు: రబీ ప్రధాన పంట. విత్తనాల కాలం నవంబర్-డిసెంబర్.",
      bn: "গম চাষ: রবির প্রধান ফসল। বপনের সময় নভেম্বর-ডিসেম্বর।",
      mr: "गहू लागवड: रब्बीचे मुख्य पीक. पेरणीचा काळ नोव्हेंबर-डिसेंबर.",
    },
    category: "crops",
  },
  {
    query: ["irrigation", "सिंचाई", "ਸਿੰਚਾਈ"],
    responses: {
      hi: "सिंचाई की सलाह: फसल की अवस्था के अनुसार पानी दें। धान में 2-5 सेमी पानी रखें। गेहूं में CRI अवस्था में सिंचाई जरूरी। ड्रिप सिंचाई से पानी की बचत होती है।",
      en: "Irrigation advice: Water according to crop stage. Maintain 2-5cm water in rice fields. Critical irrigation at CRI stage for wheat. Drip irrigation saves water.",
      pa: "ਸਿੰਚਾਈ ਦੀ ਸਲਾਹ: ਫਸਲ ਦੀ ਅਵਸਥਾ ਅਨੁਸਾਰ ਪਾਣੀ ਦਿਓ।",
      gu: "સિંચાઈની સલાહ: પાકની અવસ્થા અનુસાર પાણી આપો.",
      ta: "நீர்ப்பாசன ஆலோசனை: பயிரின் நிலைக்கு ஏற்ப தண்ணீர் கொடுங்கள்.",
      te: "నీటిపారుదల సలహా: పంట దశకు అనుగుణంగా నీరు ఇవ్వండి.",
      bn: "সেচের পরামর্শ: ফসলের অবস্থা অনুযায়ী পানি দিন।",
      mr: "सिंचनाचा सल्ला: पिकाच्या अवस्थेनुसार पाणी द्या.",
    },
    category: "irrigation",
  },
]

export function getOfflineResponse(query: string, language: Language): string | null {
  const normalizedQuery = query.toLowerCase()

  for (const response of offlineResponses) {
    if (response.query.some((keyword) => normalizedQuery.includes(keyword.toLowerCase()))) {
      return response.responses[language] || response.responses.en
    }
  }

  return null
}
