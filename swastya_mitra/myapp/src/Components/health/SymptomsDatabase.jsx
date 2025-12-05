
export const symptomsDatabase = {
  // Language mappings for symptoms
  languages: {
    en: "English",
    hi: "हिन्दी",
    kn: "ಕನ್ನಡ"
  },

  // Symptom synonyms in multiple languages
  synonyms: {
    "headache": {
      en: ["head pain", "head ache", "head hurts", "head paining", "migraine", "head throbbing", "skull pain", "pounding head", "temple pain"],
      hi: ["सिर दर्द", "सिर में दर्द", "माथा दर्द", "सिर पीड़ा"],
      kn: ["ತಲೆನೋವು", "ತಲೆ ನೋವು", "ಶಿರೋವೇದನೆ"]
    },
    "fever": {
      en: ["temperature", "feverish", "high temperature", "burning up", "hot body", "pyrexia", "feeling hot", "body heat", "high fever"],
      hi: ["बुखार", "ज्वर", "तेज बुखार", "शरीर गर्म", "ताप"],
      kn: ["ಜ್ವರ", "ಬಿಸಿ", "ಮೈ ಬಿಸಿ", "ತಾಪ"]
    },
    "cough": {
      en: ["coughing", "dry cough", "wet cough", "hacking", "barking cough", "persistent cough", "chest cough", "phlegm"],
      hi: ["खांसी", "सूखी खांसी", "कफ", "खाँसी"],
      kn: ["ಕೆಮ್ಮು", "ಒಣ ಕೆಮ್ಮು", "ಕಫ"]
    },
    "cold": {
      en: ["runny nose", "stuffy nose", "blocked nose", "nasal congestion", "sniffles", "common cold", "head cold"],
      hi: ["जुकाम", "सर्दी", "नाक बंद", "नाक बहना", "ठंड"],
      kn: ["ಶೀತ", "ಮೂಗು ಕಟ್ಟು", "ನೆಗಡಿ"]
    },
    "sore throat": {
      en: ["throat pain", "painful throat", "scratchy throat", "throat hurts", "pharyngitis", "throat irritation"],
      hi: ["गले में दर्द", "गला खराब", "गला दर्द", "गले में खराश"],
      kn: ["ಗಂಟಲು ನೋವು", "ಗಂಟಲು ಕೆರೆತ"]
    },
    "fatigue": {
      en: ["tiredness", "tired", "exhaustion", "exhausted", "weakness", "weak", "no energy", "lethargy", "worn out", "drained"],
      hi: ["थकान", "थका हुआ", "कमजोरी", "थकावट", "शक्तिहीन"],
      kn: ["ಆಯಾಸ", "ದಣಿವು", "ಶಕ್ತಿಹೀನತೆ"]
    },
    "nausea": {
      en: ["feeling sick", "queasy", "want to vomit", "nauseated", "sick feeling", "upset stomach"],
      hi: ["जी मिचलाना", "उल्टी जैसा", "मतली"],
      kn: ["ವಾಕರಿಕೆ", "ಹೊಟ್ಟೆ ತೊಳಸುವಿಕೆ"]
    },
    "vomiting": {
      en: ["throwing up", "puking", "emesis", "being sick", "vomit"],
      hi: ["उल्टी", "वमन", "उलटी"],
      kn: ["ವಾಂತಿ", "ಕಕ್ಕುವುದು"]
    },
    "diarrhea": {
      en: ["loose motions", "loose stools", "watery stool", "frequent bowel", "running stomach", "dysentery"],
      hi: ["दस्त", "पतले दस्त", "पेचिश", "लूज मोशन"],
      kn: ["ಭೇದಿ", "ಅತಿಸಾರ"]
    },
    "stomach pain": {
      en: ["abdominal pain", "tummy ache", "belly pain", "stomach ache", "stomach hurts", "gastric pain", "gut pain"],
      hi: ["पेट दर्द", "पेट में दर्द", "उदर पीड़ा"],
      kn: ["ಹೊಟ್ಟೆ ನೋವು", "ಉದರ ನೋವು"]
    },
    "chest pain": {
      en: ["chest tightness", "chest discomfort", "chest pressure", "heart pain", "thoracic pain", "chest hurts"],
      hi: ["छाती में दर्द", "सीने में दर्द", "छाती दर्द"],
      kn: ["ಎದೆ ನೋವು", "ಎದೆಯಲ್ಲಿ ನೋವು"]
    },
    "shortness of breath": {
      en: ["breathing difficulty", "breathlessness", "cant breathe", "difficulty breathing", "dyspnea", "labored breathing", "out of breath"],
      hi: ["सांस की तकलीफ", "सांस फूलना", "सांस लेने में दिक्कत"],
      kn: ["ಉಸಿರಾಟದ ತೊಂದರೆ", "ಉಸಿರು ಕಟ್ಟುವುದು"]
    },
    "dizziness": {
      en: ["dizzy", "lightheaded", "vertigo", "spinning", "unsteady", "wobbly", "giddy", "faint feeling"],
      hi: ["चक्कर", "सिर घूमना", "चक्कर आना"],
      kn: ["ತಲೆ ತಿರುಗುವಿಕೆ", "ಚಕ್ಕರ"]
    },
    "body ache": {
      en: ["body pain", "muscle pain", "aching body", "myalgia", "generalized pain", "all over pain", "muscles hurt"],
      hi: ["बदन दर्द", "शरीर में दर्द", "मांसपेशियों में दर्द"],
      kn: ["ಮೈ ನೋವು", "ಶರೀರ ನೋವು"]
    },
    "joint pain": {
      en: ["arthralgia", "joint ache", "joints hurt", "stiff joints", "joint stiffness", "painful joints"],
      hi: ["जोड़ों में दर्द", "जोड़ दर्द", "गठिया"],
      kn: ["ಕೀಲು ನೋವು", "ಸಂಧಿ ನೋವು"]
    },
    "back pain": {
      en: ["backache", "lower back pain", "upper back pain", "spine pain", "back hurts", "lumbar pain"],
      hi: ["कमर दर्द", "पीठ दर्द", "रीढ़ दर्द"],
      kn: ["ಬೆನ್ನು ನೋವು", "ಸೊಂಟ ನೋವು"]
    },
    "rash": {
      en: ["skin rash", "skin eruption", "red spots", "skin irritation", "hives", "skin bumps", "itchy skin"],
      hi: ["दाने", "चकत्ते", "त्वचा पर दाने"],
      kn: ["ದದ್ದು", "ಚರ್ಮದ ಗುಳ್ಳೆ"]
    },
    "itching": {
      en: ["itchy", "pruritus", "scratching", "skin itching", "itch"],
      hi: ["खुजली", "खाज"],
      kn: ["ತುರಿಕೆ", "ಕಡಿ"]
    },
    "swelling": {
      en: ["swollen", "edema", "puffiness", "inflammation", "bloating", "puffy"],
      hi: ["सूजन", "फूलना"],
      kn: ["ಊತ", "ಬಾವು"]
    },
    "sweating": {
      en: ["perspiration", "sweaty", "night sweats", "excessive sweating", "diaphoresis", "clammy"],
      hi: ["पसीना", "पसीना आना"],
      kn: ["ಬೆವರು", "ಬೆವರುವಿಕೆ"]
    },
    "chills": {
      en: ["shivering", "cold chills", "rigors", "feeling cold", "shaking", "trembling"],
      hi: ["ठंड लगना", "कंपकंपी", "ठिठुरन"],
      kn: ["ಚಳಿ", "ನಡುಕ"]
    },
    "loss of appetite": {
      en: ["no appetite", "not hungry", "anorexia", "dont want to eat", "food aversion"],
      hi: ["भूख न लगना", "भूख कम"],
      kn: ["ಹಸಿವಿಲ್ಲ", "ಹಸಿವು ಕಡಿಮೆ"]
    },
    "weight loss": {
      en: ["losing weight", "unintentional weight loss", "getting thin", "weight reduction"],
      hi: ["वजन कम होना", "पतला होना"],
      kn: ["ತೂಕ ಇಳಿಕೆ"]
    },
    "insomnia": {
      en: ["cant sleep", "sleeplessness", "sleep problems", "trouble sleeping", "difficulty sleeping"],
      hi: ["नींद न आना", "अनिद्रा"],
      kn: ["ನಿದ್ರೆ ಬರುವುದಿಲ್ಲ", "ನಿದ್ರಾಹೀನತೆ"]
    },
    "anxiety": {
      en: ["anxious", "nervous", "worried", "panic", "restless", "uneasy", "stressed"],
      hi: ["चिंता", "घबराहट", "बेचैनी"],
      kn: ["ಆತಂಕ", "ಚಿಂತೆ"]
    },
    "blurred vision": {
      en: ["vision problems", "blurry vision", "cant see clearly", "fuzzy vision", "visual disturbance"],
      hi: ["धुंधला दिखना", "नजर कमजोर"],
      kn: ["ಮಬ್ಬು ದೃಷ್ಟಿ"]
    },
    "ear pain": {
      en: ["earache", "ear hurts", "otalgia", "ear discomfort"],
      hi: ["कान दर्द", "कान में दर्द"],
      kn: ["ಕಿವಿ ನೋವು"]
    },
    "sneezing": {
      en: ["sneeze", "achoo", "nasal irritation"],
      hi: ["छींक", "छींकना"],
      kn: ["ಸೀನು"]
    },
    "constipation": {
      en: ["cant poop", "hard stool", "difficulty passing stool", "blocked bowel"],
      hi: ["कब्ज", "मलबद्धता"],
      kn: ["ಮಲಬದ್ಧತೆ"]
    },
    "heartburn": {
      en: ["acid reflux", "indigestion", "burning chest", "gerd", "acidity"],
      hi: ["सीने में जलन", "एसिडिटी", "अम्लता"],
      kn: ["ಎದೆ ಉರಿ", "ಆಮ್ಲತೆ"]
    },
    "palpitations": {
      en: ["heart racing", "rapid heartbeat", "heart pounding", "fast heart", "irregular heartbeat"],
      hi: ["दिल की धड़कन तेज", "धड़कन"],
      kn: ["ಎದೆ ಬಡಿತ"]
    },
    "numbness": {
      en: ["tingling", "pins and needles", "loss of sensation", "numb feeling"],
      hi: ["सुन्न होना", "झुनझुनी"],
      kn: ["ಮರಗಟ್ಟುವಿಕೆ"]
    },
    "frequent urination": {
      en: ["peeing a lot", "urinary frequency", "constant urination", "polyuria"],
      hi: ["बार बार पेशाब", "बहुमूत्रता"],
      kn: ["ಪದೇ ಪದೇ ಮೂತ್ರ"]
    },
    "painful urination": {
      en: ["burning urination", "dysuria", "pain when peeing", "urination pain"],
      hi: ["पेशाब में जलन", "पेशाब में दर्द"],
      kn: ["ಮೂತ್ರದಲ್ಲಿ ಉರಿ"]
    },
    "loss of taste": {
      en: ["cant taste", "ageusia", "taste loss", "no taste"],
      hi: ["स्वाद न आना", "स्वाद नहीं"],
      kn: ["ರುಚಿ ಇಲ್ಲ"]
    },
    "loss of smell": {
      en: ["cant smell", "anosmia", "smell loss", "no smell"],
      hi: ["गंध न आना", "सूंघ नहीं सकते"],
      kn: ["ವಾಸನೆ ಇಲ್ಲ"]
    },
    "stiff neck": {
      en: ["neck stiffness", "neck pain", "cant move neck", "rigid neck"],
      hi: ["गर्दन में अकड़न", "गर्दन दर्द"],
      kn: ["ಕುತ್ತಿಗೆ ಬಿಗಿತ"]
    },
    "sensitivity to light": {
      en: ["photophobia", "light hurts eyes", "light sensitivity"],
      hi: ["रोशनी से परेशानी", "आंखों में चुभन"],
      kn: ["ಬೆಳಕಿನಿಂದ ತೊಂದರೆ"]
    }
  },

  // Disease definitions
  diseases: [
    {
      name: { en: "Common Cold", hi: "सामान्य सर्दी", kn: "ಸಾಮಾನ್ಯ ಶೀತ" },
      symptoms: ["cold", "sneezing", "sore throat", "cough", "fatigue", "headache"],
      severity: "mild",
      homeRemedies: {
        en: ["Rest and sleep well", "Drink warm fluids like soup and tea", "Gargle with warm salt water", "Use honey and ginger tea", "Steam inhalation"],
        hi: ["आराम करें और अच्छी नींद लें", "गर्म तरल पदार्थ पिएं", "गर्म नमक पानी से गरारे करें", "शहद और अदरक की चाय पिएं", "भाप लें"],
        kn: ["ವಿಶ್ರಾಂತಿ ತೆಗೆದುಕೊಳ್ಳಿ", "ಬೆಚ್ಚಗಿನ ದ್ರವಗಳನ್ನು ಕುಡಿಯಿರಿ", "ಬೆಚ್ಚಗಿನ ಉಪ್ಪು ನೀರಿನಿಂದ ಗಾರ್ಗಲ್ ಮಾಡಿ", "ಜೇನುತುಪ್ಪ ಮತ್ತು ಶುಂಠಿ ಚಹಾ", "ಉಗಿ ತೆಗೆದುಕೊಳ್ಳಿ"]
      },
      whenToSeeDoctor: {
        en: "If symptoms persist beyond 10 days or fever exceeds 103°F",
        hi: "यदि लक्षण 10 दिनों से अधिक रहें या बुखार 103°F से अधिक हो",
        kn: "ಲಕ್ಷಣಗಳು 10 ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ಅಥವಾ ಜ್ವರ 103°F ಮೀರಿದರೆ"
      },
      urgency: "low"
    },
    {
      name: { en: "Influenza (Flu)", hi: "इन्फ्लुएंजा (फ्लू)", kn: "ಇನ್ಫ್ಲುಯೆಂಜಾ (ಫ್ಲೂ)" },
      symptoms: ["fever", "body ache", "fatigue", "headache", "cough", "chills", "sore throat", "sweating"],
      severity: "moderate",
      homeRemedies: {
        en: ["Complete bed rest", "Drink plenty of fluids", "Use warm compresses for body aches", "Take warm baths", "Consume chicken soup"],
        hi: ["पूर्ण आराम करें", "खूब तरल पदार्थ पिएं", "बदन दर्द के लिए गर्म सिकाई", "गर्म पानी से नहाएं", "चिकन सूप पिएं"],
        kn: ["ಸಂಪೂರ್ಣ ವಿಶ್ರಾಂತಿ", "ಸಾಕಷ್ಟು ದ್ರವಗಳನ್ನು ಕುಡಿಯಿರಿ", "ಬೆಚ್ಚಗಿನ ಶಾಖದಿಂದ ಮೈ ನೋವಿಗೆ", "ಬೆಚ್ಚಗಿನ ನೀರಿನಲ್ಲಿ ಸ್ನಾನ", "ಚಿಕನ್ ಸೂಪ್ ಕುಡಿಯಿರಿ"]
      },
      whenToSeeDoctor: {
        en: "If fever persists beyond 3 days or symptoms worsen suddenly",
        hi: "यदि बुखार 3 दिनों से अधिक रहे या लक्षण अचानक बिगड़ें",
        kn: "ಜ್ವರ 3 ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ಅಥವಾ ಲಕ್ಷಣಗಳು ಹಠಾತ್ ಹದಗೆಟ್ಟರೆ"
      },
      urgency: "medium"
    },
    {
      name: { en: "COVID-19", hi: "कोविड-19", kn: "ಕೋವಿಡ್-19" },
      symptoms: ["fever", "cough", "fatigue", "loss of taste", "loss of smell", "shortness of breath", "body ache", "sore throat", "headache"],
      severity: "moderate to severe",
      homeRemedies: {
        en: ["Isolate yourself", "Rest and stay hydrated", "Monitor oxygen levels", "Use prone positioning", "Take steam inhalation"],
        hi: ["खुद को अलग रखें", "आराम करें और हाइड्रेटेड रहें", "ऑक्सीजन लेवल मॉनिटर करें", "पेट के बल लेटें", "भाप लें"],
        kn: ["ಪ್ರತ್ಯೇಕವಾಗಿರಿ", "ವಿಶ್ರಾಂತಿ ಮತ್ತು ನೀರು ಕುಡಿಯಿರಿ", "ಆಮ್ಲಜನಕ ಮಟ್ಟ ಪರೀಕ್ಷಿಸಿ", "ಹೊಟ್ಟೆಯ ಮೇಲೆ ಮಲಗಿ", "ಉಗಿ ತೆಗೆದುಕೊಳ್ಳಿ"]
      },
      whenToSeeDoctor: {
        en: "Immediately if oxygen drops below 94% or difficulty breathing",
        hi: "तुरंत अगर ऑक्सीजन 94% से नीचे या सांस लेने में दिक्कत",
        kn: "ಆಮ್ಲಜನಕ 94% ಕೆಳಗೆ ಅಥವಾ ಉಸಿರಾಟ ತೊಂದರೆ ಇದ್ದರೆ ತಕ್ಷಣ"
      },
      urgency: "high"
    },
    {
      name: { en: "Migraine", hi: "माइग्रेन", kn: "ಮೈಗ್ರೇನ್" },
      symptoms: ["headache", "nausea", "sensitivity to light", "blurred vision", "dizziness", "vomiting"],
      severity: "moderate",
      homeRemedies: {
        en: ["Rest in a dark, quiet room", "Apply cold compress to forehead", "Stay hydrated", "Practice relaxation", "Try peppermint aromatherapy"],
        hi: ["अंधेरे शांत कमरे में आराम करें", "माथे पर ठंडी पट्टी रखें", "हाइड्रेटेड रहें", "रिलैक्सेशन करें", "पुदीना अरोमाथेरेपी"],
        kn: ["ಕತ್ತಲೆ ಶಾಂತ ಕೋಣೆಯಲ್ಲಿ ವಿಶ್ರಾಂತಿ", "ಹಣೆಗೆ ತಣ್ಣನೆ ಬಟ್ಟೆ", "ನೀರು ಕುಡಿಯಿರಿ", "ವಿಶ್ರಾಂತಿ ತಂತ್ರಗಳು", "ಪುದೀನ ಸುವಾಸನೆ"]
      },
      whenToSeeDoctor: {
        en: "If headaches occur more than 15 days a month",
        hi: "अगर महीने में 15 दिनों से अधिक सिरदर्द हो",
        kn: "ತಿಂಗಳಿಗೆ 15 ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು ತಲೆನೋವು ಇದ್ದರೆ"
      },
      urgency: "medium"
    },
    {
      name: { en: "Gastroenteritis", hi: "गैस्ट्रोएंटेराइटिस", kn: "ಗ್ಯಾಸ್ಟ್ರೋಎಂಟರೈಟಿಸ್" },
      symptoms: ["nausea", "vomiting", "diarrhea", "stomach pain", "fever", "loss of appetite", "fatigue"],
      severity: "moderate",
      homeRemedies: {
        en: ["Rest your stomach for a few hours", "Take small sips of clear fluids", "Try oral rehydration solutions (ORS)", "Eat bland foods like rice, bananas"],
        hi: ["कुछ घंटे पेट को आराम दें", "साफ तरल पदार्थ पिएं", "ORS लें", "चावल, केला जैसा सादा खाना खाएं"],
        kn: ["ಕೆಲವು ಗಂಟೆ ಹೊಟ್ಟೆಗೆ ವಿಶ್ರಾಂತಿ", "ಸ್ವಲ್ಪ ಸ್ವಲ್ಪ ದ್ರವ ಕುಡಿಯಿರಿ", "ORS ತೆಗೆದುಕೊಳ್ಳಿ", "ಅನ್ನ, ಬಾಳೆಹಣ್ಣು ತಿನ್ನಿ"]
      },
      whenToSeeDoctor: {
        en: "If blood in stool, severe dehydration, or symptoms last more than 3 days",
        hi: "अगर मल में खून, गंभीर डिहाइड्रेशन, या 3 दिनों से अधिक लक्षण",
        kn: "ಮಲದಲ್ಲಿ ರಕ್ತ, ತೀವ್ರ ನಿರ್ಜಲೀಕರಣ, ಅಥವಾ 3 ದಿನಗಳಿಗಿಂತ ಹೆಚ್ಚು"
      },
      urgency: "medium"
    },
    {
      name: { en: "Pneumonia", hi: "निमोनिया", kn: "ನ್ಯುಮೋನಿಯಾ" },
      symptoms: ["fever", "cough", "shortness of breath", "chest pain", "fatigue", "chills", "sweating"],
      severity: "severe",
      homeRemedies: {
        en: ["Rest is crucial", "Stay hydrated", "Use a humidifier", "Sleep propped up", "Avoid smoke"],
        hi: ["आराम बहुत जरूरी", "हाइड्रेटेड रहें", "ह्यूमिडिफायर का उपयोग करें", "तकिया लगाकर सोएं", "धुएं से बचें"],
        kn: ["ವಿಶ್ರಾಂತಿ ಅತ್ಯಗತ್ಯ", "ನೀರು ಕುಡಿಯಿರಿ", "ಹ್ಯುಮಿಡಿಫೈಯರ್ ಬಳಸಿ", "ತಲೆ ಎತ್ತಿ ಮಲಗಿ", "ಹೊಗೆಯಿಂದ ದೂರವಿರಿ"]
      },
      whenToSeeDoctor: {
        en: "Seek immediate medical care - pneumonia requires professional treatment",
        hi: "तुरंत चिकित्सा लें - निमोनिया को पेशेवर उपचार की जरूरत",
        kn: "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ - ನ್ಯುಮೋನಿಯಾಗೆ ವೃತ್ತಿಪರ ಚಿಕಿತ್ಸೆ ಅಗತ್ಯ"
      },
      urgency: "high"
    },
    {
      name: { en: "Heart Attack Warning", hi: "दिल का दौरा चेतावनी", kn: "ಹೃದಯಾಘಾತ ಎಚ್ಚರಿಕೆ" },
      symptoms: ["chest pain", "shortness of breath", "sweating", "nausea", "dizziness", "numbness", "anxiety"],
      severity: "critical",
      homeRemedies: {
        en: ["Call emergency immediately", "Chew aspirin if not allergic", "Sit or lie down", "Loosen tight clothing"],
        hi: ["तुरंत इमरजेंसी बुलाएं", "एस्पिरिन चबाएं (एलर्जी न हो तो)", "बैठ जाएं या लेट जाएं", "कपड़े ढीले करें"],
        kn: ["ತಕ್ಷಣ ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆಯಿರಿ", "ಆಸ್ಪಿರಿನ್ ಅಗಿಯಿರಿ", "ಕುಳಿತುಕೊಳ್ಳಿ ಅಥವಾ ಮಲಗಿ", "ಬಟ್ಟೆ ಸಡಿಲ ಮಾಡಿ"]
      },
      whenToSeeDoctor: {
        en: "THIS IS AN EMERGENCY - Call ambulance immediately",
        hi: "यह इमरजेंसी है - तुरंत एम्बुलेंस बुलाएं",
        kn: "ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿ - ತಕ್ಷಣ ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆಯಿರಿ"
      },
      urgency: "critical"
    },
    {
      name: { en: "Dehydration", hi: "निर्जलीकरण", kn: "ನಿರ್ಜಲೀಕರಣ" },
      symptoms: ["fatigue", "dizziness", "headache", "dry mouth", "frequent urination"],
      severity: "moderate",
      homeRemedies: {
        en: ["Drink water frequently", "Use oral rehydration solutions", "Eat water-rich fruits", "Drink coconut water"],
        hi: ["बार-बार पानी पिएं", "ORS लें", "पानी वाले फल खाएं", "नारियल पानी पिएं"],
        kn: ["ಪದೇ ಪದೇ ನೀರು ಕುಡಿಯಿರಿ", "ORS ತೆಗೆದುಕೊಳ್ಳಿ", "ನೀರಿನ ಹಣ್ಣುಗಳನ್ನು ತಿನ್ನಿ", "ತೆಂಗಿನ ನೀರು ಕುಡಿಯಿರಿ"]
      },
      whenToSeeDoctor: {
        en: "If confusion, rapid heartbeat, or not urinating for 8+ hours",
        hi: "भ्रम, तेज धड़कन, या 8+ घंटे पेशाब न आना",
        kn: "ಗೊಂದಲ, ವೇಗದ ಹೃದಯಬಡಿತ, ಅಥವಾ 8+ ಗಂಟೆ ಮೂತ್ರ ಇಲ್ಲದಿದ್ದರೆ"
      },
      urgency: "medium"
    },
    {
      name: { en: "Urinary Tract Infection", hi: "मूत्र पथ संक्रमण", kn: "ಮೂತ್ರನಾಳ ಸೋಂಕು" },
      symptoms: ["painful urination", "frequent urination", "stomach pain", "fever", "back pain"],
      severity: "moderate",
      homeRemedies: {
        en: ["Drink plenty of water", "Drink cranberry juice", "Avoid caffeine", "Use heating pad for pain"],
        hi: ["खूब पानी पिएं", "क्रैनबेरी जूस पिएं", "कैफीन से बचें", "दर्द के लिए गर्म सिकाई"],
        kn: ["ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ", "ಕ್ರ್ಯಾನ್ಬೆರಿ ರಸ ಕುಡಿಯಿರಿ", "ಕೆಫೀನ್ ತಪ್ಪಿಸಿ", "ನೋವಿಗೆ ಬಿಸಿ ಶಾಖ"]
      },
      whenToSeeDoctor: {
        en: "If fever develops, blood in urine, or symptoms persist",
        hi: "बुखार, पेशाब में खून, या लक्षण जारी रहें",
        kn: "ಜ್ವರ, ಮೂತ್ರದಲ್ಲಿ ರಕ್ತ, ಅಥವಾ ಲಕ್ಷಣಗಳು ಮುಂದುವರಿದರೆ"
      },
      urgency: "medium"
    },
    {
      name: { en: "Anxiety Disorder", hi: "चिंता विकार", kn: "ಆತಂಕ ಅಸ್ವಸ್ಥತೆ" },
      symptoms: ["anxiety", "palpitations", "sweating", "shortness of breath", "dizziness", "insomnia", "fatigue"],
      severity: "moderate",
      homeRemedies: {
        en: ["Practice deep breathing", "Try progressive muscle relaxation", "Exercise regularly", "Limit caffeine", "Practice mindfulness"],
        hi: ["गहरी सांस का अभ्यास करें", "मांसपेशियों को आराम दें", "नियमित व्यायाम करें", "कैफीन कम करें", "माइंडफुलनेस का अभ्यास करें"],
        kn: ["ಆಳವಾದ ಉಸಿರಾಟ ಅಭ್ಯಾಸ ಮಾಡಿ", "ಸ್ನಾಯು ಸಡಿಲಿಕೆ", "ನಿಯಮಿತ ವ್ಯಾಯಾಮ", "ಕೆಫೀನ್ ಕಡಿಮೆ ಮಾಡಿ", "ಧ್ಯಾನ ಅಭ್ಯಾಸ"]
      },
      whenToSeeDoctor: {
        en: "If anxiety interferes with daily life or causes panic attacks",
        hi: "अगर चिंता दैनिक जीवन को प्रभावित करे या पैनिक अटैक हो",
        kn: "ಆತಂಕ ದೈನಂದಿನ ಜೀವನವನ್ನು ಪ್ರಭಾವಿಸಿದರೆ ಅಥವಾ ಪ್ಯಾನಿಕ್ ಅಟ್ಯಾಕ್ ಆದರೆ"
      },
      urgency: "medium"
    },
    {
      name: { en: "Dengue Fever", hi: "डेंगू बुखार", kn: "ಡೆಂಗ್ಯೂ ಜ್ವರ" },
      symptoms: ["fever", "headache", "body ache", "joint pain", "rash", "fatigue", "nausea", "vomiting"],
      severity: "severe",
      homeRemedies: {
        en: ["Complete bed rest", "Stay well hydrated", "Drink papaya leaf juice", "Use cold compress for fever", "Avoid aspirin"],
        hi: ["पूर्ण आराम", "हाइड्रेटेड रहें", "पपीता पत्ती का रस पिएं", "बुखार के लिए ठंडी पट्टी", "एस्पिरिन से बचें"],
        kn: ["ಸಂಪೂರ್ಣ ವಿಶ್ರಾಂತಿ", "ನೀರು ಕುಡಿಯಿರಿ", "ಪಪ್ಪಾಯಿ ಎಲೆ ರಸ ಕುಡಿಯಿರಿ", "ಜ್ವರಕ್ಕೆ ತಣ್ಣನೆ ಬಟ್ಟೆ", "ಆಸ್ಪಿರಿನ್ ತಪ್ಪಿಸಿ"]
      },
      whenToSeeDoctor: {
        en: "If severe abdominal pain, persistent vomiting, bleeding, or lethargy",
        hi: "गंभीर पेट दर्द, लगातार उल्टी, खून बहना, या सुस्ती",
        kn: "ತೀವ್ರ ಹೊಟ್ಟೆ ನೋವು, ನಿರಂತರ ವಾಂತಿ, ರಕ್ತಸ್ರಾವ, ಅಥವಾ ಆಲಸ್ಯ"
      },
      urgency: "high"
    },
    {
      name: { en: "Acid Reflux (GERD)", hi: "एसिड रिफ्लक्स", kn: "ಆಮ್ಲ ಹಿಮ್ಮುಖ" },
      symptoms: ["heartburn", "chest pain", "nausea", "sore throat", "cough"],
      severity: "mild",
      homeRemedies: {
        en: ["Eat smaller meals", "Avoid lying down after eating", "Elevate head while sleeping", "Avoid spicy and fatty foods", "Try ginger tea"],
        hi: ["छोटे-छोटे भोजन करें", "खाने के बाद न लेटें", "सोते समय सिर ऊंचा रखें", "तीखा और तैलीय खाना न खाएं", "अदरक की चाय पिएं"],
        kn: ["ಸಣ್ಣ ಊಟ ಮಾಡಿ", "ತಿಂದ ನಂತರ ಮಲಗಬೇಡಿ", "ಮಲಗುವಾಗ ತಲೆ ಎತ್ತಿಡಿ", "ಖಾರ ಮತ್ತು ಎಣ್ಣೆ ಆಹಾರ ತಪ್ಪಿಸಿ", "ಶುಂಠಿ ಚಹಾ ಕುಡಿಯಿರಿ"]
      },
      whenToSeeDoctor: {
        en: "If symptoms occur frequently or difficulty swallowing",
        hi: "लक्षण बार-बार हों या निगलने में दिक्कत",
        kn: "ಲಕ್ಷಣಗಳು ಪದೇ ಪದೇ ಆದರೆ ಅಥವಾ ನುಂಗಲು ಕಷ್ಟವಾದರೆ"
      },
      urgency: "low"
    },
    {
      name: { en: "Diabetes Symptoms", hi: "मधुमेह के लक्षण", kn: "ಮಧುಮೇಹ ಲಕ್ಷಣಗಳು" },
      symptoms: ["fatigue", "frequent urination", "weight loss", "blurred vision", "numbness"],
      severity: "moderate",
      homeRemedies: {
        en: ["Follow a balanced diet", "Exercise regularly", "Stay hydrated", "Manage stress", "Monitor blood sugar"],
        hi: ["संतुलित आहार लें", "नियमित व्यायाम करें", "हाइड्रेटेड रहें", "तनाव प्रबंधन करें", "शुगर मॉनिटर करें"],
        kn: ["ಸಮತೋಲಿತ ಆಹಾರ ತಿನ್ನಿ", "ನಿಯಮಿತ ವ್ಯಾಯಾಮ ಮಾಡಿ", "ನೀರು ಕುಡಿಯಿರಿ", "ಒತ್ತಡ ನಿರ್ವಹಣೆ", "ರಕ್ತ ಸಕ್ಕರೆ ಪರೀಕ್ಷಿಸಿ"]
      },
      whenToSeeDoctor: {
        en: "If experiencing these symptoms for the first time",
        hi: "अगर ये लक्षण पहली बार हो रहे हैं",
        kn: "ಈ ಲಕ್ಷಣಗಳು ಮೊದಲ ಬಾರಿಗೆ ಕಾಣಿಸಿದರೆ"
      },
      urgency: "medium"
    },
    {
      name: { en: "Allergic Reaction", hi: "एलर्जी प्रतिक्रिया", kn: "ಅಲರ್ಜಿ ಪ್ರತಿಕ್ರಿಯೆ" },
      symptoms: ["rash", "itching", "swelling", "sneezing", "cold", "shortness of breath"],
      severity: "mild to moderate",
      homeRemedies: {
        en: ["Avoid known allergens", "Use cold compress for itching", "Take oatmeal bath", "Apply aloe vera gel", "Keep area clean"],
        hi: ["एलर्जन से बचें", "खुजली के लिए ठंडी पट्टी", "ओटमील बाथ लें", "एलोवेरा जेल लगाएं", "सफाई रखें"],
        kn: ["ಅಲರ್ಜೆನ್ಗಳಿಂದ ದೂರವಿರಿ", "ತುರಿಕೆಗೆ ತಣ್ಣನೆ ಬಟ್ಟೆ", "ಓಟ್ಮೀಲ್ ಸ್ನಾನ", "ಅಲೋವೆರಾ ಜೆಲ್ ಹಚ್ಚಿ", "ಸ್ವಚ್ಛತೆ ಕಾಪಾಡಿ"]
      },
      whenToSeeDoctor: {
        en: "If swelling of face/throat, difficulty breathing, or severe reaction",
        hi: "चेहरे/गले में सूजन, सांस लेने में दिक्कत, या गंभीर प्रतिक्रिया",
        kn: "ಮುಖ/ಗಂಟಲು ಊತ, ಉಸಿರಾಟ ತೊಂದರೆ, ಅಥವಾ ತೀವ್ರ ಪ್ರತಿಕ್ರಿಯೆ"
      },
      urgency: "medium"
    },
    {
      name: { en: "Stroke Warning", hi: "स्ट्रोक चेतावनी", kn: "ಪಾರ್ಶ್ವವಾಯು ಎಚ್ಚರಿಕೆ" },
      symptoms: ["headache", "numbness", "blurred vision", "dizziness", "fatigue", "stiff neck"],
      severity: "critical",
      homeRemedies: {
        en: ["CALL EMERGENCY IMMEDIATELY", "Note the time symptoms started", "Keep person lying down", "Do not give food or drink"],
        hi: ["तुरंत इमरजेंसी बुलाएं", "लक्षण शुरू होने का समय नोट करें", "व्यक्ति को लिटाएं", "खाना-पीना न दें"],
        kn: ["ತಕ್ಷಣ ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆಯಿರಿ", "ಲಕ್ಷಣಗಳು ಶುರುವಾದ ಸಮಯ ನೆನಪಿಡಿ", "ವ್ಯಕ್ತಿಯನ್ನು ಮಲಗಿಸಿ", "ಆಹಾರ ಅಥವಾ ಪಾನೀಯ ಕೊಡಬೇಡಿ"]
      },
      whenToSeeDoctor: {
        en: "THIS IS LIFE-THREATENING - Call ambulance immediately. Use FAST test.",
        hi: "यह जानलेवा है - तुरंत एम्बुलेंस बुलाएं",
        kn: "ಇದು ಜೀವಕ್ಕೆ ಅಪಾಯ - ತಕ್ಷಣ ಆಂಬ್ಯುಲೆನ್ಸ್ ಕರೆಯಿರಿ"
      },
      urgency: "critical"
    }
  ],

  // Skin condition patterns for image analysis
  skinConditions: [
    {
      name: { en: "Skin Rash", hi: "त्वचा पर दाने", kn: "ಚರ್ಮದ ದದ್ದು" },
      patterns: ["red", "spots", "bumps", "irritation"],
      advice: {
        en: "Keep the area clean and dry. Apply calamine lotion. Avoid scratching.",
        hi: "क्षेत्र को साफ और सूखा रखें। कैलामाइन लोशन लगाएं। खुजाएं नहीं।",
        kn: "ಪ್ರದೇಶವನ್ನು ಸ್ವಚ್ಛ ಮತ್ತು ಒಣಗಿಡಿ. ಕ್ಯಾಲಮೈನ್ ಲೋಷನ್ ಹಚ್ಚಿ."
      }
    },
    {
      name: { en: "Possible Infection", hi: "संभावित संक्रमण", kn: "ಸಂಭಾವ್ಯ ಸೋಂಕು" },
      patterns: ["pus", "yellow", "swollen", "warm"],
      advice: {
        en: "Clean with antiseptic. Cover with sterile bandage. Seek medical attention if spreading.",
        hi: "एंटीसेप्टिक से साफ करें। स्टेराइल बैंडेज लगाएं। फैलने पर डॉक्टर से मिलें।",
        kn: "ಆಂಟಿಸೆಪ್ಟಿಕ್ ಬಳಸಿ ಸ್ವಚ್ಛ ಮಾಡಿ. ಹರಡಿದರೆ ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡಿ."
      }
    },
    {
      name: { en: "Wound/Cut", hi: "घाव/कट", kn: "ಗಾಯ/ಕತ್ತರಿಸು" },
      patterns: ["cut", "bleeding", "wound", "scratch"],
      advice: {
        en: "Clean with water, apply pressure to stop bleeding, use antiseptic, cover with clean bandage.",
        hi: "पानी से साफ करें, खून रोकने के लिए दबाव दें, एंटीसेप्टिक लगाएं, साफ बैंडेज से ढकें।",
        kn: "ನೀರಿನಿಂದ ಸ್ವಚ್ಛ ಮಾಡಿ, ರಕ್ತಸ್ರಾವ ನಿಲ್ಲಿಸಲು ಒತ್ತಡ ಹಾಕಿ, ಆಂಟಿಸೆಪ್ಟಿಕ್ ಹಚ್ಚಿ."
      }
    },
    {
      name: { en: "Acne/Pimples", hi: "मुंहासे", kn: "ಮೊಡವೆ" },
      patterns: ["pimple", "acne", "blackhead", "whitehead"],
      advice: {
        en: "Keep face clean. Don't squeeze pimples. Use gentle cleanser. Stay hydrated.",
        hi: "चेहरा साफ रखें। मुंहासे न दबाएं। माइल्ड क्लींजर इस्तेमाल करें।",
        kn: "ಮುಖ ಸ್ವಚ್ಛವಾಗಿಡಿ. ಮೊಡವೆ ಹಿಸುಕಬೇಡಿ. ಸೌಮ್ಯ ಕ್ಲೆನ್ಸರ್ ಬಳಸಿ."
      }
    },
    {
      name: { en: "Swelling/Inflammation", hi: "सूजन", kn: "ಊತ" },
      patterns: ["swollen", "puffy", "inflamed", "enlarged"],
      advice: {
        en: "Apply cold compress. Elevate the affected area. Rest and avoid movement.",
        hi: "ठंडी सिकाई करें। प्रभावित हिस्से को ऊपर रखें। आराम करें।",
        kn: "ತಣ್ಣನೆ ಶಾಖ ಹಚ್ಚಿ. ಪ್ರಭಾವಿತ ಪ್ರದೇಶ ಎತ್ತಿಡಿ. ವಿಶ್ರಾಂತಿ ತೆಗೆದುಕೊಳ್ಳಿ."
      }
    },
    {
      name: { en: "Eye Redness", hi: "आंखों में लाली", kn: "ಕಣ್ಣು ಕೆಂಪು" },
      patterns: ["red eye", "pink eye", "irritated eye"],
      advice: {
        en: "Avoid touching eyes. Use artificial tears. Rest your eyes. Consult doctor if pain or vision changes.",
        hi: "आंखों को न छुएं। आर्टिफिशियल टियर्स इस्तेमाल करें। आंखों को आराम दें।",
        kn: "ಕಣ್ಣುಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ. ಕೃತಕ ಕಣ್ಣೀರು ಬಳಸಿ. ಕಣ್ಣುಗಳಿಗೆ ವಿಶ್ರಾಂತಿ ಕೊಡಿ."
      }
    }
  ]
};

export default symptomsDatabase;