import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Heart, Activity, AlertTriangle, CheckCircle2, Stethoscope,
  Home, Clock, Wifi, WifiOff, Sparkles, ChevronRight, Pill, Shield,
  Mic, MicOff, Volume2, VolumeX, Camera, Upload, Image as ImageIcon,
  LineChart, Droplet, Scale, Ruler, Plus, Loader2, X, Bell,
  Hospital, Phone, MapPin, Download, UploadCloud, Trash2, 
  Sun, Moon, Settings, FileJson, AlertCircle, Navigation,
  HelpCircle, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { symptomAnalyzer } from '../components/health/SymptomAnalyzer';
import { voiceService } from './Components/health/VoiceService';
import { imageAnalyzer } from '../components/health/ImageAnalyzer';
import { healthUtils } from './Components/health/HealthUtils';
import { hospitalDatabase } from '../components/health/HospitalDatabase';
import { dataBackup } from './Components/health/DataBackup';
import { themes, getTheme, saveTheme, loadTheme } from './Components/health/ThemeProvider';

// Translations
const translations = {
  en: {
    title: "Swasthya Mitra",
    subtitle: "Offline AI Health Companion",
    offline: "Offline Mode",
    online: "Online",
    describeSymptoms: "Describe Your Symptoms",
    placeholder: "Type how you're feeling...\n• I have a headache and fever\n• My stomach hurts\n• Feeling dizzy and tired",
    analyze: "Analyze Symptoms",
    analyzing: "Analyzing...",
    detectedSymptoms: "Detected Symptoms",
    possibleConditions: "Possible Conditions",
    homeRemedies: "Home Remedies",
    firstAid: "First Aid Steps",
    riskLevel: "Risk Level",
    whenToSeeDoctor: "When to See Doctor",
    speakNow: "Speak now...",
    listening: "Listening...",
    tapToSpeak: "Tap to speak",
    stopListening: "Stop",
    emergency: "Medical Emergency Possible",
    emergencyDesc: "Seek immediate medical attention",
    disclaimer: "This is for guidance only. Not a medical diagnosis.",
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
    selectLanguage: "Language",
    hospitals: "Nearby Hospitals",
    emergencyNumbers: "Emergency Numbers",
    selectCity: "Select City",
    allCities: "All Cities",
    emergency24x7: "24x7 Emergency",
    governmentHospital: "Government",
    privateHospital: "Private",
    call: "Call",
    settings: "Settings",
    darkMode: "Dark Mode",
    exportData: "Export Backup",
    importData: "Import Backup",
    clearData: "Clear All Data",
    dataExported: "Data exported successfully!",
    dataImported: "Data imported successfully!",
    dataCleared: "All data cleared!",
    confirmClear: "Are you sure? This will delete all your health records.",
    cancel: "Cancel",
    confirm: "Confirm",
    storageUsed: "Storage Used",
    symptoms: "Symptoms",
    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",
    safeGuidance: "Safe Guidance",
    ambulance: "Ambulance",
    police: "Police",
    fire: "Fire",
    nationalEmergency: "National Emergency"
  },
  hi: {
    title: "स्वास्थ्य मित्र",
    subtitle: "ऑफ़लाइन AI स्वास्थ्य साथी",
    offline: "ऑफ़लाइन मोड",
    online: "ऑनलाइन",
    describeSymptoms: "अपने लक्षण बताएं",
    placeholder: "आप कैसा महसूस कर रहे हैं बताएं...\n• मुझे सिरदर्द और बुखार है\n• मेरे पेट में दर्द है\n• चक्कर आ रहा है",
    analyze: "लक्षण विश्लेषण करें",
    analyzing: "विश्लेषण हो रहा है...",
    detectedSymptoms: "पहचाने गए लक्षण",
    possibleConditions: "संभावित स्थितियां",
    homeRemedies: "घरेलू उपचार",
    firstAid: "प्राथमिक चिकित्सा",
    riskLevel: "जोखिम स्तर",
    whenToSeeDoctor: "डॉक्टर से कब मिलें",
    speakNow: "अभी बोलें...",
    listening: "सुन रहे हैं...",
    tapToSpeak: "बोलने के लिए टैप करें",
    stopListening: "रुकें",
    emergency: "चिकित्सा आपातकाल संभव",
    emergencyDesc: "तुरंत चिकित्सा सहायता लें",
    disclaimer: "यह केवल मार्गदर्शन है। चिकित्सा निदान नहीं।",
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
    selectLanguage: "भाषा",
    hospitals: "नजदीकी अस्पताल",
    emergencyNumbers: "आपातकालीन नंबर",
    selectCity: "शहर चुनें",
    allCities: "सभी शहर",
    emergency24x7: "24x7 आपातकालीन",
    governmentHospital: "सरकारी",
    privateHospital: "प्राइवेट",
    call: "कॉल करें",
    settings: "सेटिंग्स",
    darkMode: "डार्क मोड",
    exportData: "बैकअप निर्यात",
    importData: "बैकअप आयात",
    clearData: "सभी डेटा हटाएं",
    dataExported: "डेटा सफलतापूर्वक निर्यात!",
    dataImported: "डेटा सफलतापूर्वक आयात!",
    dataCleared: "सभी डेटा हटा दिया गया!",
    confirmClear: "क्या आप सुनिश्चित हैं? यह सभी स्वास्थ्य रिकॉर्ड हटा देगा।",
    cancel: "रद्द करें",
    confirm: "पुष्टि करें",
    storageUsed: "स्टोरेज उपयोग",
    symptoms: "लक्षण",
    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    critical: "गंभीर",
    safeGuidance: "सुरक्षित मार्गदर्शन",
    ambulance: "एम्बुलेंस",
    police: "पुलिस",
    fire: "फायर",
    nationalEmergency: "राष्ट्रीय आपातकाल"
  },
  kn: {
    title: "ಸ್ವಾಸ್ಥ್ಯ ಮಿತ್ರ",
    subtitle: "ಆಫ್‌ಲೈನ್ AI ಆರೋಗ್ಯ ಸಂಗಾತಿ",
    offline: "ಆಫ್‌ಲೈನ್ ಮೋಡ್",
    online: "ಆನ್‌ಲೈನ್",
    describeSymptoms: "ನಿಮ್ಮ ಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ",
    placeholder: "ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ ಬರೆಯಿರಿ...\n• ನನಗೆ ತಲೆನೋವು ಮತ್ತು ಜ್ವರ ಇದೆ\n• ನನ್ನ ಹೊಟ್ಟೆ ನೋವಾಗುತ್ತಿದೆ\n• ತಲೆ ತಿರುಗುತ್ತಿದೆ",
    analyze: "ಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
    analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    detectedSymptoms: "ಪತ್ತೆಯಾದ ಲಕ್ಷಣಗಳು",
    possibleConditions: "ಸಂಭಾವ್ಯ ಪರಿಸ್ಥಿತಿಗಳು",
    homeRemedies: "ಮನೆ ಮದ್ದುಗಳು",
    firstAid: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
    riskLevel: "ಅಪಾಯ ಮಟ್ಟ",
    whenToSeeDoctor: "ವೈದ್ಯರನ್ನು ಯಾವಾಗ ಭೇಟಿ ಮಾಡಬೇಕು",
    speakNow: "ಈಗ ಮಾತನಾಡಿ...",
    listening: "ಕೇಳುತ್ತಿದ್ದೇವೆ...",
    tapToSpeak: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    stopListening: "ನಿಲ್ಲಿಸಿ",
    emergency: "ವೈದ್ಯಕೀಯ ತುರ್ತು ಸಾಧ್ಯ",
    emergencyDesc: "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ",
    disclaimer: "ಇದು ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯ ಅಲ್ಲ.",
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
    selectLanguage: "ಭಾಷೆ",
    hospitals: "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳು",
    emergencyNumbers: "ತುರ್ತು ಸಂಖ್ಯೆಗಳು",
    selectCity: "ನಗರ ಆಯ್ಕೆಮಾಡಿ",
    allCities: "ಎಲ್ಲಾ ನಗರಗಳು",
    emergency24x7: "24x7 ತುರ್ತು",
    governmentHospital: "ಸರ್ಕಾರಿ",
    privateHospital: "ಖಾಸಗಿ",
    call: "ಕರೆ ಮಾಡಿ",
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    darkMode: "ಡಾರ್ಕ್ ಮೋಡ್",
    exportData: "ಬ್ಯಾಕಪ್ ರಫ್ತು",
    importData: "ಬ್ಯಾಕಪ್ ಆಮದು",
    clearData: "ಎಲ್ಲಾ ಡೇಟಾ ತೆಗೆದುಹಾಕಿ",
    dataExported: "ಡೇಟಾ ಯಶಸ್ವಿಯಾಗಿ ರಫ್ತಾಯಿತು!",
    dataImported: "ಡೇಟಾ ಯಶಸ್ವಿಯಾಗಿ ಆಮದಾಯಿತು!",
    dataCleared: "ಎಲ್ಲಾ ಡೇಟಾ ತೆಗೆದುಹಾಕಲಾಗಿದೆ!",
    confirmClear: "ನೀವು ಖಚಿತವೇ? ಇದು ಎಲ್ಲಾ ಆರೋಗ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಳಿಸುತ್ತದೆ.",
    cancel: "ರದ್ದುಮಾಡಿ",
    confirm: "ದೃಢೀಕರಿಸಿ",
    storageUsed: "ಸಂಗ್ರಹಣೆ ಬಳಕೆ",
    symptoms: "ಲಕ್ಷಣಗಳು",
    low: "ಕಡಿಮೆ",
    medium: "ಮಧ್ಯಮ",
    high: "ಹೆಚ್ಚು",
    critical: "ತೀವ್ರ",
    safeGuidance: "ಸುರಕ್ಷಿತ ಮಾರ್ಗದರ್ಶನ",
    ambulance: "ಆಂಬ್ಯುಲೆನ್ಸ್",
    police: "ಪೊಲೀಸ್",
    fire: "ಅಗ್ನಿಶಾಮಕ",
    nationalEmergency: "ರಾಷ್ಟ್ರೀಯ ತುರ್ತು"
  }
};

