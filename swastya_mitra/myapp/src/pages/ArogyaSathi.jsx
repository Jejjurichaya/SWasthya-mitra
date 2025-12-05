import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Heart, Activity, AlertTriangle, CheckCircle2, Stethoscope,
  Home, Clock, Wifi, WifiOff, Sparkles, ChevronRight, Pill, Shield,
  Mic, MicOff, Volume2, VolumeX, Camera, Upload, Image as ImageIcon,
  LineChart, Droplet, Scale, Ruler, Plus, Loader2, X, Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { symptomAnalyzer } from '../components/health/SymptomAnalyzer';
import { voiceService } from './Components/health/VoiceService';
import { imageAnalyzer } from '../components/health/ImageAnalyzer';
import { healthUtils } from './Components/health/HealthUtils';

// Translations
const translations = {
  en: {
    title: "Swasthya Mitra",
    subtitle: "Your AI Health Companion",
    offline: "Offline Mode",
    online: "Online",
    describeSymptoms: "Describe Your Symptoms",
    placeholder: "Type how you're feeling...\n• I have a headache and fever\n• My stomach hurts\n• Feeling dizzy and tired",
    analyze: "Analyze Symptoms",
    analyzing: "Analyzing...",
    detectedSymptoms: "Detected Symptoms",
    possibleConditions: "Possible Conditions",
    homeRemedies: "Home Remedies",
    whenToSeeDoctor: "When to See Doctor",
    speakNow: "Speak now...",
    listening: "Listening...",
    tapToSpeak: "Tap to speak",
    stopListening: "Stop",
    emergency: "Medical Emergency Possible",
    emergencyDesc: "Seek immediate medical attention",
    disclaimer: "Disclaimer: This is not a substitute for professional medical advice.",
    imageAnalysis: "Image Analysis",
    uploadImage: "Upload Image",
    analyzeImage: "Analyze Image",
    healthTracker: "Health Tracker",
    medicineReminder: "Medicine Reminder",
    bloodPressure: "Blood Pressure",
    bloodSugar: "Blood Sugar",
    weight: "Weight",
    height: "Height",
    bmi: "BMI",
    systolic: "Systolic",
    diastolic: "Diastolic",
    sugarLevel: "Sugar Level (mg/dL)",
    weightKg: "Weight (kg)",
    heightCm: "Height (cm)",
    save: "Save",
    history: "History",
    noData: "No data recorded yet",
    warning: "Warning",
    selectLanguage: "Language"
  },
  hi: {
    title: "स्वास्थ्य मित्र",
    subtitle: "आपका AI स्वास्थ्य सहायक",
    offline: "ऑफ़लाइन मोड",
    online: "ऑनलाइन",
    describeSymptoms: "अपने लक्षण बताएं",
    placeholder: "आप कैसा महसूस कर रहे हैं बताएं...\n• मुझे सिरदर्द और बुखार है\n• मेरे पेट में दर्द है\n• चक्कर आ रहा है",
    analyze: "लक्षण विश्लेषण करें",
    analyzing: "विश्लेषण हो रहा है...",
    detectedSymptoms: "पहचाने गए लक्षण",
    possibleConditions: "संभावित स्थितियां",
    homeRemedies: "घरेलू उपचार",
    whenToSeeDoctor: "डॉक्टर से कब मिलें",
    speakNow: "अभी बोलें...",
    listening: "सुन रहे हैं...",
    tapToSpeak: "बोलने के लिए टैप करें",
    stopListening: "रुकें",
    emergency: "चिकित्सा आपातकाल संभव",
    emergencyDesc: "तुरंत चिकित्सा सहायता लें",
    disclaimer: "अस्वीकरण: यह पेशेवर चिकित्सा सलाह का विकल्प नहीं है।",
    imageAnalysis: "छवि विश्लेषण",
    uploadImage: "छवि अपलोड करें",
    analyzeImage: "छवि विश्लेषण करें",
    healthTracker: "स्वास्थ्य ट्रैकर",
    medicineReminder: "दवा रिमाइंडर",
    bloodPressure: "रक्तचाप",
    bloodSugar: "रक्त शर्करा",
    weight: "वजन",
    height: "ऊंचाई",
    bmi: "बीएमआई",
    systolic: "सिस्टोलिक",
    diastolic: "डायस्टोलिक",
    sugarLevel: "शुगर लेवल (mg/dL)",
    weightKg: "वजन (kg)",
    heightCm: "ऊंचाई (cm)",
    save: "सेव करें",
    history: "इतिहास",
    noData: "अभी तक कोई डेटा नहीं",
    warning: "चेतावनी",
    selectLanguage: "भाषा"
  },
  kn: {
    title: "ಸ್ವಾಸ್ಥ್ಯ ಮಿತ್ರ",
    subtitle: "ನಿಮ್ಮ AI ಆರೋಗ್ಯ ಸಹಾಯಕ",
    offline: "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
    online: "ಆನ್‌ಲೈನ್",
    describeSymptoms: "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ",
    placeholder: "ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ ಬರೆಯಿರಿ...\n• ನನಗೆ ತಲೆನೋವು ಮತ್ತು ಜ್ವರ ಇದೆ\n• ನನ್ನ ಹೊಟ್ಟೆ ನೋವಾಗುತ್ತಿದೆ\n• ತಲೆ ತಿರುಗುತ್ತಿದೆ",
    analyze: "ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    detectedSymptoms: "ಪತ್ತೆಯಾದ ಲಕ್ಷಣಗಳು",
    possibleConditions: "ಸಂಭಾವ್ಯ ಪರಿಸ್ಥಿತಿಗಳು",
    homeRemedies: "ಮನೆ ಮದ್ದುಗಳು",
    whenToSeeDoctor: "ವೈದ್ಯರನ್ನು ಯಾವಾಗ ಭೇಟಿ ಮಾಡಬೇಕು",
    speakNow: "ಈಗ ಮಾತನಾಡಿ...",
    listening: "ಕೇಳುತ್ತಿದ್ದೇವೆ...",
    tapToSpeak: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    stopListening: "ನಿಲ್ಲಿಸಿ",
    emergency: "ವೈದ್ಯಕೀಯ ತುರ್ತು ಸಾಧ್ಯ",
    emergencyDesc: "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ",
    disclaimer: "ಹಕ್ಕು ನಿರಾಕರಣೆ: ಇದು ವೃತ್ತಿಪರ ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ಬದಲಿಯಲ್ಲ.",
    imageAnalysis: "ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ",
    uploadImage: "ಚಿತ್ರ ಅಪ್ಲೋಡ್ ಮಾಡಿ",
    analyzeImage: "ಚಿತ್ರ ವಿಶ್ಲೇಷಿಸಿ",
    healthTracker: "ಆರೋಗ್ಯ ಟ್ರ್ಯಾಕರ್",
    medicineReminder: "ಔಷಧಿ ಜ್ಞಾಪನೆ",
    bloodPressure: "ರಕ್ತದೊತ್ತಡ",
    bloodSugar: "ರಕ್ತದ ಸಕ್ಕರೆ",
    weight: "ತೂಕ",
    height: "ಎತ್ತರ",
    bmi: "ಬಿಎಂಐ",
    systolic: "ಸಿಸ್ಟೋಲಿಕ್",
    diastolic: "ಡಯಾಸ್ಟೋಲಿಕ್",
    sugarLevel: "ಸಕ್ಕರೆ ಮಟ್ಟ (mg/dL)",
    weightKg: "ತೂಕ (kg)",
    heightCm: "ಎತ್ತರ (cm)",
    save: "ಉಳಿಸಿ",
    history: "ಇತಿಹಾಸ",
    noData: "ಇನ್ನೂ ಯಾವುದೇ ಡೇಟಾ ಇಲ್ಲ",
    warning: "ಎಚ್ಚರಿಕೆ",
    selectLanguage: "ಭಾಷೆ"
  }
};

