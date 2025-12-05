// ============================================
// OFFLINE AI SYMPTOM ANALYZER ENGINE
// ============================================

import { symptomsDatabase } from './SymptomsDatabase';

class SymptomAnalyzerEngine {
  constructor() {
    this.database = symptomsDatabase;
    this.buildSearchIndex();
  }

  buildSearchIndex() {
    this.normalizedSymptoms = {};
    this.allKeywords = [];
    
    Object.entries(this.database.synonyms).forEach(([mainSymptom, langVariations]) => {
      // Index all language variations
      Object.entries(langVariations).forEach(([lang, variations]) => {
        variations.forEach(variation => {
          this.normalizedSymptoms[variation.toLowerCase()] = mainSymptom;
          this.allKeywords.push(variation.toLowerCase());
        });
      });
      this.normalizedSymptoms[mainSymptom.toLowerCase()] = mainSymptom;
      this.allKeywords.push(mainSymptom.toLowerCase());
    });
  }

  // Levenshtein distance for fuzzy matching
  levenshteinDistance(str1, str2) {
    const m = str1.length;
    const n = str2.length;
    const dp = Array(m + 1).fill(null).map(() => Array(n + 1).fill(0));

    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (str1[i - 1] === str2[j - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
        } else {
          dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
        }
      }
    }
    return dp[m][n];
  }

  fuzzyMatch(input, target, threshold = 2) {
    const distance = this.levenshteinDistance(input.toLowerCase(), target.toLowerCase());
    const maxLen = Math.max(input.length, target.length);
    return distance <= Math.min(threshold, Math.floor(maxLen * 0.3));
  }

  // Detect language from text
  detectLanguage(text) {
    const hindiPattern = /[\u0900-\u097F]/;
    const kannadaPattern = /[\u0C80-\u0CFF]/;
    
    if (hindiPattern.test(text)) return 'hi';
    if (kannadaPattern.test(text)) return 'kn';
    return 'en';
  }

  // Extract symptoms from natural language (multilingual)
  extractSymptoms(text) {
    const cleanedText = text.toLowerCase()
      .replace(/[^\w\s\u0900-\u097F\u0C80-\u0CFF]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const foundSymptoms = new Set();
    const words = cleanedText.split(' ');
    const detectedLang = this.detectLanguage(text);

    // Check for exact and partial matches in all languages
    Object.entries(this.database.synonyms).forEach(([mainSymptom, langVariations]) => {
      Object.entries(langVariations).forEach(([lang, variations]) => {
        const allTerms = [mainSymptom, ...variations];
        
        allTerms.forEach(term => {
          const termLower = term.toLowerCase();
          
          // Exact phrase match
          if (cleanedText.includes(termLower)) {
            foundSymptoms.add(mainSymptom);
            return;
          }
          
          // Word-by-word match
          const termWords = termLower.split(' ');
          if (termWords.length === 1 && words.includes(termLower)) {
            foundSymptoms.add(mainSymptom);
          }
        });
      });
    });

    // Fuzzy matching for misspellings
    words.forEach(word => {
      if (word.length < 3) return;
      
      Object.entries(this.database.synonyms).forEach(([mainSymptom, langVariations]) => {
        Object.entries(langVariations).forEach(([lang, variations]) => {
          const allTerms = [mainSymptom, ...variations];
          
          allTerms.forEach(term => {
            const termWords = term.toLowerCase().split(' ');
            termWords.forEach(termWord => {
              if (termWord.length >= 3 && this.fuzzyMatch(word, termWord)) {
                foundSymptoms.add(mainSymptom);
              }
            });
          });
        });
      });
    });

    // N-gram matching for multi-word symptoms
    for (let n = 2; n <= 4; n++) {
      for (let i = 0; i <= words.length - n; i++) {
        const phrase = words.slice(i, i + n).join(' ');
        
        Object.entries(this.database.synonyms).forEach(([mainSymptom, langVariations]) => {
          Object.entries(langVariations).forEach(([lang, variations]) => {
            const allTerms = [mainSymptom, ...variations];
            
            allTerms.forEach(term => {
              if (phrase === term.toLowerCase() || this.fuzzyMatch(phrase, term, 3)) {
                foundSymptoms.add(mainSymptom);
              }
            });
          });
        });
      }
    }

    return Array.from(foundSymptoms);
  }

  // Calculate disease match score
  calculateScore(userSymptoms, diseaseSymptoms) {
    const matchedSymptoms = userSymptoms.filter(s => diseaseSymptoms.includes(s));
    const matchCount = matchedSymptoms.length;
    
    if (matchCount === 0) return { score: 0, matched: [], coverage: 0 };

    const userCoverage = matchCount / userSymptoms.length;
    const diseaseSpecificity = matchCount / diseaseSymptoms.length;
    const score = (userCoverage * 0.6 + diseaseSpecificity * 0.4) * 100;
    
    return {
      score: Math.round(score),
      matched: matchedSymptoms,
      coverage: Math.round(userCoverage * 100)
    };
  }

  // Main analysis function
  analyze(inputText, language = 'en') {
    const detectedLang = this.detectLanguage(inputText) || language;
    const extractedSymptoms = this.extractSymptoms(inputText);
    
    if (extractedSymptoms.length === 0) {
      return {
        success: false,
        language: detectedLang,
        message: {
          en: "I couldn't identify any symptoms. Please describe how you're feeling, like 'I have a headache and fever'.",
          hi: "मुझे कोई लक्षण नहीं मिला। कृपया बताएं कि आप कैसा महसूस कर रहे हैं, जैसे 'मुझे सिरदर्द और बुखार है'।",
          kn: "ನನಗೆ ಯಾವುದೇ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ ಎಂದು ವಿವರಿಸಿ."
        }[detectedLang],
        symptoms: [],
        predictions: []
      };
    }

    // Score all diseases
    const scoredDiseases = this.database.diseases.map(disease => {
      const { score, matched, coverage } = this.calculateScore(extractedSymptoms, disease.symptoms);
      return {
        ...disease,
        matchScore: score,
        matchedSymptoms: matched,
        coverage
      };
    }).filter(d => d.matchScore > 0);

    scoredDiseases.sort((a, b) => b.matchScore - a.matchScore);
    const topPredictions = scoredDiseases.slice(0, 3);

    return {
      success: true,
      language: detectedLang,
      symptoms: extractedSymptoms,
      predictions: topPredictions,
      hasCritical: topPredictions.some(p => p.urgency === 'critical' && p.matchScore > 40)
    };
  }
}

export const symptomAnalyzer = new SymptomAnalyzerEngine();
export default symptomAnalyzer;