export default function SwasthyaMitra() {
  const [language, setLanguage] = useState('en');
  const [theme, setThemeState] = useState('light');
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
  
  // Hospital state
  const [selectedCity, setSelectedCity] = useState('all');
  const [hospitals, setHospitals] = useState([]);
  
  // Settings state
  const [showSettings, setShowSettings] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const fileInputRef = useRef(null);
  const importInputRef = useRef(null);
  const t = translations[language];
  const currentTheme = getTheme(theme);

  // Initialize
  useEffect(() => {
    const savedLang = localStorage.getItem('swasthyaMitra_language');
    const savedTheme = loadTheme();
    if (savedLang) setLanguage(savedLang);
    if (savedTheme) setThemeState(savedTheme);
    
    // Load hospitals
    setHospitals(hospitalDatabase.hospitals);
  }, []);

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
    const saved = localStorage.getItem('swasthyaMitra_healthHistory');
    if (saved) {
      setHealthHistory(JSON.parse(saved));
    }
    const savedHeight = localStorage.getItem('swasthyaMitra_height');
    if (savedHeight) {
      setHealthData(prev => ({ ...prev, height: savedHeight }));
    }
  }, []);

  // Save language
  useEffect(() => {
    localStorage.setItem('swasthyaMitra_language', language);
  }, [language]);

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setThemeState(newTheme);
    saveTheme(newTheme);
  };

  // Show toast
  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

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
  const startVoiceInput = () => {
    if (!voiceService.isRecognitionSupported()) {
      alert('Speech recognition not supported');
      return;
    }
    
    setIsListening(true);
    setInterimText('');
    
    voiceService.startListening(
      language,
      (result) => {
        setInterimText(result.interimTranscript);
        if (result.isFinal) {
          setInputText(prev => prev + ' ' + result.finalTranscript);
        }
      },
      (error) => {
        console.error('Voice error:', error);
        setIsListening(false);
      },
      (finalText) => {
        setIsListening(false);
        setInterimText('');
        if (finalText.trim()) {
          setInputText(prev => (prev + ' ' + finalText).trim());
        }
      }
    );
  };

  const stopVoiceInput = () => {
    voiceService.stopListening();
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
        localStorage.setItem('swasthyaMitra_height', healthData.height);
      }
    } else {
      return;
    }
    
    const newHistory = [record, ...healthHistory].slice(0, 100);
    setHealthHistory(newHistory);
    localStorage.setItem('swasthyaMitra_healthHistory', JSON.stringify(newHistory));
    
    if (type === 'bp') {
      setHealthData(prev => ({ ...prev, systolic: '', diastolic: '' }));
    } else if (type === 'sugar') {
      setHealthData(prev => ({ ...prev, sugar: '' }));
    } else if (type === 'weight') {
      setHealthData(prev => ({ ...prev, weight: '' }));
    }
  };

  // Filter hospitals by city
  const filteredHospitals = selectedCity === 'all' 
    ? hospitals 
    : hospitals.filter(h => h.city === selectedCity);

  // Data backup handlers
  const handleExport = () => {
    dataBackup.downloadBackup();
    showToast(t.dataExported);
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        await dataBackup.importFromFile(file);
        showToast(t.dataImported);
        window.location.reload();
      } catch (error) {
        console.error('Import error:', error);
      }
    }
  };

  const handleClearData = () => {
    dataBackup.clearAllData();
    setShowClearConfirm(false);
    showToast(t.dataCleared);
    window.location.reload();
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'critical': return 'bg-red-500 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      default: return 'bg-green-500 text-white';
    }
  };

  const getRiskLabel = (urgency) => {
    const labels = {
      critical: { en: 'Critical', hi: 'गंभीर', kn: 'ತೀವ್ರ' },
      high: { en: 'High', hi: 'उच्च', kn: 'ಹೆಚ್ಚು' },
      medium: { en: 'Medium', hi: 'मध्यम', kn: 'ಮಧ್ಯಮ' },
      low: { en: 'Low', hi: 'कम', kn: 'ಕಡಿಮೆ' }
    };
    return labels[urgency]?.[language] || labels[urgency]?.en || urgency;
  };

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-emerald-50 via-white to-teal-50'}`}>
      {/* Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-6 py-3 rounded-full shadow-lg z-50"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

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
            <span className="text-sm font-medium">{t.offline} - Works 100% Offline!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Health Warnings Modal */}
      <AnimatePresence>
        {healthWarnings.length > 0 && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <Card className={`max-w-md w-full ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
              <CardHeader className="bg-red-500 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-6 h-6" />
                  {t.warning}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                {healthWarnings.map((warning, idx) => (
                  <p key={idx} className={`mb-2 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>{warning.message}</p>
                ))}
                <Button 
                  onClick={() => setHealthWarnings([])} 
                  className="w-full mt-4 bg-red-500 hover:bg-red-600"
                >
                  OK
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clear Data Confirmation */}
      <AnimatePresence>
        {showClearConfirm && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <Card className={`max-w-md w-full ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
              <CardHeader>
                <CardTitle className={`flex items-center gap-2 ${isDark ? 'text-white' : ''}`}>
                  <AlertCircle className="w-6 h-6 text-red-500" />
                  {t.clearData}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{t.confirmClear}</p>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setShowClearConfirm(false)} className="flex-1">
                    {t.cancel}
                  </Button>
                  <Button onClick={handleClearData} className="flex-1 bg-red-500 hover:bg-red-600">
                    {t.confirm}
                  </Button>
                </div>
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
          <h1 className={`text-2xl md:text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent`}>
            {t.title}
          </h1>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.subtitle}</p>
          
          {/* Controls */}
          <div className="flex items-center justify-center gap-2 mt-3 flex-wrap">
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className={`w-28 h-8 text-xs ${isDark ? 'bg-gray-800 border-gray-700 text-white' : ''}`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिन्दी</SelectItem>
                <SelectItem value="kn">ಕನ್ನಡ</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              size="icon"
              className={`h-8 w-8 ${isDark ? 'border-gray-700 text-gray-300' : ''}`}
              onClick={toggleTheme}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            <Button
              variant="outline"
              size="icon"
              className={`h-8 w-8 ${isDark ? 'border-gray-700 text-gray-300' : ''}`}
              onClick={() => setShowSettings(true)}
            >
              <Settings className="w-4 h-4" />
            </Button>
            
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs ${
              isOnline 
                ? (isDark ? 'text-emerald-400 bg-emerald-900/30' : 'text-emerald-600 bg-emerald-50')
                : (isDark ? 'text-amber-400 bg-amber-900/30' : 'text-amber-600 bg-amber-50')
            }`}>
              {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
              <span>{isOnline ? t.online : t.offline}</span>
            </div>
          </div>
        </motion.div>

        {/* Settings Dialog */}
        <Dialog open={showSettings} onOpenChange={setShowSettings}>
          <DialogContent className={isDark ? 'bg-gray-800 text-white border-gray-700' : ''}>
            <DialogHeader>
              <DialogTitle>{t.settings}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="flex items-center justify-between">
                <Label>{t.darkMode}</Label>
                <Switch checked={isDark} onCheckedChange={toggleTheme} />
              </div>
              
              <div className="border-t pt-4 space-y-2">
                <Button onClick={handleExport} variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  {t.exportData}
                </Button>
                
                <input
                  ref={importInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                />
                <Button 
                  onClick={() => importInputRef.current?.click()} 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  <UploadCloud className="w-4 h-4 mr-2" />
                  {t.importData}
                </Button>
                
                <Button 
                  onClick={() => setShowClearConfirm(true)} 
                  variant="outline" 
                  className="w-full justify-start text-red-500 hover:text-red-600"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  {t.clearData}
                </Button>
              </div>
              
              <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                {t.storageUsed}: {dataBackup.getStorageInfo().totalKB} KB
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className={`grid grid-cols-5 mb-4 ${isDark ? 'bg-gray-800' : ''}`}>
            <TabsTrigger value="symptoms" className="text-xs p-2">
              <Stethoscope className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="image" className="text-xs p-2">
              <Camera className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="tracker" className="text-xs p-2">
              <LineChart className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="medicine" className="text-xs p-2">
              <Pill className="w-4 h-4" />
            </TabsTrigger>
            <TabsTrigger value="hospitals" className="text-xs p-2">
              <Hospital className="w-4 h-4" />
            </TabsTrigger>
          </TabsList>

          {/* Symptoms Tab */}
          <TabsContent value="symptoms">
            <Card className={`border-0 shadow-xl overflow-hidden ${isDark ? 'bg-gray-800' : ''}`}>
              <CardHeader className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white pb-6">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Stethoscope className="w-5 h-5" />
                  {t.describeSymptoms}
                </CardTitle>
              </CardHeader>
              <CardContent className={`pt-6 -mt-3 rounded-t-2xl relative ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
                <Textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={t.placeholder}
                  className={`min-h-[120px] text-base resize-none rounded-xl ${isDark ? 'bg-gray-700 border-gray-600 text-white placeholder:text-gray-400' : ''}`}
                />
                
                {isListening && (
                  <div className={`mt-2 p-3 rounded-xl flex items-center gap-2 ${isDark ? 'bg-emerald-900/30' : 'bg-emerald-50'}`}>
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                    <span className={`text-sm ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}>{t.listening}</span>
                    <span className={`text-sm flex-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{interimText}</span>
                  </div>
                )}
                
                <div className="flex gap-2 mt-4">
                  <Button
                    variant={isListening ? "destructive" : "outline"}
                    size="icon"
                    onClick={isListening ? stopVoiceInput : startVoiceInput}
                    className={`shrink-0 ${isDark && !isListening ? 'border-gray-600' : ''}`}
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
                  {results.success && results.symptoms.length > 0 && (
                    <Card className={`border-0 shadow-lg ${isDark ? 'bg-gray-800' : ''}`}>
                      <CardHeader className="pb-2">
                        <CardTitle className={`text-sm flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          <Activity className="w-4 h-4 text-emerald-500" />
                          {t.detectedSymptoms}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex flex-wrap gap-2">
                          {results.symptoms.map((symptom, idx) => (
                            <Badge key={idx} variant="secondary" className={`capitalize ${isDark ? 'bg-emerald-900/50 text-emerald-400' : 'bg-emerald-50 text-emerald-700'}`}>
                              {symptom.replace(/_/g, ' ')}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {results.hasCritical && (
                    <div className={`border-2 rounded-xl p-4 ${isDark ? 'bg-red-900/30 border-red-800' : 'bg-red-50 border-red-200'}`}>
                      <div className="flex items-center gap-3">
                        <AlertTriangle className="w-6 h-6 text-red-600" />
                        <div>
                          <h4 className={`font-bold ${isDark ? 'text-red-400' : 'text-red-700'}`}>{t.emergency}</h4>
                          <p className={`text-sm ${isDark ? 'text-red-300' : 'text-red-600'}`}>{t.emergencyDesc}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {results.predictions?.length > 0 && (
                    <div className="space-y-3">
                      <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>{t.possibleConditions}</h3>
                      {results.predictions.map((prediction, idx) => (
                        <Card key={idx} className={`border-0 shadow-lg ${prediction.urgency === 'critical' ? 'ring-2 ring-red-400' : ''} ${isDark ? 'bg-gray-800' : ''}`}>
                          <CardHeader className="pb-2">
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className={`text-base ${isDark ? 'text-white' : 'text-gray-800'}`}>
                                  {prediction.name[language] || prediction.name.en}
                                </CardTitle>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge className={getUrgencyColor(prediction.urgency)}>
                                    {t.riskLevel}: {getRiskLabel(prediction.urgency)}
                                  </Badge>
                                </div>
                              </div>
                              <Badge variant="outline" className={isDark ? 'border-gray-600 text-gray-300' : ''}>
                                {prediction.matchScore}%
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className={`rounded-lg p-3 ${isDark ? 'bg-green-900/30' : 'bg-green-50'}`}>
                              <h5 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${isDark ? 'text-green-400' : 'text-green-700'}`}>
                                <Home className="w-4 h-4" />
                                {t.firstAid} / {t.homeRemedies}
                              </h5>
                              <ul className="space-y-1">
                                {(prediction.homeRemedies[language] || prediction.homeRemedies.en).slice(0, 3).map((remedy, rIdx) => (
                                  <li key={rIdx} className={`text-xs flex items-start gap-2 ${isDark ? 'text-green-300' : 'text-green-600'}`}>
                                    <ChevronRight className="w-3 h-3 mt-0.5 shrink-0" />
                                    {remedy}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div className={`rounded-lg p-3 ${prediction.urgency === 'critical' ? (isDark ? 'bg-red-900/30' : 'bg-red-50') : (isDark ? 'bg-amber-900/30' : 'bg-amber-50')}`}>
                              <h5 className={`text-sm font-semibold mb-1 flex items-center gap-2 ${
                                prediction.urgency === 'critical' 
                                  ? (isDark ? 'text-red-400' : 'text-red-700')
                                  : (isDark ? 'text-amber-400' : 'text-amber-700')
                              }`}>
                                <Clock className="w-4 h-4" />
                                {t.whenToSeeDoctor}
                              </h5>
                              <p className={`text-xs ${
                                prediction.urgency === 'critical'
                                  ? (isDark ? 'text-red-300' : 'text-red-600')
                                  : (isDark ? 'text-amber-300' : 'text-amber-600')
                              }`}>
                                {prediction.whenToSeeDoctor[language] || prediction.whenToSeeDoctor.en}
                              </p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  <Card className={`border-0 ${isDark ? 'bg-gray-800/50' : 'bg-gray-50'}`}>
                    <CardContent className="py-3">
                      <p className={`text-xs flex items-start gap-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <Info className="w-4 h-4 shrink-0" />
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
            <Card className={`border-0 shadow-xl ${isDark ? 'bg-gray-800' : ''}`}>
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
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                      isDark ? 'border-gray-600 hover:border-purple-400' : 'border-gray-300 hover:border-purple-400'
                    }`}
                  >
                    <Upload className={`w-12 h-12 mx-auto mb-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                    <p className={isDark ? 'text-gray-300' : 'text-gray-600'}>{t.uploadImage}</p>
                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Rashes, wounds, swelling, eye issues</p>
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

                {imageResults?.success && (
                  <div className="mt-4 space-y-3">
                    {imageResults.conditions.map((condition, idx) => (
                      <div key={idx} className={`rounded-xl p-4 ${isDark ? 'bg-purple-900/30' : 'bg-purple-50'}`}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className={`font-semibold ${isDark ? 'text-purple-300' : 'text-purple-800'}`}>{condition.name}</h4>
                          <Badge className={`${isDark ? 'bg-purple-800 text-purple-200' : 'bg-purple-200 text-purple-800'}`}>
                            {condition.confidence}%
                          </Badge>
                        </div>
                        <p className={`text-sm ${isDark ? 'text-purple-200' : 'text-purple-600'}`}>{condition.advice}</p>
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
              <Card className={`border-0 shadow-lg ${isDark ? 'bg-gray-800' : ''}`}>
                <CardHeader className="pb-2">
                  <CardTitle className={`text-base flex items-center gap-2 ${isDark ? 'text-white' : ''}`}>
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
                      className={`flex-1 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : ''}`}
                    />
                    <Input
                      type="number"
                      placeholder={t.diastolic}
                      value={healthData.diastolic}
                      onChange={(e) => setHealthData(prev => ({ ...prev, diastolic: e.target.value }))}
                      className={`flex-1 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : ''}`}
                    />
                    <Button onClick={() => saveHealthData('bp')} size="icon" className="bg-red-500 hover:bg-red-600">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className={`border-0 shadow-lg ${isDark ? 'bg-gray-800' : ''}`}>
                <CardHeader className="pb-2">
                  <CardTitle className={`text-base flex items-center gap-2 ${isDark ? 'text-white' : ''}`}>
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
                      className={`flex-1 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : ''}`}
                    />
                    <Button onClick={() => saveHealthData('sugar')} size="icon" className="bg-blue-500 hover:bg-blue-600">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className={`border-0 shadow-lg ${isDark ? 'bg-gray-800' : ''}`}>
                <CardHeader className="pb-2">
                  <CardTitle className={`text-base flex items-center gap-2 ${isDark ? 'text-white' : ''}`}>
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
                      className={`flex-1 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : ''}`}
                    />
                    <Input
                      type="number"
                      placeholder={t.heightCm}
                      value={healthData.height}
                      onChange={(e) => setHealthData(prev => ({ ...prev, height: e.target.value }))}
                      className={`flex-1 ${isDark ? 'bg-gray-700 border-gray-600 text-white' : ''}`}
                    />
                    <Button onClick={() => saveHealthData('weight')} size="icon" className="bg-green-500 hover:bg-green-600">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className={`border-0 shadow-lg ${isDark ? 'bg-gray-800' : ''}`}>
                <CardHeader className="pb-2">
                  <CardTitle className={`text-base ${isDark ? 'text-white' : ''}`}>{t.history}</CardTitle>
                </CardHeader>
                <CardContent>
                  {healthHistory.length === 0 ? (
                    <p className={`text-sm text-center py-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{t.noData}</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {healthHistory.slice(0, 20).map((record, idx) => (
                        <div key={idx} className={`flex items-center justify-between p-2 rounded-lg text-sm ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                          <div className="flex items-center gap-2">
                            {record.type === 'bp' && <Heart className="w-4 h-4 text-red-500" />}
                            {record.type === 'sugar' && <Droplet className="w-4 h-4 text-blue-500" />}
                            {record.type === 'weight' && <Scale className="w-4 h-4 text-green-500" />}
                            <span className={isDark ? 'text-gray-200' : ''}>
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
                            <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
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

          {/* Medicine Tab */}
          <TabsContent value="medicine">
            <Card className={`border-0 shadow-xl ${isDark ? 'bg-gray-800' : ''}`}>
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

          {/* Hospitals Tab */}
          <TabsContent value="hospitals">
            <div className="space-y-4">
              {/* Emergency Numbers */}
              <Card className={`border-0 shadow-lg ${isDark ? 'bg-gray-800' : ''}`}>
                <CardHeader className="bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-t-lg pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Phone className="w-5 h-5" />
                    {t.emergencyNumbers}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <div className="grid grid-cols-2 gap-2">
                    <a href="tel:108" className={`flex items-center gap-2 p-3 rounded-lg ${isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-50 text-red-700'}`}>
                      <Phone className="w-4 h-4" />
                      <div>
                        <p className="font-bold">108</p>
                        <p className="text-xs opacity-80">{t.ambulance}</p>
                      </div>
                    </a>
                    <a href="tel:112" className={`flex items-center gap-2 p-3 rounded-lg ${isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-50 text-blue-700'}`}>
                      <Phone className="w-4 h-4" />
                      <div>
                        <p className="font-bold">112</p>
                        <p className="text-xs opacity-80">{t.nationalEmergency}</p>
                      </div>
                    </a>
                    <a href="tel:100" className={`flex items-center gap-2 p-3 rounded-lg ${isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-50 text-green-700'}`}>
                      <Phone className="w-4 h-4" />
                      <div>
                        <p className="font-bold">100</p>
                        <p className="text-xs opacity-80">{t.police}</p>
                      </div>
                    </a>
                    <a href="tel:101" className={`flex items-center gap-2 p-3 rounded-lg ${isDark ? 'bg-orange-900/30 text-orange-400' : 'bg-orange-50 text-orange-700'}`}>
                      <Phone className="w-4 h-4" />
                      <div>
                        <p className="font-bold">101</p>
                        <p className="text-xs opacity-80">{t.fire}</p>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Hospital List */}
              <Card className={`border-0 shadow-lg ${isDark ? 'bg-gray-800' : ''}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className={`text-base flex items-center gap-2 ${isDark ? 'text-white' : ''}`}>
                      <Hospital className="w-5 h-5 text-emerald-500" />
                      {t.hospitals}
                    </CardTitle>
                    <Select value={selectedCity} onValueChange={setSelectedCity}>
                      <SelectTrigger className={`w-32 h-8 text-xs ${isDark ? 'bg-gray-700 border-gray-600 text-white' : ''}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">{t.allCities}</SelectItem>
                        {hospitalDatabase.getCities().map(city => (
                          <SelectItem key={city} value={city}>{city}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {filteredHospitals.map(hospital => (
                      <div key={hospital.id} className={`p-3 rounded-xl border ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className={`font-semibold ${isDark ? 'text-white' : ''}`}>
                              {hospital.name[language] || hospital.name.en}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="outline" className={`text-xs ${isDark ? 'border-gray-500 text-gray-300' : ''}`}>
                                {hospital.city}
                              </Badge>
                              {hospital.emergency && (
                                <Badge className="text-xs bg-red-500">{t.emergency24x7}</Badge>
                              )}
                              <Badge variant="secondary" className={`text-xs ${isDark ? 'bg-gray-600 text-gray-300' : ''}`}>
                                {hospital.type === 'government' ? t.governmentHospital : t.privateHospital}
                              </Badge>
                            </div>
                            <p className={`text-xs mt-2 flex items-start gap-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                              <MapPin className="w-3 h-3 mt-0.5 shrink-0" />
                              {hospital.address[language] || hospital.address.en}
                            </p>
                          </div>
                          <a href={`tel:${hospital.phone}`}>
                            <Button size="sm" className="bg-emerald-500 hover:bg-emerald-600">
                              <Phone className="w-4 h-4 mr-1" />
                              {t.call}
                            </Button>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}