import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const LANG_KEY = "nayabandhu-language";
const CACHE_PREFIX = "nayabandhu-tr-";
const HTML_LANG: Record<string, string> = { English: "en", Kannada: "kn", Hindi: "hi", Tamil: "ta", Telugu: "te", Malayalam: "ml" };
type SupportedLanguage = keyof typeof HTML_LANG;

const INSTANT_TRANSLATIONS: Partial<Record<SupportedLanguage, Record<string, string>>> = {
  Kannada: {
    Roadmaps: "ಮಾರ್ಗಸೂಚಿಗಳು", Learn: "ಕಲಿಯಿರಿ", Documents: "ದಾಖಲೆಗಳು", "Emergency rights": "ತುರ್ತು ಹಕ್ಕುಗಳು", Admin: "ನಿರ್ವಾಹಕ", "Open chat": "ಚಾಟ್ ತೆರೆಯಿರಿ", "Sign in": "ಸೈನ್ ಇನ್",
    "Nyaya · Bandhu — a friend in justice": "ನ್ಯಾಯ · ಬಂಧು — ನ್ಯಾಯದ ಸ್ನೇಹಿತ", "Know your rights.": "ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ.", "In your language.": "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, ಗ್ರಾಹಕ ದೂರುಗಳು, ಬಾಡಿಗೆದಾರರ ವಿವಾದಗಳು, ಸೈಬರ್ ವಂಚನೆ ಮತ್ತು ಮಹಿಳಾ ಸುರಕ್ಷತೆ ಕುರಿತು ಕೇಳಿ — ಸ್ಪಷ್ಟವಾದ, ಹಂತ ಹಂತದ ಉತ್ತರ ಪಡೆಯಿರಿ.",
    "Ask a question": "ಪ್ರಶ್ನೆ ಕೇಳಿ", "In danger right now?": "ಈಗ ಅಪಾಯದಲ್ಲಿದ್ದೀರಾ?", "What can I help with?": "ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?", "Legal Roadmap Generator": "ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿ", "Legal Document Analyzer": "ಕಾನೂನು ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ",
    "Short, plain-language guides to the topics people ask about most.": "ಜನರು ಹೆಚ್ಚಾಗಿ ಕೇಳುವ ವಿಷಯಗಳ ಕುರಿತು ಸರಳ ಮಾರ್ಗದರ್ಶಿಗಳು.", "Your rights if detained or arrested": "ಬಂಧನ ಅಥವಾ ವಶದಲ್ಲಿರುವಾಗ ನಿಮ್ಮ ಹಕ್ಕುಗಳು", "Keep this page handy": "ಈ ಪುಟವನ್ನು ಕೈಯಲ್ಲಿರಿಸಿಕೊಳ್ಳಿ",
    "How can I help you today?": "ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?", "Reply in": "ಉತ್ತರಿಸುವ ಭಾಷೆ", "Looking into the law…": "ಕಾನೂನನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…", "Read it for me": "ನನಗಾಗಿ ಓದಿ",
    "Click or drop a PDF here": "PDF ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಇಲ್ಲಿ ಬಿಡಿ", "PDF only, up to 10 MB": "PDF ಮಾತ್ರ, ಗರಿಷ್ಠ 10 MB", "Analyse document": "ದಾಖಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ", "Reading your document…": "ನಿಮ್ಮ ದಾಖಲೆಯನ್ನು ಓದಲಾಗುತ್ತಿದೆ…",
    "Sign in to save chats": "ಚಾಟ್‌ಗಳನ್ನು ಉಳಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ", "Your conversations are private and saved to your account.": "ನಿಮ್ಮ ಸಂಭಾಷಣೆಗಳು ಖಾಸಗಿಯಾಗಿದ್ದು ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತವೆ.",
    "This information is educational and not a substitute for professional legal advice.": "ಈ ಮಾಹಿತಿ ಶಿಕ್ಷಣದ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ; ವೃತ್ತಿಪರ ಕಾನೂನು ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu ಒಂದು AI ಸಹಾಯಕ, ವಕೀಲರಲ್ಲ. ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ಪ್ರಕರಣಕ್ಕಾಗಿ ವಕೀಲರನ್ನು ಅಥವಾ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  },
  Hindi: {
    Roadmaps: "मार्गदर्शिकाएँ", Learn: "सीखें", Documents: "दस्तावेज़", "Emergency rights": "आपातकालीन अधिकार", Admin: "व्यवस्थापक", "Open chat": "चैट खोलें", "Sign in": "लॉग इन करें",
    "Nyaya · Bandhu — a friend in justice": "न्याय · बंधु — न्याय का साथी", "Know your rights.": "अपने अधिकार जानें।", "In your language.": "आपकी भाषा में।",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, उपभोक्ता शिकायतों, किरायेदार विवादों, साइबर धोखाधड़ी और महिलाओं की सुरक्षा के बारे में पूछें—स्पष्ट, चरण-दर-चरण उत्तर पाएँ।",
    "Ask a question": "सवाल पूछें", "In danger right now?": "क्या आप अभी खतरे में हैं?", "What can I help with?": "मैं आपकी क्या मदद करूँ?", "Legal Roadmap Generator": "कानूनी प्रक्रिया मार्गदर्शिका", "Legal Document Analyzer": "कानूनी दस्तावेज़ विश्लेषक",
    "Short, plain-language guides to the topics people ask about most.": "वे विषय जिनके बारे में लोग सबसे अधिक पूछते हैं—उन पर सरल मार्गदर्शिकाएँ।", "Your rights if detained or arrested": "हिरासत या गिरफ्तारी की स्थिति में आपके अधिकार", "Keep this page handy": "इस पृष्ठ को अपने पास रखें",
    "How can I help you today?": "आज मैं आपकी क्या मदद कर सकता हूँ?", "Reply in": "उत्तर की भाषा", "Looking into the law…": "कानून की जानकारी देखी जा रही है…", "Read it for me": "इसे मेरे लिए पढ़ें",
    "Click or drop a PDF here": "PDF चुनें या यहाँ छोड़ें", "PDF only, up to 10 MB": "केवल PDF, अधिकतम 10 MB", "Analyse document": "दस्तावेज़ का विश्लेषण करें", "Reading your document…": "आपका दस्तावेज़ पढ़ा जा रहा है…",
    "Sign in to save chats": "चैट सहेजने के लिए लॉग इन करें", "Your conversations are private and saved to your account.": "आपकी बातचीत निजी है और आपके खाते में सहेजी जाती है।",
    "This information is educational and not a substitute for professional legal advice.": "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है और पेशेवर कानूनी सलाह का विकल्प नहीं है।",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu एक AI सहायक है, वकील नहीं। अपने मामले के लिए किसी वकील या जिला विधिक सेवा प्राधिकरण से सलाह लें।",
  },
  Tamil: {
    Roadmaps: "வழிகாட்டிகள்", Learn: "கற்றுக்கொள்ளுங்கள்", Documents: "ஆவணங்கள்", "Emergency rights": "அவசரகால உரிமைகள்", Admin: "நிர்வாகம்", "Open chat": "உரையாடலைத் திறக்கவும்", "Sign in": "உள்நுழைக",
    "Nyaya · Bandhu — a friend in justice": "நியாய · பந்து — நீதியின் நண்பன்", "Know your rights.": "உங்கள் உரிமைகளை அறியுங்கள்.", "In your language.": "உங்கள் மொழியில்.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, நுகர்வோர் புகார்கள், வாடகைதாரர் தகராறுகள், இணைய மோசடி மற்றும் பெண்கள் பாதுகாப்பு பற்றி கேட்டு, தெளிவான படிப்படியான பதிலைப் பெறுங்கள்.",
    "Ask a question": "கேள்வி கேளுங்கள்", "In danger right now?": "இப்போது ஆபத்தில் உள்ளீர்களா?", "What can I help with?": "நான் எவ்வாறு உதவலாம்?", "Legal Roadmap Generator": "சட்ட நடைமுறை வழிகாட்டி", "Legal Document Analyzer": "சட்ட ஆவணப் பகுப்பாய்வி",
    "Short, plain-language guides to the topics people ask about most.": "மக்கள் அதிகம் கேட்கும் தலைப்புகளுக்கான எளிய வழிகாட்டிகள்.", "Your rights if detained or arrested": "காவலில் வைக்கப்பட்டால் அல்லது கைது செய்யப்பட்டால் உங்கள் உரிமைகள்", "Keep this page handy": "இந்தப் பக்கத்தை எளிதில் அணுகக்கூடியதாக வைத்திருங்கள்",
    "How can I help you today?": "இன்று நான் எவ்வாறு உதவலாம்?", "Reply in": "பதில் மொழி", "Looking into the law…": "சட்டம் சரிபார்க்கப்படுகிறது…", "Read it for me": "எனக்காக இதைப் படியுங்கள்",
    "Click or drop a PDF here": "PDF-ஐத் தேர்ந்தெடுக்கவும் அல்லது இங்கே விடவும்", "PDF only, up to 10 MB": "PDF மட்டும், அதிகபட்சம் 10 MB", "Analyse document": "ஆவணத்தைப் பகுப்பாய்வு செய்யுங்கள்", "Reading your document…": "உங்கள் ஆவணம் படிக்கப்படுகிறது…",
    "Sign in to save chats": "உரையாடல்களைச் சேமிக்க உள்நுழைக", "Your conversations are private and saved to your account.": "உங்கள் உரையாடல்கள் தனிப்பட்டவை; உங்கள் கணக்கில் சேமிக்கப்படும்.",
    "This information is educational and not a substitute for professional legal advice.": "இந்தத் தகவல் கல்வி நோக்கத்திற்கானது; தொழில்முறை சட்ட ஆலோசனைக்கு மாற்றாகாது.",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu ஒரு AI உதவியாளர்; வழக்கறிஞர் அல்ல. உங்கள் குறிப்பிட்ட வழக்கிற்கு வழக்கறிஞரையோ மாவட்ட சட்ட சேவைகள் ஆணையத்தையோ அணுகுங்கள்.",
  },
  Telugu: {
    Roadmaps: "మార్గదర్శకాలు", Learn: "నేర్చుకోండి", Documents: "పత్రాలు", "Emergency rights": "అత్యవసర హక్కులు", Admin: "నిర్వాహకుడు", "Open chat": "చాట్ తెరవండి", "Sign in": "సైన్ ఇన్ చేయండి",
    "Nyaya · Bandhu — a friend in justice": "న్యాయ · బంధు — న్యాయంలో తోడు", "Know your rights.": "మీ హక్కులను తెలుసుకోండి.", "In your language.": "మీ భాషలో.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, వినియోగదారుల ఫిర్యాదులు, అద్దె వివాదాలు, సైబర్ మోసం, మహిళల భద్రత గురించి అడిగి స్పష్టమైన దశలవారీ సమాధానం పొందండి.",
    "Ask a question": "ప్రశ్న అడగండి", "In danger right now?": "ఇప్పుడు ప్రమాదంలో ఉన్నారా?", "What can I help with?": "నేను మీకు ఎలా సహాయపడగలను?", "Legal Roadmap Generator": "న్యాయ ప్రక్రియ మార్గదర్శి", "Legal Document Analyzer": "న్యాయ పత్రాల విశ్లేషణ",
    "Short, plain-language guides to the topics people ask about most.": "ప్రజలు ఎక్కువగా అడిగే అంశాలపై సరళమైన మార్గదర్శకాలు.", "Your rights if detained or arrested": "నిర్బంధం లేదా అరెస్టు సమయంలో మీ హక్కులు", "Keep this page handy": "ఈ పేజీని అందుబాటులో ఉంచుకోండి",
    "How can I help you today?": "ఈ రోజు నేను మీకు ఎలా సహాయపడగలను?", "Reply in": "సమాధాన భాష", "Looking into the law…": "చట్టాన్ని పరిశీలిస్తున్నాం…", "Read it for me": "నా కోసం చదవండి",
    "Click or drop a PDF here": "PDF ఎంచుకోండి లేదా ఇక్కడ వదలండి", "PDF only, up to 10 MB": "PDF మాత్రమే, గరిష్ఠంగా 10 MB", "Analyse document": "పత్రాన్ని విశ్లేషించండి", "Reading your document…": "మీ పత్రాన్ని చదువుతున్నాం…",
    "Sign in to save chats": "చాట్‌లను భద్రపరచడానికి సైన్ ఇన్ చేయండి", "Your conversations are private and saved to your account.": "మీ సంభాషణలు ప్రైవేట్‌గా ఉంటాయి; మీ ఖాతాలో భద్రపరచబడతాయి.",
    "This information is educational and not a substitute for professional legal advice.": "ఈ సమాచారం విద్యా ప్రయోజనాల కోసం మాత్రమే; వృత్తిపరమైన న్యాయ సలహాకు ప్రత్యామ్నాయం కాదు.",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu ఒక AI సహాయకుడు, న్యాయవాది కాదు. మీ కేసు కోసం న్యాయవాదిని లేదా జిల్లా న్యాయ సేవల ప్రాధికార సంస్థను సంప్రదించండి.",
  },
  Malayalam: {
    Roadmaps: "വഴികാട്ടികൾ", Learn: "പഠിക്കുക", Documents: "രേഖകൾ", "Emergency rights": "അടിയന്തര അവകാശങ്ങൾ", Admin: "അഡ്മിൻ", "Open chat": "ചാറ്റ് തുറക്കുക", "Sign in": "സൈൻ ഇൻ ചെയ്യുക",
    "Nyaya · Bandhu — a friend in justice": "ന്യായ · ബന്ധു — നീതിയിലെ സുഹൃത്ത്", "Know your rights.": "നിങ്ങളുടെ അവകാശങ്ങൾ അറിയുക.", "In your language.": "നിങ്ങളുടെ ഭാഷയിൽ.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, ഉപഭോക്തൃ പരാതികൾ, വാടക തർക്കങ്ങൾ, സൈബർ തട്ടിപ്പ്, സ്ത്രീസുരക്ഷ എന്നിവയെക്കുറിച്ച് ചോദിച്ച് വ്യക്തമായ ഘട്ടംഘട്ടമായ മറുപടി നേടുക.",
    "Ask a question": "ചോദ്യം ചോദിക്കുക", "In danger right now?": "ഇപ്പോൾ അപകടത്തിലാണോ?", "What can I help with?": "എനിക്ക് എങ്ങനെ സഹായിക്കാം?", "Legal Roadmap Generator": "നിയമനടപടി വഴികാട്ടി", "Legal Document Analyzer": "നിയമരേഖാ വിശകലനം",
    "Short, plain-language guides to the topics people ask about most.": "ആളുകൾ കൂടുതലായി ചോദിക്കുന്ന വിഷയങ്ങളിലെ ലളിതമായ വഴികാട്ടികൾ.", "Your rights if detained or arrested": "കസ്റ്റഡിയിലാകുകയോ അറസ്റ്റ് ചെയ്യപ്പെടുകയോ ചെയ്താൽ നിങ്ങളുടെ അവകാശങ്ങൾ", "Keep this page handy": "ഈ പേജ് എളുപ്പം ലഭ്യമാക്കി വയ്ക്കുക",
    "How can I help you today?": "ഇന്ന് എനിക്ക് എങ്ങനെ സഹായിക്കാം?", "Reply in": "മറുപടി ഭാഷ", "Looking into the law…": "നിയമം പരിശോധിക്കുന്നു…", "Read it for me": "എനിക്കായി ഇത് വായിക്കുക",
    "Click or drop a PDF here": "PDF തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ ഇവിടെ ഇടുക", "PDF only, up to 10 MB": "PDF മാത്രം, പരമാവധി 10 MB", "Analyse document": "രേഖ വിശകലനം ചെയ്യുക", "Reading your document…": "നിങ്ങളുടെ രേഖ വായിക്കുന്നു…",
    "Sign in to save chats": "ചാറ്റുകൾ സംരക്ഷിക്കാൻ സൈൻ ഇൻ ചെയ്യുക", "Your conversations are private and saved to your account.": "നിങ്ങളുടെ സംഭാഷണങ്ങൾ സ്വകാര്യമാണ്; അക്കൗണ്ടിൽ സംരക്ഷിക്കപ്പെടും.",
    "This information is educational and not a substitute for professional legal advice.": "ഈ വിവരം വിദ്യാഭ്യാസ ആവശ്യത്തിനുള്ളതാണ്; പ്രൊഫഷണൽ നിയമോപദേശത്തിന് പകരമല്ല.",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu ഒരു AI സഹായിയാണ്, അഭിഭാഷകനല്ല. നിങ്ങളുടെ പ്രത്യേക കേസിനായി അഭിഭാഷകനെയോ ജില്ലാ നിയമസേവന അതോറിറ്റിയെയോ സമീപിക്കുക.",
  },
};

function isSupportedLanguage(value: string | null): value is SupportedLanguage {
  return value !== null && Object.prototype.hasOwnProperty.call(HTML_LANG, value);
}

function readCachedTranslations(language: SupportedLanguage): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(CACHE_PREFIX + language) || "{}");
    if (typeof stored !== "object" || stored === null || Array.isArray(stored)) return {};
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(stored)) {
      if (typeof value === "string") result[key] = value;
    }
    return result;
  } catch {
    return {};
  }
}