export default function ArogyaSathi() {
  const [language, setLanguage] = useState('en');
  const [activeTab, setActiveTab] = useState('symptoms');
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  // Image analysis state
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageResults, setImageResults] = useState(null);
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  
  // Health tracker state
  const [healthData, setHealthData] = useState({
    systolic: '',
    diastolic: '',
    sugar: '',
    weight: '',
    height: ''
  });
  const [healthHistory, setHealthHistory] = useState([]);
  const [healthWarnings, setHealthWarnings] = useState([]);
  
  const fileInputRef = useRef(null);
  const t = translations[language];

  // Online/Offline detection
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Load health history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('arogyaSathi_healthHistory');
    if (saved) {
      setHealthHistory(JSON.parse(saved));
    }
    const savedHeight = localStorage.getItem('arogyaSathi_height');
    if (savedHeight) {
      setHealthData(prev => ({ ...prev, height: savedHeight }));
    }
  }, []);

  // Analyze symptoms
  const analyzeSymptoms = useCallback(() => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const analysisResults = symptomAnalyzer.analyze(inputText, language);
      setResults(analysisResults);
      setIsAnalyzing(false);
      
      // Speak the main result
      if (analysisResults.success && analysisResults.predictions.length > 0) {
        const mainPrediction = analysisResults.predictions[0];
        const name = mainPrediction.name[language] || mainPrediction.name.en;
        voiceService.speak(
          `${language === 'hi' ? 'संभावित स्थिति:' : language === 'kn' ? 'ಸಂಭಾವ್ಯ ಪರಿಸ್ಥಿತಿ:' : 'Possible condition:'} ${name}`,
          language
        );
      }
    }, 800);
  }, [inputText, language]);

  // Voice input handling
  const startVoiceInput = async () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    
    // Request microphone permission first
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      alert('Microphone access denied. Please allow microphone access to use voice input.');
      return;
    }
    
    setIsListening(true);
    setInterimText('');
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    const langMap = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'kn': 'kn-IN'
    };
    
    recognition.lang = langMap[language] || 'en-US';
    recognition.continuous = false;
    recognition.interimResults = true;
    
    let finalTranscript = '';
    
    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interim += transcript;
        }
      }
      setInterimText(interim);
      if (finalTranscript) {
        setInputText(prev => (prev + ' ' + finalTranscript).trim());
        finalTranscript = '';
      }
    };
    
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      if (event.error === 'not-allowed') {
        alert('Microphone permission denied. Please enable microphone access.');
      }
    };
    
    recognition.onend = () => {
      setIsListening(false);
      setInterimText('');
    };
    
    window.currentRecognition = recognition;
    recognition.start();
  };

  const stopVoiceInput = () => {
    if (window.currentRecognition) {
      window.currentRecognition.stop();
      window.currentRecognition = null;
    }
    setIsListening(false);
  };

  // Image handling
  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setImageResults(null);
      const reader = new FileReader();
      reader.onload = (e) => setImagePreview(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const analyzeImageHandler = async () => {
    if (!selectedImage) return;
    setIsAnalyzingImage(true);
    
    const results = await imageAnalyzer.analyzeImage(selectedImage, language);
    setImageResults(results);
    setIsAnalyzingImage(false);
    
    // Speak first condition
    if (results.success && results.conditions.length > 0) {
      voiceService.speak(results.conditions[0].name, language);
    }
  };

  // Health tracker
  const saveHealthData = (type) => {
    const record = {
      type,
      timestamp: new Date().toISOString(),
      language
    };
    
    if (type === 'bp' && healthData.systolic && healthData.diastolic) {
      record.systolic = parseInt(healthData.systolic);
      record.diastolic = parseInt(healthData.diastolic);
      const category = healthUtils.getBPCategory(record.systolic, record.diastolic, language);
      record.category = category;
      
      if (category.urgent || category.critical) {
        const warning = healthUtils.getHealthWarnings({ systolic: record.systolic, diastolic: record.diastolic }, language);
        if (warning.length > 0) {
          setHealthWarnings(warning);
          voiceService.speak(warning[0].message, language);
        }
      }
    } else if (type === 'sugar' && healthData.sugar) {
      record.sugar = parseInt(healthData.sugar);
      const category = healthUtils.getSugarCategory(record.sugar, language);
      record.category = category;
      
      if (category.urgent || category.critical) {
        const warning = healthUtils.getHealthWarnings({ sugar: record.sugar }, language);
        if (warning.length > 0) {
          setHealthWarnings(warning);
          voiceService.speak(warning[0].message, language);
        }
      }
    } else if (type === 'weight' && healthData.weight) {
      record.weight = parseFloat(healthData.weight);
      record.height = parseFloat(healthData.height) || null;
      
      if (record.height) {
        record.bmi = healthUtils.calculateBMI(record.weight, record.height);
        record.bmiCategory = healthUtils.getBMICategory(record.bmi, language);
        localStorage.setItem('arogyaSathi_height', healthData.height);
      }
    } else {
      return;
    }
    
    const newHistory = [record, ...healthHistory].slice(0, 100);
    setHealthHistory(newHistory);
    localStorage.setItem('arogyaSathi_healthHistory', JSON.stringify(newHistory));
    
    // Reset fields
    if (type === 'bp') {
      setHealthData(prev => ({ ...prev, systolic: '', diastolic: '' }));
    } else if (type === 'sugar') {
      setHealthData(prev => ({ ...prev, sugar: '' }));
    } else if (type === 'weight') {
      setHealthData(prev => ({ ...prev, weight: '' }));
    }
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      default: return 'bg-green-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Offline Indicator */}
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-0 left-0 right-0 bg-amber-500 text-white py-2 px-4 text-center z-50 flex items-center justify-center gap-2"
          >
            <WifiOff className="w-4 h-4" />
            <span className="text-sm font-medium">{t.offline} - App works fully offline!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Health Warnings */}
      <AnimatePresence>
        {healthWarnings.length > 0 && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <Card className="max-w-md w-full bg-white">
              <CardHeader className="bg-red-500 text-white">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6" />
                  {t.warning}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                {healthWarnings.map((warning, idx) => (
                  <p key={idx} className="text-gray-700 mb-2">{warning.message}</p>
                ))}
                <Button 
                  onClick={() => setHealthWarnings([])} 
                  className="w-full mt-4"
                >
                  OK
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto px-4 py-6 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl shadow-lg shadow-emerald-200 mb-3">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-gray-500 text-sm">{t.subtitle}</p>
          
          {/* Language & Status */}
          <div className="flex items-center justify-center gap-3 mt-3">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-32 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिन्दी</SelectItem>
                <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
              </SelectContent>
            </Select>
            
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs ${
              isOnline ? 'text-emerald-600 bg-emerald-50' : 'text-amber-600 bg-amber-50'
            }`}>
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span>{isOnline ? t.online : t.offline}</span>
            </div>
          </div>
        </motion.div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 mb-4">
            <TabsTrigger value="symptoms" className="text-xs">
              <Stethoscope className="w-4 h-4 md:mr-1" />
              <span className="hidden md:inline">{t.describeSymptoms.split(' ')[0]}</span>
            </TabsTrigger>
            <TabsTrigger value="image" className="text-xs">
              <Camera className="w-4 h-4 md:mr-1" />
              <span className="hidden md:inline">{t.imageAnalysis.split(' ')[0]}</span>
            </TabsTrigger>
            <TabsTrigger value="tracker" className="text-xs">
              <LineChart className="w-4 h-4 md:mr-1" />
              <span className="hidden md:inline">{t.healthTracker.split(' ')[0]}</span>
            </TabsTrigger>
            <TabsTrigger value="medicine" className="text-xs">
              <Pill className="w-4 h-4 md:mr-1" />
              <span className="hidden md:inline">{t.medicineReminder.split(' ')[0]}</span>
            </TabsTrigger>
          </TabsList>

          {/* Symptoms Tab */}
          <TabsContent value="symptoms">
            <Card className="border-0 shadow-xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white pb-6">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Stethoscope className="w-5 h-5" />
                  {t.describeSymptoms}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 -mt-3 bg-white rounded-t-2xl relative">
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={t.placeholder}
                  className="min-h-[120px] text-base border-gray-200 resize-none rounded-xl"
                />
                
                {/* Voice Input Indicator */}
                {isListening && (
                  <div className="mt-2 p-3 bg-emerald-50 rounded-xl flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-sm text-emerald-700">{t.listening}</span>
                    <span className="text-sm text-gray-500 flex-1">{interimText}</span>
                  </div>
                )}
                
                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                  <Button
                    variant={isListening ? "destructive" : "outline"}
                    size="icon"
                    onClick={isListening ? stopVoiceInput : startVoiceInput}
                    className="shrink-0"
                  >
                    {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </Button>
                  
                  <Button
                    onClick={analyzeSymptoms}
                    disabled={!inputText.trim() || isAnalyzing}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-5 rounded-xl"
                  >
                    {isAnalyzing ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        {t.analyzing}
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        {t.analyze}
                      </span>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            <AnimatePresence mode="wait">
              {results && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mt-4 space-y-4"
                >
                  {/* Detected Symptoms */}
                  {results.success && results.symptoms.length > 0 && (
                    <Card className="border-0 shadow-lg">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm flex items-center gap-2 text-gray-700">
                          <Activity className="w-4 h-4 text-emerald-500" />
                          {t.detectedSymptoms}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex flex-wrap gap-2">
                          {results.symptoms.map((symptom, idx) => (
                            <Badge key={idx} variant="secondary" className="bg-emerald-50 text-emerald-700 capitalize">
                              {symptom.replace(/_/g, ' ')}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Emergency Warning */}
                  {results.hasCritical && (
                    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                        <div>
                          <h4 className="font-bold text-red-700">{t.emergency}</h4>
                          <p className="text-sm text-red-600">{t.emergencyDesc}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Disease Predictions */}
                  {results.predictions?.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-base font-semibold text-gray-800">{t.possibleConditions}</h3>
                      {results.predictions.map((prediction, idx) => (
                        <Card key={idx} className={`border-0 shadow-lg ${prediction.urgency === 'critical' ? 'ring-2 ring-red-400' : ''}`}>
                          <CardHeader className="pb-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="text-base text-gray-800">
                                  {prediction.name[language] || prediction.name.en}
                                </CardTitle>
                              </div>
                              <Badge className={getUrgencyColor(prediction.urgency)}>
                                {prediction.matchScore}%
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            {/* Remedies */}
                            <div className="bg-green-50 rounded-lg p-3">
                              <h5 className="text-sm font-semibold text-green-700 mb-2 flex items-center gap-2">
                                <Home className="w-4 h-4" />
                                {t.homeRemedies}
                              </h5>
                              <ul className="space-y-1">
                                {(prediction.homeRemedies[language] || prediction.homeRemedies.en).slice(0, 3).map((remedy, rIdx) => (
                                  <li key={rIdx} className="text-xs text-green-600 flex items-start gap-2">
                                    <ChevronRight className="w-3 h-3 mt-0.5 shrink-0" />
                                    {remedy}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            {/* When to see doctor */}
                            <div className={`rounded-lg p-3 ${prediction.urgency === 'critical' ? 'bg-red-50' : 'bg-amber-50'}`}>
                              <h5 className={`text-sm font-semibold mb-1 flex items-center gap-2 ${
                                prediction.urgency === 'critical' ? 'text-red-700' : 'text-amber-700'
                              }`}>
                                <Clock className="w-4 h-4" />
                                {t.whenToSeeDoctor}
                              </h5>
                              <p className={`text-xs ${prediction.urgency === 'critical' ? 'text-red-600' : 'text-amber-600'}`}>
                                {prediction.whenToSeeDoctor[language] || prediction.whenToSeeDoctor.en}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {/* Disclaimer */}
                  <Card className="border-0 bg-gray-50">
                    <CardContent className="py-3">
                      <p className="text-xs text-gray-500 flex items-start gap-2">
                        <Shield className="w-4 h-4 shrink-0" />
                        {t.disclaimer}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </TabsContent>

          {/* Image Analysis Tab */}
          <TabsContent value="image">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                <CardTitle className="flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  {t.imageAnalysis}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                
                {!imagePreview ? (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-purple-400 transition-colors"
                  >
                    <Upload className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                    <p className="text-gray-600">{t.uploadImage}</p>
                    <p className="text-xs text-gray-400 mt-1">Rashes, wounds, skin issues</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Selected"
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <Button
                        size="icon"
                        variant="destructive"
                        className="absolute top-2 right-2"
                        onClick={() => {
                          setSelectedImage(null);
                          setImagePreview(null);
                          setImageResults(null);
                        }}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <Button
                      onClick={analyzeImageHandler}
                      disabled={isAnalyzingImage}
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500"
                    >
                      {isAnalyzingImage ? (
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      ) : (
                        <Sparkles className="w-5 h-5 mr-2" />
                      )}
                      {t.analyzeImage}
                    </Button>
                  </div>
                )}

                {/* Image Results */}
                {imageResults?.success && (
                  <div className="mt-4 space-y-3">
                    {imageResults.conditions.map((condition, idx) => (
                      <div key={idx} className="bg-purple-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-purple-800">{condition.name}</h4>
                          <Badge className="bg-purple-200 text-purple-800">
                            {condition.confidence}% confidence
                          </Badge>
                        </div>
                        <p className="text-sm text-purple-600">{condition.advice}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Health Tracker Tab */}
          <TabsContent value="tracker">
            <div className="space-y-4">
              {/* Blood Pressure */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Heart className="w-5 h-5 text-red-500" />
                    {t.bloodPressure}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder={t.systolic}
                      value={healthData.systolic}
                      onChange={(e) => setHealthData(prev => ({ ...prev, systolic: e.target.value }))}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      placeholder={t.diastolic}
                      value={healthData.diastolic}
                      onChange={(e) => setHealthData(prev => ({ ...prev, diastolic: e.target.value }))}
                      className="flex-1"
                    />
                    <Button onClick={() => saveHealthData('bp')} size="icon">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Blood Sugar */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Droplet className="w-5 h-5 text-blue-500" />
                    {t.bloodSugar}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder={t.sugarLevel}
                      value={healthData.sugar}
                      onChange={(e) => setHealthData(prev => ({ ...prev, sugar: e.target.value }))}
                      className="flex-1"
                    />
                    <Button onClick={() => saveHealthData('sugar')} size="icon">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Weight & BMI */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Scale className="w-5 h-5 text-green-500" />
                    {t.weight} & {t.bmi}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder={t.weightKg}
                      value={healthData.weight}
                      onChange={(e) => setHealthData(prev => ({ ...prev, weight: e.target.value }))}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      placeholder={t.heightCm}
                      value={healthData.height}
                      onChange={(e) => setHealthData(prev => ({ ...prev, height: e.target.value }))}
                      className="flex-1"
                    />
                    <Button onClick={() => saveHealthData('weight')} size="icon">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* History */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{t.history}</CardTitle>
                </CardHeader>
                <CardContent>
                  {healthHistory.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-4">{t.noData}</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {healthHistory.slice(0, 20).map((record, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg text-sm">
                          <div className="flex items-center gap-2">
                            {record.type === 'bp' && <Heart className="w-4 h-4 text-red-500" />}
                            {record.type === 'sugar' && <Droplet className="w-4 h-4 text-blue-500" />}
                            {record.type === 'weight' && <Scale className="w-4 h-4 text-green-500" />}
                            <span>
                              {record.type === 'bp' && `${record.systolic}/${record.diastolic}`}
                              {record.type === 'sugar' && `${record.sugar} mg/dL`}
                              {record.type === 'weight' && `${record.weight} kg ${record.bmi ? `(BMI: ${record.bmi})` : ''}`}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            {record.category && (
                              <Badge className={`text-xs ${record.category.color?.replace('text-', 'bg-').replace('-500', '-100')} ${record.category.color}`}>
                                {record.category.label}
                              </Badge>
                            )}
                            <span className="text-xs text-gray-400">
                              {new Date(record.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Medicine Reminder Tab */}
          <TabsContent value="medicine">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-amber-500 text-white">
                <CardTitle className="flex items-center gap-2">
                  <Pill className="w-5 h-5" />
                  {t.medicineReminder}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <Link to={createPageUrl('MedicineReminder')}>
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500">
                    <Bell className="w-5 h-5 mr-2" />
                    {t.medicineReminder}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}