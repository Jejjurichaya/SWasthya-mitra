// ============================================
// HEALTH CALCULATION UTILITIES
// ============================================

export const healthUtils = {
  // Calculate BMI
  calculateBMI(weightKg, heightCm) {
    if (!weightKg || !heightCm) return null;
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    return Math.round(bmi * 10) / 10;
  },

  // Get BMI category
  getBMICategory(bmi, language = 'en') {
    const categories = {
      underweight: {
        en: "Underweight",
        hi: "कम वजन",
        kn: "ಕಡಿಮೆ ತೂಕ"
      },
      normal: {
        en: "Normal Weight",
        hi: "सामान्य वजन",
        kn: "ಸಾಮಾನ್ಯ ತೂಕ"
      },
      overweight: {
        en: "Overweight",
        hi: "अधिक वजन",
        kn: "ಅಧಿಕ ತೂಕ"
      },
      obese: {
        en: "Obese",
        hi: "मोटापा",
        kn: "ಬೊಜ್ಜು"
      }
    };

    if (bmi < 18.5) return { key: 'underweight', label: categories.underweight[language], color: 'text-blue-500' };
    if (bmi < 25) return { key: 'normal', label: categories.normal[language], color: 'text-green-500' };
    if (bmi < 30) return { key: 'overweight', label: categories.overweight[language], color: 'text-yellow-500' };
    return { key: 'obese', label: categories.obese[language], color: 'text-red-500' };
  },

  // Blood pressure categories
  getBPCategory(systolic, diastolic, language = 'en') {
    const categories = {
      low: {
        en: "Low Blood Pressure",
        hi: "निम्न रक्तचाप",
        kn: "ಕಡಿಮೆ ರಕ್ತದೊತ್ತಡ"
      },
      normal: {
        en: "Normal",
        hi: "सामान्य",
        kn: "ಸಾಮಾನ್ಯ"
      },
      elevated: {
        en: "Elevated",
        hi: "बढ़ा हुआ",
        kn: "ಏರಿಕೆ"
      },
      high1: {
        en: "High BP Stage 1",
        hi: "उच्च रक्तचाप स्टेज 1",
        kn: "ಹೆಚ್ಚಿನ ಬಿಪಿ ಹಂತ 1"
      },
      high2: {
        en: "High BP Stage 2",
        hi: "उच्च रक्तचाप स्टेज 2",
        kn: "ಹೆಚ್ಚಿನ ಬಿಪಿ ಹಂತ 2"
      },
      crisis: {
        en: "Hypertensive Crisis!",
        hi: "उच्च रक्तचाप आपातकाल!",
        kn: "ರಕ್ತದೊತ್ತಡ ಬಿಕ್ಕಟ್ಟು!"
      }
    };

    if (systolic < 90 || diastolic < 60) {
      return { key: 'low', label: categories.low[language], color: 'text-blue-500', urgent: false };
    }
    if (systolic < 120 && diastolic < 80) {
      return { key: 'normal', label: categories.normal[language], color: 'text-green-500', urgent: false };
    }
    if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
      return { key: 'elevated', label: categories.elevated[language], color: 'text-yellow-500', urgent: false };
    }
    if ((systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89)) {
      return { key: 'high1', label: categories.high1[language], color: 'text-orange-500', urgent: true };
    }
    if (systolic >= 180 || diastolic >= 120) {
      return { key: 'crisis', label: categories.crisis[language], color: 'text-red-600', urgent: true, critical: true };
    }
    if (systolic >= 140 || diastolic >= 90) {
      return { key: 'high2', label: categories.high2[language], color: 'text-red-500', urgent: true };
    }
    return { key: 'normal', label: categories.normal[language], color: 'text-green-500', urgent: false };
  },

  // Blood sugar categories (fasting)
  getSugarCategory(level, language = 'en') {
    const categories = {
      low: {
        en: "Low Blood Sugar",
        hi: "कम शुगर",
        kn: "ಕಡಿಮೆ ಸಕ್ಕರೆ"
      },
      normal: {
        en: "Normal",
        hi: "सामान्य",
        kn: "ಸಾಮಾನ್ಯ"
      },
      prediabetes: {
        en: "Pre-Diabetes Range",
        hi: "प्री-डायबिटीज़",
        kn: "ಪೂರ್ವ-ಮಧುಮೇಹ"
      },
      diabetes: {
        en: "Diabetes Range",
        hi: "मधुमेह सीमा",
        kn: "ಮಧುಮೇಹ ಮಟ್ಟ"
      },
      high: {
        en: "Very High - Seek Help!",
        hi: "बहुत अधिक - मदद लें!",
        kn: "ಅತಿ ಹೆಚ್ಚು - ಸಹಾಯ ಪಡೆಯಿರಿ!"
      }
    };

    if (level < 70) {
      return { key: 'low', label: categories.low[language], color: 'text-blue-500', urgent: true };
    }
    if (level <= 99) {
      return { key: 'normal', label: categories.normal[language], color: 'text-green-500', urgent: false };
    }
    if (level <= 125) {
      return { key: 'prediabetes', label: categories.prediabetes[language], color: 'text-yellow-500', urgent: false };
    }
    if (level <= 200) {
      return { key: 'diabetes', label: categories.diabetes[language], color: 'text-orange-500', urgent: true };
    }
    return { key: 'high', label: categories.high[language], color: 'text-red-600', urgent: true, critical: true };
  },

  // Health warnings based on values
  getHealthWarnings(data, language = 'en') {
    const warnings = [];

    // BMI warnings
    if (data.bmi) {
      const bmiCat = this.getBMICategory(data.bmi, language);
      if (bmiCat.key === 'underweight') {
        warnings.push({
          type: 'weight',
          severity: 'moderate',
          message: {
            en: "You are underweight. Consider eating more nutritious meals.",
            hi: "आपका वजन कम है। पौष्टिक भोजन खाएं।",
            kn: "ನಿಮ್ಮ ತೂಕ ಕಡಿಮೆ. ಪೌಷ್ಟಿಕ ಆಹಾರ ಸೇವಿಸಿ."
          }[language]
        });
      } else if (bmiCat.key === 'obese') {
        warnings.push({
          type: 'weight',
          severity: 'high',
          message: {
            en: "Your BMI indicates obesity. Please consult a doctor for weight management.",
            hi: "आपका BMI मोटापा दर्शाता है। वजन प्रबंधन के लिए डॉक्टर से मिलें।",
            kn: "ನಿಮ್ಮ BMI ಬೊಜ್ಜನ್ನು ಸೂಚಿಸುತ್ತದೆ. ತೂಕ ನಿರ್ವಹಣೆಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
          }[language]
        });
      }
    }

    // BP warnings
    if (data.systolic && data.diastolic) {
      const bpCat = this.getBPCategory(data.systolic, data.diastolic, language);
      if (bpCat.critical) {
        warnings.push({
          type: 'bp',
          severity: 'critical',
          message: {
            en: "EMERGENCY! Your blood pressure is dangerously high. Seek immediate medical attention!",
            hi: "आपातकाल! आपका रक्तचाप खतरनाक रूप से अधिक है। तुरंत चिकित्सा लें!",
            kn: "ತುರ್ತು! ನಿಮ್ಮ ರಕ್ತದೊತ್ತಡ ಅಪಾಯಕಾರಿಯಾಗಿ ಹೆಚ್ಚಾಗಿದೆ. ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ!"
          }[language]
        });
      } else if (bpCat.urgent) {
        warnings.push({
          type: 'bp',
          severity: 'high',
          message: {
            en: "Your blood pressure is elevated. Monitor regularly and consult a doctor.",
            hi: "आपका रक्तचाप बढ़ा हुआ है। नियमित जांच करें और डॉक्टर से मिलें।",
            kn: "ನಿಮ್ಮ ರಕ್ತದೊತ್ತಡ ಏರಿದೆ. ನಿಯಮಿತವಾಗಿ ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
          }[language]
        });
      }
    }

    // Sugar warnings
    if (data.sugar) {
      const sugarCat = this.getSugarCategory(data.sugar, language);
      if (sugarCat.critical) {
        warnings.push({
          type: 'sugar',
          severity: 'critical',
          message: {
            en: "ALERT! Your blood sugar is very high. Seek medical attention immediately!",
            hi: "सावधान! आपकी शुगर बहुत अधिक है। तुरंत चिकित्सा लें!",
            kn: "ಎಚ್ಚರಿಕೆ! ನಿಮ್ಮ ರಕ್ತದ ಸಕ್ಕರೆ ತುಂಬಾ ಹೆಚ್ಚಾಗಿದೆ. ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ!"
          }[language]
        });
      } else if (sugarCat.urgent && sugarCat.key === 'low') {
        warnings.push({
          type: 'sugar',
          severity: 'high',
          message: {
            en: "Your blood sugar is low. Eat something sweet immediately.",
            hi: "आपकी शुगर कम है। तुरंत कुछ मीठा खाएं।",
            kn: "ನಿಮ್ಮ ರಕ್ತದ ಸಕ್ಕರೆ ಕಡಿಮೆ. ತಕ್ಷಣ ಸಿಹಿ ತಿನ್ನಿ."
          }[language]
        });
      } else if (sugarCat.urgent) {
        warnings.push({
          type: 'sugar',
          severity: 'moderate',
          message: {
            en: "Your blood sugar is elevated. Monitor your diet and consult a doctor.",
            hi: "आपकी शुगर बढ़ी हुई है। आहार पर ध्यान दें और डॉक्टर से मिलें।",
            kn: "ನಿಮ್ಮ ರಕ್ತದ ಸಕ್ಕರೆ ಏರಿದೆ. ಆಹಾರವನ್ನು ಗಮನಿಸಿ ಮತ್ತು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
          }[language]
        });
      }
    }

    return warnings;
  }
};

export default healthUtils;