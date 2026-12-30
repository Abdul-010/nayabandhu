import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const LANG_KEY = "nayabandhu-language";
const CACHE_PREFIX = "nayabandhu-tr-";
const HTML_LANG: Record<string, string> = { English: "en", Kannada: "kn", Hindi: "hi", Tamil: "ta", Telugu: "te", Malayalam: "ml" };
type SupportedLanguage = keyof typeof HTML_LANG;

const INSTANT_TRANSLATIONS: Partial<Record<SupportedLanguage, Record<string, string>>> = {
  Kannada: {
    Roadmaps: "ಮಾರ್ಗಸೂಚಿಗಳು", Learn: "ಕಲಿಯಿರಿ", Documents: "ದಾಖಲೆಗಳು", "Emergency rights": "ತುರ್ತು ಹಕ್ಕುಗಳು", Admin: "ನಿರ್ವಾಹಕ", "Open chat": "ಚಾಟ್ ತೆರೆಯಿರಿ", "Sign in": "ಸೈನ್ ಇನ್",
    "Legal knowledge base": "ಕಾನೂನು ಜ್ಞಾನಕೋಶ", "Legal Roadmap Generator": "ಕಾನೂನು ಮಾರ್ಗದರ್ಶಿ", "Legal Document Analyzer": "ಕಾನೂನು ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ", "Roadmap generator": "ಮಾರ್ಗಸೂಚಿ ರಚನೆ", "Knowledge base": "ಜ್ಞಾನಕೋಶ", "Document analyzer": "ದಾಖಲೆ ವಿಶ್ಲೇಷಕ", "Sign out": "ಸೈನ್ ಔಟ್", Demo: "ಡೆಮೊ", "New conversation": "ಹೊಸ ಸಂಭಾಷಣೆ",
    "Nyaya · Bandhu — a friend in justice": "ನ್ಯಾಯ · ಬಂಧು — ನ್ಯಾಯದ ಸ್ನೇಹಿತ", "Know your rights.": "ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ.", "In your language.": "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, ಗ್ರಾಹಕ ದೂರುಗಳು, ಬಾಡಿಗೆದಾರರ ವಿವಾದಗಳು, ಸೈಬರ್ ವಂಚನೆ ಮತ್ತು ಮಹಿಳಾ ಸುರಕ್ಷತೆ ಕುರಿತು ಕೇಳಿ — ಸ್ಪಷ್ಟವಾದ, ಹಂತ ಹಂತದ ಉತ್ತರ ಪಡೆಯಿರಿ.",
    "Ask a question": "ಪ್ರಶ್ನೆ ಕೇಳಿ", "In danger right now?": "ಈಗ ಅಪಾಯದಲ್ಲಿದ್ದೀರಾ?", "What can I help with?": "ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?", "National Emergency": "ರಾಷ್ಟ್ರೀಯ ತುರ್ತುಸೇವೆ", "Women Helpline": "ಮಹಿಳಾ ಸಹಾಯವಾಣಿ", "Women in Distress": "ಸಂಕಷ್ಟದಲ್ಲಿರುವ ಮಹಿಳೆಯರು", "Cyber Crime": "ಸೈಬರ್ ಅಪರಾಧ", "Children in need of care or protection": "ಆರೈಕೆ ಅಥವಾ ರಕ್ಷಣೆಯ ಅಗತ್ಯವಿರುವ ಮಕ್ಕಳು", "Legal Aid (NALSA)": "ಕಾನೂನು ನೆರವು (NALSA)",
    "Rights Awareness": "ಹಕ್ಕುಗಳ ಅರಿವು", "Consumer Rights": "ಗ್ರಾಹಕರ ಹಕ್ಕುಗಳು", "Tenant Disputes": "ಬಾಡಿಗೆದಾರರ ವಿವಾದಗಳು", "Cyber Crime": "ಸೈಬರ್ ಅಪರಾಧ", "Women Safety": "ಮಹಿಳಾ ಸುರಕ್ಷತೆ", "FIR Assistance": "FIR ಸಹಾಯ", "RTI Assistance": "RTI ಸಹಾಯ", "Legal Guidance": "ಕಾನೂನು ಮಾರ್ಗದರ್ಶನ",
    "What are my basic fundamental rights as an Indian citizen?": "ಭಾರತೀಯ ನಾಗರಿಕನಾಗಿ ನನ್ನ ಮೂಲಭೂತ ಹಕ್ಕುಗಳು ಯಾವುವು?", "A shop sold me a defective product and refuses a refund. What can I do?": "ಅಂಗಡಿಯೊಂದು ದೋಷಪೂರಿತ ವಸ್ತು ಮಾರಿತು, ಹಣ ಹಿಂತಿರುಗಿಸಲು ನಿರಾಕರಿಸುತ್ತಿದೆ. ನಾನು ಏನು ಮಾಡಬಹುದು?", "My landlord is refusing to return my security deposit. What are my options?": "ಮನೆಮಾಲೀಕರು ಭದ್ರತಾ ಠೇವಣಿ ಹಿಂತಿರುಗಿಸಲು ನಿರಾಕರಿಸುತ್ತಿದ್ದಾರೆ. ನನ್ನ ಆಯ್ಕೆಗಳೇನು?", "Someone stole money from my bank account through an online fraud. What should I do?": "ಆನ್‌ಲೈನ್ ವಂಚನೆಯಿಂದ ನನ್ನ ಬ್ಯಾಂಕ್ ಖಾತೆಯ ಹಣ ಕಳವಾಗಿದೆ. ನಾನು ಏನು ಮಾಡಬೇಕು?", "What legal protections exist for women facing harassment at the workplace?": "ಕೆಲಸದ ಸ್ಥಳದಲ್ಲಿ ಕಿರುಕುಳ ಎದುರಿಸುವ ಮಹಿಳೆಯರಿಗೆ ಯಾವ ಕಾನೂನು ರಕ್ಷಣೆಗಳಿವೆ?", "How do I file an FIR, and what if the police refuse to register it?": "FIR ಹೇಗೆ ದಾಖಲಿಸಬೇಕು? ಪೊಲೀಸರು ದಾಖಲಿಸಲು ನಿರಾಕರಿಸಿದರೆ ಏನು ಮಾಡಬೇಕು?", "How do I file an RTI application to get information from a government office?": "ಸರ್ಕಾರಿ ಕಚೇರಿಯಿಂದ ಮಾಹಿತಿ ಪಡೆಯಲು RTI ಅರ್ಜಿ ಹೇಗೆ ಸಲ್ಲಿಸಬೇಕು?", "Where can I get free legal aid in India?": "ಭಾರತದಲ್ಲಿ ಉಚಿತ ಕಾನೂನು ನೆರವು ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?",
    "Police, fire, ambulance — anywhere in India": "ಭಾರತದಾದ್ಯಂತ ಪೊಲೀಸ್, ಅಗ್ನಿಶಾಮಕ, ಆಂಬುಲೆನ್ಸ್", "Harassment, violence or distress": "ಕಿರುಕುಳ, ಹಿಂಸೆ ಅಥವಾ ಸಂಕಷ್ಟ", "24×7 support and referral": "24×7 ನೆರವು ಮತ್ತು ಮಾರ್ಗದರ್ಶನ", "Report online financial fraud fast": "ಆನ್‌ಲೈನ್ ಹಣಕಾಸು ವಂಚನೆಯನ್ನು ತ್ವರಿತವಾಗಿ ವರದಿ ಮಾಡಿ", "Free legal services helpline": "ಉಚಿತ ಕಾನೂನು ಸೇವೆಗಳ ಸಹಾಯವಾಣಿ",
    "Short, plain-language guides to the topics people ask about most.": "ಜನರು ಹೆಚ್ಚಾಗಿ ಕೇಳುವ ವಿಷಯಗಳ ಕುರಿತು ಸರಳ ಮಾರ್ಗದರ್ಶಿಗಳು.", "Your rights if detained or arrested": "ಬಂಧನ ಅಥವಾ ವಶದಲ್ಲಿರುವಾಗ ನಿಮ್ಮ ಹಕ್ಕುಗಳು", "Keep this page handy": "ಈ ಪುಟವನ್ನು ಕೈಯಲ್ಲಿರಿಸಿಕೊಳ್ಳಿ",
    "Know the law": "ಕಾನೂನು ತಿಳಿಯಿರಿ", "Step by step": "ಹಂತ ಹಂತವಾಗಿ", "Describe your issue and get a clear filing roadmap: where to go, which documents you need, fees, timelines, and what to do if you are refused.": "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ; ಎಲ್ಲಿ ಹೋಗಬೇಕು, ಬೇಕಾದ ದಾಖಲೆಗಳು, ಶುಲ್ಕ, ಅವಧಿ ಮತ್ತು ನಿರಾಕರಿಸಿದರೆ ಏನು ಮಾಡಬೇಕು ಎಂಬ ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶಿ ಪಡೆಯಿರಿ.", "Your issue, e.g. Landlord not returning my security deposit": "ನಿಮ್ಮ ಸಮಸ್ಯೆ, ಉದಾ. ಮನೆಮಾಲೀಕರು ಭದ್ರತಾ ಠೇವಣಿ ಹಿಂತಿರುಗಿಸಿಲ್ಲ", "Optional details: your state, what happened so far, dates, amounts…": "ಐಚ್ಛಿಕ ವಿವರಗಳು: ರಾಜ್ಯ, ನಡೆದ ಘಟನೆಗಳು, ದಿನಾಂಕಗಳು, ಮೊತ್ತ…", "Generate roadmap": "ಮಾರ್ಗಸೂಚಿ ರಚಿಸಿ", "Generating…": "ರಚಿಸಲಾಗುತ್ತಿದೆ…", "Drawing up your roadmap…": "ನಿಮ್ಮ ಮಾರ್ಗಸೂಚಿ ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ…",
    "How can I help you today?": "ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?", "Reply in": "ಉತ್ತರಿಸುವ ಭಾಷೆ", "Looking into the law…": "ಕಾನೂನನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ…", "Read it for me": "ನನಗಾಗಿ ಓದಿ",
    Namaste: "ನಮಸ್ಕಾರ", "Describe your situation or ask a legal question…": "ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ವಿವರಿಸಿ ಅಥವಾ ಕಾನೂನು ಪ್ರಶ್ನೆ ಕೇಳಿ…", "Stop": "ನಿಲ್ಲಿಸಿ", "Send": "ಕಳುಹಿಸಿ", "Delete conversation": "ಸಂಭಾಷಣೆ ಅಳಿಸಿ", "Open conversations": "ಸಂಭಾಷಣೆಗಳನ್ನು ತೆರೆಯಿರಿ", "No conversations yet.": "ಇನ್ನೂ ಯಾವುದೇ ಸಂಭಾಷಣೆಗಳಿಲ್ಲ.", "The answer could not be completed. Please try again.": "ಉತ್ತರ ಪೂರ್ಣಗೊಳ್ಳಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    "Legal Document Analyzer": "ಕಾನೂನು ದಾಖಲೆ ವಿಶ್ಲೇಷಣೆ", "Upload an RTI form, FIR, legal notice, agreement or court order as a PDF and get a plain-language summary: key points, deadlines and next steps.": "RTI ಅರ್ಜಿ, FIR, ಕಾನೂನು ನೋಟಿಸ್, ಒಪ್ಪಂದ ಅಥವಾ ನ್ಯಾಯಾಲಯದ ಆದೇಶವನ್ನು PDF ಆಗಿ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ; ಮುಖ್ಯ ಅಂಶಗಳು, ಗಡುವುಗಳು ಮತ್ತು ಮುಂದಿನ ಕ್ರಮಗಳ ಸರಳ ಸಾರಾಂಶ ಪಡೆಯಿರಿ.", "Optional: ask a specific question about this document": "ಐಚ್ಛಿಕ: ಈ ದಾಖಲೆಯ ಕುರಿತು ನಿರ್ದಿಷ್ಟ ಪ್ರಶ್ನೆ ಕೇಳಿ", "Only PDF files are supported.": "PDF ಕಡತಗಳು ಮಾತ್ರ ಬೆಂಬಲಿತವಾಗಿವೆ.", "The PDF must be under 10 MB.": "PDF ಗಾತ್ರ 10 MB ಕ್ಕಿಂತ ಕಡಿಮೆ ಇರಬೇಕು.",
    "Click or drop a PDF here": "PDF ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ ಇಲ್ಲಿ ಬಿಡಿ", "PDF only, up to 10 MB": "PDF ಮಾತ್ರ, ಗರಿಷ್ಠ 10 MB", "Analyse document": "ದಾಖಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ", "Reading your document…": "ನಿಮ್ಮ ದಾಖಲೆಯನ್ನು ಓದಲಾಗುತ್ತಿದೆ…",
    "Sign in to save chats": "ಚಾಟ್‌ಗಳನ್ನು ಉಳಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ", "Your conversations are private and saved to your account.": "ನಿಮ್ಮ ಸಂಭಾಷಣೆಗಳು ಖಾಸಗಿಯಾಗಿದ್ದು ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತವೆ.",
    "This information is educational and not a substitute for professional legal advice.": "ಈ ಮಾಹಿತಿ ಶಿಕ್ಷಣದ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ; ವೃತ್ತಿಪರ ಕಾನೂನು ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu ಒಂದು AI ಸಹಾಯಕ, ವಕೀಲರಲ್ಲ. ನಿಮ್ಮ ನಿರ್ದಿಷ್ಟ ಪ್ರಕರಣಕ್ಕಾಗಿ ವಕೀಲರನ್ನು ಅಥವಾ ಜಿಲ್ಲಾ ಕಾನೂನು ಸೇವೆಗಳ ಪ್ರಾಧಿಕಾರವನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  },
  Hindi: {
    Roadmaps: "मार्गदर्शिकाएँ", Learn: "सीखें", Documents: "दस्तावेज़", "Emergency rights": "आपातकालीन अधिकार", Admin: "व्यवस्थापक", "Open chat": "चैट खोलें", "Sign in": "लॉग इन करें",
    "Legal knowledge base": "कानूनी ज्ञान केंद्र", "Roadmap generator": "प्रक्रिया मार्गदर्शिका", "Knowledge base": "ज्ञान केंद्र", "Document analyzer": "दस्तावेज़ विश्लेषक", "Sign out": "लॉग आउट", Demo: "डेमो", "New conversation": "नई बातचीत",
    "Nyaya · Bandhu — a friend in justice": "न्याय · बंधु — न्याय का साथी", "Know your rights.": "अपने अधिकार जानें।", "In your language.": "आपकी भाषा में।",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, उपभोक्ता शिकायतों, किरायेदार विवादों, साइबर धोखाधड़ी और महिलाओं की सुरक्षा के बारे में पूछें—स्पष्ट, चरण-दर-चरण उत्तर पाएँ।",
    "Ask a question": "सवाल पूछें", "In danger right now?": "क्या आप अभी खतरे में हैं?", "What can I help with?": "मैं आपकी क्या मदद करूँ?", "National Emergency": "राष्ट्रीय आपातकालीन सेवा", "Women Helpline": "महिला हेल्पलाइन", "Women in Distress": "संकट में महिलाएँ", "Cyber Crime": "साइबर अपराध", "Legal Aid (NALSA)": "कानूनी सहायता (NALSA)",
    "Rights Awareness": "अधिकार जागरूकता", "Consumer Rights": "उपभोक्ता अधिकार", "Tenant Disputes": "किरायेदार विवाद", "Women Safety": "महिला सुरक्षा", "FIR Assistance": "FIR सहायता", "RTI Assistance": "RTI सहायता", "Legal Guidance": "कानूनी मार्गदर्शन",
    "What are my basic fundamental rights as an Indian citizen?": "भारतीय नागरिक के रूप में मेरे मौलिक अधिकार क्या हैं?", "A shop sold me a defective product and refuses a refund. What can I do?": "दुकान ने खराब सामान बेचा और पैसे लौटाने से मना कर दिया। मैं क्या करूँ?", "My landlord is refusing to return my security deposit. What are my options?": "मकान मालिक मेरी सुरक्षा जमा राशि लौटाने से मना कर रहे हैं। मेरे पास क्या विकल्प हैं?", "Someone stole money from my bank account through an online fraud. What should I do?": "ऑनलाइन धोखाधड़ी से मेरे बैंक खाते से पैसे चोरी हुए। मुझे क्या करना चाहिए?", "What legal protections exist for women facing harassment at the workplace?": "कार्यस्थल पर उत्पीड़न झेल रही महिलाओं के लिए कौन-सी कानूनी सुरक्षा है?", "How do I file an FIR, and what if the police refuse to register it?": "FIR कैसे दर्ज करूँ, और पुलिस मना करे तो क्या करूँ?", "How do I file an RTI application to get information from a government office?": "सरकारी कार्यालय से जानकारी पाने के लिए RTI आवेदन कैसे दें?", "Where can I get free legal aid in India?": "भारत में मुफ्त कानूनी सहायता कहाँ मिलती है?",
    "Police, fire, ambulance — anywhere in India": "पूरे भारत में पुलिस, अग्निशमन और एम्बुलेंस", "Harassment, violence or distress": "उत्पीड़न, हिंसा या संकट", "24×7 support and referral": "24×7 सहायता और मार्गदर्शन", "Report online financial fraud fast": "ऑनलाइन वित्तीय धोखाधड़ी की तुरंत रिपोर्ट करें", "Free legal services helpline": "मुफ्त कानूनी सेवा हेल्पलाइन",
    "Short, plain-language guides to the topics people ask about most.": "वे विषय जिनके बारे में लोग सबसे अधिक पूछते हैं—उन पर सरल मार्गदर्शिकाएँ।", "Your rights if detained or arrested": "हिरासत या गिरफ्तारी की स्थिति में आपके अधिकार", "Keep this page handy": "इस पृष्ठ को अपने पास रखें",
    "Know the law": "कानून जानें", "Step by step": "चरण-दर-चरण", "Describe your issue and get a clear filing roadmap: where to go, which documents you need, fees, timelines, and what to do if you are refused.": "अपनी समस्या बताएं और स्पष्ट प्रक्रिया जानें: कहाँ जाना है, कौन-से दस्तावेज़ चाहिए, शुल्क, समय-सीमा और मना होने पर क्या करना है।", "Your issue, e.g. Landlord not returning my security deposit": "आपकी समस्या, जैसे मकान मालिक जमा राशि नहीं लौटा रहे", "Optional details: your state, what happened so far, dates, amounts…": "वैकल्पिक जानकारी: राज्य, अब तक की घटनाएँ, तारीखें, राशि…", "Generate roadmap": "प्रक्रिया मार्गदर्शिका बनाएँ", "Generating…": "बनाया जा रहा है…", "Drawing up your roadmap…": "आपकी मार्गदर्शिका तैयार हो रही है…",
    "How can I help you today?": "आज मैं आपकी क्या मदद कर सकता हूँ?", "Reply in": "उत्तर की भाषा", "Looking into the law…": "कानून की जानकारी देखी जा रही है…", "Read it for me": "इसे मेरे लिए पढ़ें",
    Namaste: "नमस्ते", "Describe your situation or ask a legal question…": "अपनी स्थिति बताएं या कानूनी सवाल पूछें…", "Delete conversation": "बातचीत हटाएँ", "Open conversations": "बातचीत खोलें", "No conversations yet.": "अभी कोई बातचीत नहीं है।", "The answer could not be completed. Please try again.": "उत्तर पूरा नहीं हो सका। कृपया फिर कोशिश करें।",
    "Upload an RTI form, FIR, legal notice, agreement or court order as a PDF and get a plain-language summary: key points, deadlines and next steps.": "RTI फ़ॉर्म, FIR, कानूनी नोटिस, समझौता या अदालत का आदेश PDF में अपलोड करें और मुख्य बिंदुओं, समय-सीमा व अगले कदमों का सरल सारांश पाएँ।", "Optional: ask a specific question about this document": "वैकल्पिक: इस दस्तावेज़ के बारे में कोई खास सवाल पूछें", "Only PDF files are supported.": "केवल PDF फ़ाइलें समर्थित हैं।", "The PDF must be under 10 MB.": "PDF 10 MB से कम होना चाहिए।",
    "Click or drop a PDF here": "PDF चुनें या यहाँ छोड़ें", "PDF only, up to 10 MB": "केवल PDF, अधिकतम 10 MB", "Analyse document": "दस्तावेज़ का विश्लेषण करें", "Reading your document…": "आपका दस्तावेज़ पढ़ा जा रहा है…",
    "Sign in to save chats": "चैट सहेजने के लिए लॉग इन करें", "Your conversations are private and saved to your account.": "आपकी बातचीत निजी है और आपके खाते में सहेजी जाती है।",
    "This information is educational and not a substitute for professional legal advice.": "यह जानकारी केवल शैक्षिक उद्देश्यों के लिए है और पेशेवर कानूनी सलाह का विकल्प नहीं है।",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu एक AI सहायक है, वकील नहीं। अपने मामले के लिए किसी वकील या जिला विधिक सेवा प्राधिकरण से सलाह लें।",
  },
  Tamil: {
    Roadmaps: "வழிகாட்டிகள்", Learn: "கற்றுக்கொள்ளுங்கள்", Documents: "ஆவணங்கள்", "Emergency rights": "அவசரகால உரிமைகள்", Admin: "நிர்வாகம்", "Open chat": "உரையாடலைத் திறக்கவும்", "Sign in": "உள்நுழைக",
    "Legal knowledge base": "சட்ட அறிவுத் தளம்", "Roadmap generator": "நடைமுறை வழிகாட்டி", "Knowledge base": "அறிவுத் தளம்", "Document analyzer": "ஆவணப் பகுப்பாய்வி", "Sign out": "வெளியேறு", Demo: "செயல்விளக்கம்", "New conversation": "புதிய உரையாடல்",
    "Nyaya · Bandhu — a friend in justice": "நியாய · பந்து — நீதியின் நண்பன்", "Know your rights.": "உங்கள் உரிமைகளை அறியுங்கள்.", "In your language.": "உங்கள் மொழியில்.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, நுகர்வோர் புகார்கள், வாடகைதாரர் தகராறுகள், இணைய மோசடி மற்றும் பெண்கள் பாதுகாப்பு பற்றி கேட்டு, தெளிவான படிப்படியான பதிலைப் பெறுங்கள்.",
    "Ask a question": "கேள்வி கேளுங்கள்", "In danger right now?": "இப்போது ஆபத்தில் உள்ளீர்களா?", "What can I help with?": "நான் எவ்வாறு உதவலாம்?", "National Emergency": "தேசிய அவசர உதவி", "Women Helpline": "பெண்கள் உதவி எண்", "Women in Distress": "நெருக்கடியில் உள்ள பெண்கள்", "Cyber Crime": "இணையக் குற்றம்", "Legal Aid (NALSA)": "சட்ட உதவி (NALSA)",
    "Rights Awareness": "உரிமைகள் விழிப்புணர்வு", "Consumer Rights": "நுகர்வோர் உரிமைகள்", "Tenant Disputes": "வாடகைதாரர் தகராறுகள்", "Women Safety": "பெண்கள் பாதுகாப்பு", "FIR Assistance": "FIR உதவி", "RTI Assistance": "RTI உதவி", "Legal Guidance": "சட்ட வழிகாட்டுதல்",
    "What are my basic fundamental rights as an Indian citizen?": "இந்தியக் குடிமகனாக எனது அடிப்படை உரிமைகள் என்ன?", "A shop sold me a defective product and refuses a refund. What can I do?": "கடை பழுதான பொருளை விற்று பணத்தைத் திருப்ப மறுக்கிறது. நான் என்ன செய்யலாம்?", "My landlord is refusing to return my security deposit. What are my options?": "வீட்டு உரிமையாளர் முன்பணத்தைத் திருப்ப மறுக்கிறார். எனது வழிகள் என்ன?", "Someone stole money from my bank account through an online fraud. What should I do?": "இணைய மோசடியில் என் வங்கிக் கணக்கிலிருந்து பணம் திருடப்பட்டது. நான் என்ன செய்ய வேண்டும்?", "What legal protections exist for women facing harassment at the workplace?": "பணியிடத் துன்புறுத்தலை எதிர்கொள்ளும் பெண்களுக்கு என்ன சட்டப் பாதுகாப்புகள் உள்ளன?", "How do I file an FIR, and what if the police refuse to register it?": "FIR எப்படிப் பதிவு செய்வது? காவல்துறை மறுத்தால் என்ன செய்வது?", "How do I file an RTI application to get information from a government office?": "அரசு அலுவலகத்திலிருந்து தகவல் பெற RTI விண்ணப்பிப்பது எப்படி?", "Where can I get free legal aid in India?": "இந்தியாவில் இலவச சட்ட உதவி எங்கே கிடைக்கும்?",
    "Police, fire, ambulance — anywhere in India": "இந்தியா முழுவதும் காவல், தீயணைப்பு, ஆம்புலன்ஸ்", "Harassment, violence or distress": "துன்புறுத்தல், வன்முறை அல்லது நெருக்கடி", "24×7 support and referral": "24×7 உதவி மற்றும் பரிந்துரை", "Report online financial fraud fast": "இணைய நிதி மோசடியை உடனே புகாரளிக்கவும்", "Free legal services helpline": "இலவச சட்ட சேவை உதவி எண்",
    "Short, plain-language guides to the topics people ask about most.": "மக்கள் அதிகம் கேட்கும் தலைப்புகளுக்கான எளிய வழிகாட்டிகள்.", "Your rights if detained or arrested": "காவலில் வைக்கப்பட்டால் அல்லது கைது செய்யப்பட்டால் உங்கள் உரிமைகள்", "Keep this page handy": "இந்தப் பக்கத்தை எளிதில் அணுகக்கூடியதாக வைத்திருங்கள்",
    "Know the law": "சட்டத்தை அறியுங்கள்", "Step by step": "படிப்படியாக", "Describe your issue and get a clear filing roadmap: where to go, which documents you need, fees, timelines, and what to do if you are refused.": "உங்கள் சிக்கலை விவரித்து, எங்கு செல்ல வேண்டும், தேவையான ஆவணங்கள், கட்டணம், காலக்கெடு, மறுக்கப்பட்டால் என்ன செய்வது என்பதற்கான தெளிவான வழிகாட்டியைப் பெறுங்கள்.", "Your issue, e.g. Landlord not returning my security deposit": "உங்கள் சிக்கல், எ.கா. வீட்டு உரிமையாளர் முன்பணத்தைத் திருப்பவில்லை", "Optional details: your state, what happened so far, dates, amounts…": "விருப்ப விவரங்கள்: மாநிலம், நடந்தவை, தேதிகள், தொகைகள்…", "Generate roadmap": "வழிகாட்டியை உருவாக்குங்கள்", "Generating…": "உருவாக்கப்படுகிறது…", "Drawing up your roadmap…": "உங்கள் வழிகாட்டி தயாராகிறது…",
    "How can I help you today?": "இன்று நான் எவ்வாறு உதவலாம்?", "Reply in": "பதில் மொழி", "Looking into the law…": "சட்டம் சரிபார்க்கப்படுகிறது…", "Read it for me": "எனக்காக இதைப் படியுங்கள்",
    Namaste: "வணக்கம்", "Describe your situation or ask a legal question…": "உங்கள் நிலையை விவரிக்கவும் அல்லது சட்டக் கேள்வி கேட்கவும்…", "Delete conversation": "உரையாடலை நீக்கவும்", "Open conversations": "உரையாடல்களைத் திறக்கவும்", "No conversations yet.": "இன்னும் உரையாடல்கள் இல்லை.", "The answer could not be completed. Please try again.": "பதிலை முடிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    "Upload an RTI form, FIR, legal notice, agreement or court order as a PDF and get a plain-language summary: key points, deadlines and next steps.": "RTI படிவம், FIR, சட்ட அறிவிப்பு, ஒப்பந்தம் அல்லது நீதிமன்ற உத்தரவை PDF ஆகப் பதிவேற்றி, முக்கிய அம்சங்கள், காலக்கெடு மற்றும் அடுத்த படிகளின் எளிய சுருக்கத்தைப் பெறுங்கள்.", "Optional: ask a specific question about this document": "விருப்பம்: இந்த ஆவணம் குறித்து குறிப்பிட்ட கேள்வி கேளுங்கள்", "Only PDF files are supported.": "PDF கோப்புகள் மட்டுமே ஆதரிக்கப்படுகின்றன.", "The PDF must be under 10 MB.": "PDF 10 MB-க்கு குறைவாக இருக்க வேண்டும்.",
    "Click or drop a PDF here": "PDF-ஐத் தேர்ந்தெடுக்கவும் அல்லது இங்கே விடவும்", "PDF only, up to 10 MB": "PDF மட்டும், அதிகபட்சம் 10 MB", "Analyse document": "ஆவணத்தைப் பகுப்பாய்வு செய்யுங்கள்", "Reading your document…": "உங்கள் ஆவணம் படிக்கப்படுகிறது…",
    "Sign in to save chats": "உரையாடல்களைச் சேமிக்க உள்நுழைக", "Your conversations are private and saved to your account.": "உங்கள் உரையாடல்கள் தனிப்பட்டவை; உங்கள் கணக்கில் சேமிக்கப்படும்.",
    "This information is educational and not a substitute for professional legal advice.": "இந்தத் தகவல் கல்வி நோக்கத்திற்கானது; தொழில்முறை சட்ட ஆலோசனைக்கு மாற்றாகாது.",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu ஒரு AI உதவியாளர்; வழக்கறிஞர் அல்ல. உங்கள் குறிப்பிட்ட வழக்கிற்கு வழக்கறிஞரையோ மாவட்ட சட்ட சேவைகள் ஆணையத்தையோ அணுகுங்கள்.",
  },
  Telugu: {
    Roadmaps: "మార్గదర్శకాలు", Learn: "నేర్చుకోండి", Documents: "పత్రాలు", "Emergency rights": "అత్యవసర హక్కులు", Admin: "నిర్వాహకుడు", "Open chat": "చాట్ తెరవండి", "Sign in": "సైన్ ఇన్ చేయండి",
    "Legal knowledge base": "న్యాయ విజ్ఞాన కేంద్రం", "Roadmap generator": "ప్రక్రియ మార్గదర్శి", "Knowledge base": "విజ్ఞాన కేంద్రం", "Document analyzer": "పత్రాల విశ్లేషణ", "Sign out": "సైన్ అవుట్", Demo: "డెమో", "New conversation": "కొత్త సంభాషణ",
    "Nyaya · Bandhu — a friend in justice": "న్యాయ · బంధు — న్యాయంలో తోడు", "Know your rights.": "మీ హక్కులను తెలుసుకోండి.", "In your language.": "మీ భాషలో.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, వినియోగదారుల ఫిర్యాదులు, అద్దె వివాదాలు, సైబర్ మోసం, మహిళల భద్రత గురించి అడిగి స్పష్టమైన దశలవారీ సమాధానం పొందండి.",
    "Ask a question": "ప్రశ్న అడగండి", "In danger right now?": "ఇప్పుడు ప్రమాదంలో ఉన్నారా?", "What can I help with?": "నేను మీకు ఎలా సహాయపడగలను?", "National Emergency": "జాతీయ అత్యవసర సేవ", "Women Helpline": "మహిళల సహాయవాణి", "Women in Distress": "ఆపదలో ఉన్న మహిళలు", "Cyber Crime": "సైబర్ నేరం", "Legal Aid (NALSA)": "న్యాయ సహాయం (NALSA)",
    "Rights Awareness": "హక్కుల అవగాహన", "Consumer Rights": "వినియోగదారుల హక్కులు", "Tenant Disputes": "అద్దె వివాదాలు", "Women Safety": "మహిళల భద్రత", "FIR Assistance": "FIR సహాయం", "RTI Assistance": "RTI సహాయం", "Legal Guidance": "న్యాయ మార్గదర్శనం",
    "What are my basic fundamental rights as an Indian citizen?": "భారత పౌరుడిగా నా ప్రాథమిక హక్కులు ఏమిటి?", "A shop sold me a defective product and refuses a refund. What can I do?": "దుకాణం లోపభూయిష్ట వస్తువు అమ్మి డబ్బు తిరిగి ఇవ్వడం లేదు. నేనేం చేయాలి?", "My landlord is refusing to return my security deposit. What are my options?": "ఇంటి యజమాని నా సెక్యూరిటీ డిపాజిట్ తిరిగి ఇవ్వడం లేదు. నాకు ఏ మార్గాలున్నాయి?", "Someone stole money from my bank account through an online fraud. What should I do?": "ఆన్‌లైన్ మోసంతో నా బ్యాంక్ ఖాతా నుంచి డబ్బు దొంగిలించారు. నేనేం చేయాలి?", "What legal protections exist for women facing harassment at the workplace?": "పని ప్రదేశంలో వేధింపులు ఎదుర్కొనే మహిళలకు ఏ చట్టపరమైన రక్షణలు ఉన్నాయి?", "How do I file an FIR, and what if the police refuse to register it?": "FIR ఎలా నమోదు చేయాలి? పోలీసులు నిరాకరిస్తే ఏం చేయాలి?", "How do I file an RTI application to get information from a government office?": "ప్రభుత్వ కార్యాలయం నుంచి సమాచారం పొందడానికి RTI దరఖాస్తు ఎలా చేయాలి?", "Where can I get free legal aid in India?": "భారతదేశంలో ఉచిత న్యాయ సహాయం ఎక్కడ లభిస్తుంది?",
    "Police, fire, ambulance — anywhere in India": "భారతదేశమంతటా పోలీస్, అగ్నిమాపక, అంబులెన్స్", "Harassment, violence or distress": "వేధింపులు, హింస లేదా ఆపద", "24×7 support and referral": "24×7 సహాయం మరియు సూచనలు", "Report online financial fraud fast": "ఆన్‌లైన్ ఆర్థిక మోసాన్ని వెంటనే నివేదించండి", "Free legal services helpline": "ఉచిత న్యాయ సేవల సహాయవాణి",
    "Short, plain-language guides to the topics people ask about most.": "ప్రజలు ఎక్కువగా అడిగే అంశాలపై సరళమైన మార్గదర్శకాలు.", "Your rights if detained or arrested": "నిర్బంధం లేదా అరెస్టు సమయంలో మీ హక్కులు", "Keep this page handy": "ఈ పేజీని అందుబాటులో ఉంచుకోండి",
    "Know the law": "చట్టాన్ని తెలుసుకోండి", "Step by step": "దశలవారీగా", "Describe your issue and get a clear filing roadmap: where to go, which documents you need, fees, timelines, and what to do if you are refused.": "మీ సమస్యను వివరించి, ఎక్కడికి వెళ్లాలి, అవసరమైన పత్రాలు, రుసుములు, గడువులు, తిరస్కరిస్తే ఏం చేయాలి అనే స్పష్టమైన మార్గదర్శిని పొందండి.", "Your issue, e.g. Landlord not returning my security deposit": "మీ సమస్య, ఉదా. ఇంటి యజమాని డిపాజిట్ తిరిగి ఇవ్వడం లేదు", "Optional details: your state, what happened so far, dates, amounts…": "ఐచ్ఛిక వివరాలు: మీ రాష్ట్రం, జరిగినవి, తేదీలు, మొత్తాలు…", "Generate roadmap": "మార్గదర్శిని రూపొందించండి", "Generating…": "రూపొందిస్తోంది…", "Drawing up your roadmap…": "మీ మార్గదర్శిని సిద్ధం చేస్తోంది…",
    "How can I help you today?": "ఈ రోజు నేను మీకు ఎలా సహాయపడగలను?", "Reply in": "సమాధాన భాష", "Looking into the law…": "చట్టాన్ని పరిశీలిస్తున్నాం…", "Read it for me": "నా కోసం చదవండి",
    Namaste: "నమస్కారం", "Describe your situation or ask a legal question…": "మీ పరిస్థితిని వివరించండి లేదా న్యాయ ప్రశ్న అడగండి…", "Delete conversation": "సంభాషణను తొలగించండి", "Open conversations": "సంభాషణలను తెరవండి", "No conversations yet.": "ఇంకా సంభాషణలు లేవు.", "The answer could not be completed. Please try again.": "సమాధానం పూర్తి కాలేదు. దయచేసి మళ్లీ ప్రయత్నించండి.",
    "Upload an RTI form, FIR, legal notice, agreement or court order as a PDF and get a plain-language summary: key points, deadlines and next steps.": "RTI ఫారం, FIR, న్యాయ నోటీసు, ఒప్పందం లేదా కోర్టు ఉత్తర్వును PDFగా అప్‌లోడ్ చేసి, ముఖ్యాంశాలు, గడువులు, తదుపరి చర్యల సరళ సారాంశాన్ని పొందండి.", "Optional: ask a specific question about this document": "ఐచ్ఛికం: ఈ పత్రం గురించి నిర్దిష్ట ప్రశ్న అడగండి", "Only PDF files are supported.": "PDF ఫైళ్లు మాత్రమే మద్దతు పొందుతాయి.", "The PDF must be under 10 MB.": "PDF పరిమాణం 10 MB కంటే తక్కువగా ఉండాలి.",
    "Click or drop a PDF here": "PDF ఎంచుకోండి లేదా ఇక్కడ వదలండి", "PDF only, up to 10 MB": "PDF మాత్రమే, గరిష్ఠంగా 10 MB", "Analyse document": "పత్రాన్ని విశ్లేషించండి", "Reading your document…": "మీ పత్రాన్ని చదువుతున్నాం…",
    "Sign in to save chats": "చాట్‌లను భద్రపరచడానికి సైన్ ఇన్ చేయండి", "Your conversations are private and saved to your account.": "మీ సంభాషణలు ప్రైవేట్‌గా ఉంటాయి; మీ ఖాతాలో భద్రపరచబడతాయి.",
    "This information is educational and not a substitute for professional legal advice.": "ఈ సమాచారం విద్యా ప్రయోజనాల కోసం మాత్రమే; వృత్తిపరమైన న్యాయ సలహాకు ప్రత్యామ్నాయం కాదు.",
    "Nayabandhu is an AI assistant, not a lawyer. For your specific case, consult an advocate or your District Legal Services Authority.": "Nayabandhu ఒక AI సహాయకుడు, న్యాయవాది కాదు. మీ కేసు కోసం న్యాయవాదిని లేదా జిల్లా న్యాయ సేవల ప్రాధికార సంస్థను సంప్రదించండి.",
  },
  Malayalam: {
    Roadmaps: "വഴികാട്ടികൾ", Learn: "പഠിക്കുക", Documents: "രേഖകൾ", "Emergency rights": "അടിയന്തര അവകാശങ്ങൾ", Admin: "അഡ്മിൻ", "Open chat": "ചാറ്റ് തുറക്കുക", "Sign in": "സൈൻ ഇൻ ചെയ്യുക",
    "Legal knowledge base": "നിയമ വിജ്ഞാന കേന്ദ്രം", "Roadmap generator": "നടപടി വഴികാട്ടി", "Knowledge base": "വിജ്ഞാന കേന്ദ്രം", "Document analyzer": "രേഖാ വിശകലനം", "Sign out": "സൈൻ ഔട്ട്", Demo: "ഡെമോ", "New conversation": "പുതിയ സംഭാഷണം",
    "Nyaya · Bandhu — a friend in justice": "ന്യായ · ബന്ധു — നീതിയിലെ സുഹൃത്ത്", "Know your rights.": "നിങ്ങളുടെ അവകാശങ്ങൾ അറിയുക.", "In your language.": "നിങ്ങളുടെ ഭാഷയിൽ.",
    "Ask about FIRs, RTI, consumer complaints, tenant disputes, cyber fraud and women's safety — and get a clear, step-by-step answer.": "FIR, RTI, ഉപഭോക്തൃ പരാതികൾ, വാടക തർക്കങ്ങൾ, സൈബർ തട്ടിപ്പ്, സ്ത്രീസുരക്ഷ എന്നിവയെക്കുറിച്ച് ചോദിച്ച് വ്യക്തമായ ഘട്ടംഘട്ടമായ മറുപടി നേടുക.",
    "Ask a question": "ചോദ്യം ചോദിക്കുക", "In danger right now?": "ഇപ്പോൾ അപകടത്തിലാണോ?", "What can I help with?": "എനിക്ക് എങ്ങനെ സഹായിക്കാം?", "National Emergency": "ദേശീയ അടിയന്തര സേവനം", "Women Helpline": "വനിതാ ഹെൽപ്‌ലൈൻ", "Women in Distress": "പ്രതിസന്ധിയിലുള്ള സ്ത്രീകൾ", "Cyber Crime": "സൈബർ കുറ്റകൃത്യം", "Legal Aid (NALSA)": "നിയമസഹായം (NALSA)",
    "Rights Awareness": "അവകാശ ബോധവൽക്കരണം", "Consumer Rights": "ഉപഭോക്തൃ അവകാശങ്ങൾ", "Tenant Disputes": "വാടക തർക്കങ്ങൾ", "Women Safety": "സ്ത്രീ സുരക്ഷ", "FIR Assistance": "FIR സഹായം", "RTI Assistance": "RTI സഹായം", "Legal Guidance": "നിയമ മാർഗനിർദേശം",
    "What are my basic fundamental rights as an Indian citizen?": "ഒരു ഇന്ത്യൻ പൗരനെന്ന നിലയിൽ എന്റെ മൗലികാവകാശങ്ങൾ എന്തൊക്കെയാണ്?", "A shop sold me a defective product and refuses a refund. What can I do?": "കട തകരാറുള്ള ഉൽപ്പന്നം നൽകി പണം തിരികെ നൽകുന്നില്ല. ഞാൻ എന്തുചെയ്യണം?", "My landlord is refusing to return my security deposit. What are my options?": "വീട്ടുടമ സെക്യൂരിറ്റി ഡെപ്പോസിറ്റ് തിരികെ നൽകുന്നില്ല. എനിക്ക് എന്തുചെയ്യാം?", "Someone stole money from my bank account through an online fraud. What should I do?": "ഓൺലൈൻ തട്ടിപ്പിലൂടെ എന്റെ ബാങ്ക് അക്കൗണ്ടിൽ നിന്ന് പണം മോഷ്ടിച്ചു. ഞാൻ എന്തുചെയ്യണം?", "What legal protections exist for women facing harassment at the workplace?": "ജോലിസ്ഥലത്തെ പീഡനം നേരിടുന്ന സ്ത്രീകൾക്ക് എന്തെല്ലാം നിയമപരിരക്ഷയുണ്ട്?", "How do I file an FIR, and what if the police refuse to register it?": "FIR എങ്ങനെ നൽകാം? പോലീസ് രജിസ്റ്റർ ചെയ്യാൻ വിസമ്മതിച്ചാൽ എന്തുചെയ്യണം?", "How do I file an RTI application to get information from a government office?": "സർക്കാർ ഓഫീസിൽ നിന്ന് വിവരം ലഭിക്കാൻ RTI അപേക്ഷ എങ്ങനെ നൽകാം?", "Where can I get free legal aid in India?": "ഇന്ത്യയിൽ സൗജന്യ നിയമസഹായം എവിടെ ലഭിക്കും?",
    "Police, fire, ambulance — anywhere in India": "ഇന്ത്യയിലുടനീളം പോലീസ്, അഗ്നിരക്ഷ, ആംബുലൻസ്", "Harassment, violence or distress": "പീഡനം, അക്രമം അല്ലെങ്കിൽ പ്രതിസന്ധി", "24×7 support and referral": "24×7 സഹായവും നിർദേശവും", "Report online financial fraud fast": "ഓൺലൈൻ സാമ്പത്തിക തട്ടിപ്പ് ഉടൻ റിപ്പോർട്ട് ചെയ്യുക", "Free legal services helpline": "സൗജന്യ നിയമസേവന ഹെൽപ്‌ലൈൻ",
    "Short, plain-language guides to the topics people ask about most.": "ആളുകൾ കൂടുതലായി ചോദിക്കുന്ന വിഷയങ്ങളിലെ ലളിതമായ വഴികാട്ടികൾ.", "Your rights if detained or arrested": "കസ്റ്റഡിയിലാകുകയോ അറസ്റ്റ് ചെയ്യപ്പെടുകയോ ചെയ്താൽ നിങ്ങളുടെ അവകാശങ്ങൾ", "Keep this page handy": "ഈ പേജ് എളുപ്പം ലഭ്യമാക്കി വയ്ക്കുക",
    "Know the law": "നിയമം അറിയുക", "Step by step": "ഘട്ടംഘട്ടമായി", "Describe your issue and get a clear filing roadmap: where to go, which documents you need, fees, timelines, and what to do if you are refused.": "നിങ്ങളുടെ പ്രശ്നം വിവരിച്ച് എവിടെ പോകണം, വേണ്ട രേഖകൾ, ഫീസ്, സമയപരിധി, നിരസിച്ചാൽ എന്തുചെയ്യണം എന്നിവയുടെ വ്യക്തമായ വഴികാട്ടി നേടുക.", "Your issue, e.g. Landlord not returning my security deposit": "നിങ്ങളുടെ പ്രശ്നം, ഉദാ. വീട്ടുടമ ഡെപ്പോസിറ്റ് തിരികെ നൽകുന്നില്ല", "Optional details: your state, what happened so far, dates, amounts…": "ഐച്ഛിക വിവരങ്ങൾ: സംസ്ഥാനം, ഇതുവരെ നടന്നത്, തീയതികൾ, തുകകൾ…", "Generate roadmap": "വഴികാട്ടി തയ്യാറാക്കുക", "Generating…": "തയ്യാറാക്കുന്നു…", "Drawing up your roadmap…": "നിങ്ങളുടെ വഴികാട്ടി തയ്യാറാക്കുന്നു…",
    "How can I help you today?": "ഇന്ന് എനിക്ക് എങ്ങനെ സഹായിക്കാം?", "Reply in": "മറുപടി ഭാഷ", "Looking into the law…": "നിയമം പരിശോധിക്കുന്നു…", "Read it for me": "എനിക്കായി ഇത് വായിക്കുക",
    Namaste: "നമസ്കാരം", "Describe your situation or ask a legal question…": "നിങ്ങളുടെ സാഹചര്യം വിവരിക്കുകയോ നിയമചോദ്യം ചോദിക്കുകയോ ചെയ്യുക…", "Delete conversation": "സംഭാഷണം നീക്കുക", "Open conversations": "സംഭാഷണങ്ങൾ തുറക്കുക", "No conversations yet.": "ഇതുവരെ സംഭാഷണങ്ങളില്ല.", "The answer could not be completed. Please try again.": "മറുപടി പൂർത്തിയാക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
    "Upload an RTI form, FIR, legal notice, agreement or court order as a PDF and get a plain-language summary: key points, deadlines and next steps.": "RTI ഫോം, FIR, നിയമനോട്ടീസ്, കരാർ അല്ലെങ്കിൽ കോടതി ഉത്തരവ് PDF ആയി അപ്‌ലോഡ് ചെയ്ത് പ്രധാന കാര്യങ്ങൾ, സമയപരിധികൾ, അടുത്ത നടപടികൾ എന്നിവയുടെ ലളിതമായ സംഗ്രഹം നേടുക.", "Optional: ask a specific question about this document": "ഐച്ഛികം: ഈ രേഖയെക്കുറിച്ച് പ്രത്യേക ചോദ്യം ചോദിക്കുക", "Only PDF files are supported.": "PDF ഫയലുകൾ മാത്രമേ പിന്തുണയ്ക്കൂ.", "The PDF must be under 10 MB.": "PDF 10 MB-ൽ താഴെയായിരിക്കണം.",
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