function writeCachedTranslations(language: SupportedLanguage, values: Record<string, string>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CACHE_PREFIX + language, JSON.stringify(values));
  } catch {
    // Translation still works for the current page when browser storage is unavailable.
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

type Ctx = { language: string; setLanguage: (l: string) => void; t: (s: string) => string };
const I18nContext = createContext<Ctx>({ language: "English", setLanguage: () => {}, t: (s) => s });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLang] = useState("English");
  const [dict, setDict] = useState<Record<string, string>>({});
  const activeLanguage = useRef<SupportedLanguage>("English");
  const pending = useRef<Set<string>>(new Set());
  const inflight = useRef<Set<string>>(new Set());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (isSupportedLanguage(saved) && saved !== "English") {
      activeLanguage.current = saved;
      setLang(saved);
      setDict(readCachedTranslations(saved));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language] ?? "en";
  }, [language]);

  const flush = useCallback(async (lang: string) => {
    if (!isSupportedLanguage(lang) || activeLanguage.current !== lang) return;
    const batchQueue = pending.current;
    const batchInflight = inflight.current;
    const strings = [...batchQueue].filter((s) => !batchInflight.has(s)).slice(0, 80);
    strings.forEach((s) => { batchQueue.delete(s); batchInflight.add(s); });
    if (!strings.length) return;
    const received: Record<string, string> = {};
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language: lang, strings }),
      });
      if (!res.ok || !res.body) return;
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      const applyLine = (line: string) => {
        if (activeLanguage.current !== lang || batchQueue !== pending.current) return;
        let parsed: unknown;
        try {
          parsed = JSON.parse(line);
        } catch {
          return;
        }
        if (!isRecord(parsed)) return;
        const translationIndex = parsed["index"];
        const translation = parsed["translation"];
        if (typeof translationIndex !== "number" || typeof translation !== "string" || !translation) return;
        const source = strings[translationIndex];
        if (!source) return;
        received[source] = translation;
        setDict((prev) => ({ ...prev, [source]: translation }));
      };
      for (;;) {
        const { done, value } = await reader.read();
        if (value) buffer += decoder.decode(value, { stream: true });
        if (done) {
          buffer += decoder.decode();
          if (buffer.trim()) applyLine(buffer.trim());
          break;
        }
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        lines.forEach((line) => { if (line.trim()) applyLine(line.trim()); });
      }
      if (Object.keys(received).length) {
        writeCachedTranslations(lang, { ...readCachedTranslations(lang), ...received });
      }
    } finally {
      strings.forEach((s) => batchInflight.delete(s));
      if (activeLanguage.current === lang && batchQueue === pending.current && pending.current.size) {
        timer.current = setTimeout(() => void flush(lang), 0);
      }
    }
  }, []);

  const setLanguage = useCallback((nextLanguage: string) => {
    if (!isSupportedLanguage(nextLanguage)) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    activeLanguage.current = nextLanguage;
    pending.current = new Set();
    inflight.current = new Set();
    setLang(nextLanguage);
    setDict(nextLanguage === "English" ? {} : readCachedTranslations(nextLanguage));
    try {
      window.localStorage.setItem(LANG_KEY, nextLanguage);
    } catch {
      // The selected language remains active for this page when storage is unavailable.
    }
  }, []);

  const t = useCallback(
    (s: string) => {
      if (language === "English" || !s) return s;
      const hit = dict[s] ?? INSTANT_TRANSLATIONS[language as SupportedLanguage]?.[s];
      if (hit) return hit;
      if (typeof window !== "undefined" && activeLanguage.current === language && !inflight.current.has(s) && !pending.current.has(s)) {
        pending.current.add(s);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => void flush(language), 0);
      }
      return s;
    },
    [language, dict, flush],
  );

  return <I18nContext.Provider value={{ language, setLanguage, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
export const useT = () => useContext(I18nContext).t;
