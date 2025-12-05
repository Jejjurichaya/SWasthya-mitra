// ============================================
// OFFLINE IMAGE ANALYSIS ENGINE
// Pattern-based analysis without external ML models
// ============================================

import { symptomsDatabase } from './SymptomsDatabase';

class ImageAnalyzerEngine {
  constructor() {
    this.skinConditions = symptomsDatabase.skinConditions;
    this.canvas = null;
    this.ctx = null;
  }

  // Create canvas for image analysis
  createCanvas() {
    if (!this.canvas) {
      this.canvas = document.createElement('canvas');
      this.ctx = this.canvas.getContext('2d');
    }
    return { canvas: this.canvas, ctx: this.ctx };
  }

  // Analyze image colors
  analyzeColors(imageData) {
    const data = imageData.data;
    let redCount = 0;
    let yellowCount = 0;
    let darkCount = 0;
    let lightCount = 0;
    let totalPixels = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];

      // Check for redness
      if (r > 150 && g < 100 && b < 100) {
        redCount++;
      }
      // Check for yellowish (pus/infection indicator)
      if (r > 180 && g > 150 && b < 100) {
        yellowCount++;
      }
      // Check for dark spots
      if (r < 80 && g < 80 && b < 80) {
        darkCount++;
      }
      // Check for light/white areas
      if (r > 200 && g > 200 && b > 200) {
        lightCount++;
      }
    }

    return {
      redPercentage: (redCount / totalPixels) * 100,
      yellowPercentage: (yellowCount / totalPixels) * 100,
      darkPercentage: (darkCount / totalPixels) * 100,
      lightPercentage: (lightCount / totalPixels) * 100
    };
  }

  // Analyze texture/pattern variance
  analyzeTexture(imageData, width, height) {
    const data = imageData.data;
    let variance = 0;
    let edgeCount = 0;

    // Calculate variance and edge detection
    for (let y = 1; y < height - 1; y++) {
      for (let x = 1; x < width - 1; x++) {
        const idx = (y * width + x) * 4;
        const current = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
        
        // Compare with neighbors
        const neighbors = [
          ((y - 1) * width + x) * 4,
          ((y + 1) * width + x) * 4,
          (y * width + (x - 1)) * 4,
          (y * width + (x + 1)) * 4
        ];

        let diff = 0;
        neighbors.forEach(nIdx => {
          const neighbor = (data[nIdx] + data[nIdx + 1] + data[nIdx + 2]) / 3;
          diff += Math.abs(current - neighbor);
        });

        variance += diff / 4;
        if (diff > 100) edgeCount++;
      }
    }

    const pixelCount = (width - 2) * (height - 2);
    return {
      averageVariance: variance / pixelCount,
      edgeDensity: edgeCount / pixelCount
    };
  }

  // Main analysis function
  async analyzeImage(imageFile, language = 'en') {
    return new Promise((resolve) => {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e) => {
        img.onload = () => {
          const { canvas, ctx } = this.createCanvas();
          
          // Resize for faster processing
          const maxSize = 200;
          let width = img.width;
          let height = img.height;
          
          if (width > height) {
            if (width > maxSize) {
              height = (height * maxSize) / width;
              width = maxSize;
            }
          } else {
            if (height > maxSize) {
              width = (width * maxSize) / height;
              height = maxSize;
            }
          }

          canvas.width = width;
          canvas.height = height;
          ctx.drawImage(img, 0, 0, width, height);

          const imageData = ctx.getImageData(0, 0, width, height);
          const colorAnalysis = this.analyzeColors(imageData);
          const textureAnalysis = this.analyzeTexture(imageData, width, height);

          // Determine conditions based on analysis
          const conditions = this.determineConditions(colorAnalysis, textureAnalysis, language);

          resolve({
            success: true,
            colorAnalysis,
            textureAnalysis,
            conditions,
            language
          });
        };

        img.onerror = () => {
          resolve({
            success: false,
            error: {
              en: "Failed to load image",
              hi: "छवि लोड नहीं हो सकी",
              kn: "ಚಿತ್ರ ಲೋಡ್ ಆಗಲಿಲ್ಲ"
            }[language]
          });
        };

        img.src = e.target.result;
      };

      reader.onerror = () => {
        resolve({
          success: false,
          error: {
            en: "Failed to read file",
            hi: "फ़ाइल पढ़ नहीं सकी",
            kn: "ಫೈಲ್ ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ"
          }[language]
        });
      };

      reader.readAsDataURL(imageFile);
    });
  }

  // Determine possible conditions
  determineConditions(colorAnalysis, textureAnalysis, language) {
    const conditions = [];

    // Check for rash/redness
    if (colorAnalysis.redPercentage > 5) {
      const condition = this.skinConditions.find(c => c.patterns.includes('red'));
      if (condition) {
        conditions.push({
          name: condition.name[language] || condition.name.en,
          confidence: Math.min(95, 50 + colorAnalysis.redPercentage * 2),
          advice: condition.advice[language] || condition.advice.en,
          severity: colorAnalysis.redPercentage > 15 ? 'moderate' : 'mild'
        });
      }
    }

    // Check for infection indicators
    if (colorAnalysis.yellowPercentage > 2) {
      const condition = this.skinConditions.find(c => c.patterns.includes('pus'));
      if (condition) {
        conditions.push({
          name: condition.name[language] || condition.name.en,
          confidence: Math.min(90, 40 + colorAnalysis.yellowPercentage * 5),
          advice: condition.advice[language] || condition.advice.en,
          severity: 'moderate'
        });
      }
    }

    // Check for swelling (high variance indicates texture changes)
    if (textureAnalysis.averageVariance > 30) {
      const condition = this.skinConditions.find(c => c.patterns.includes('swollen'));
      if (condition) {
        conditions.push({
          name: condition.name[language] || condition.name.en,
          confidence: Math.min(80, 40 + textureAnalysis.averageVariance),
          advice: condition.advice[language] || condition.advice.en,
          severity: 'mild'
        });
      }
    }

    // Check for acne (many small dark spots with edges)
    if (textureAnalysis.edgeDensity > 0.1 && colorAnalysis.darkPercentage > 3) {
      const condition = this.skinConditions.find(c => c.patterns.includes('pimple'));
      if (condition) {
        conditions.push({
          name: condition.name[language] || condition.name.en,
          confidence: Math.min(85, 50 + textureAnalysis.edgeDensity * 100),
          advice: condition.advice[language] || condition.advice.en,
          severity: 'mild'
        });
      }
    }

    // If no specific condition detected
    if (conditions.length === 0) {
      conditions.push({
        name: {
          en: "Normal Skin",
          hi: "सामान्य त्वचा",
          kn: "ಸಾಮಾನ್ಯ ಚರ್ಮ"
        }[language],
        confidence: 70,
        advice: {
          en: "No obvious abnormalities detected. If you have concerns, please consult a doctor.",
          hi: "कोई स्पष्ट असामान्यता नहीं मिली। चिंता होने पर डॉक्टर से मिलें।",
          kn: "ಯಾವುದೇ ಸ್ಪಷ್ಟ ಅಸಹಜತೆ ಕಂಡುಬಂದಿಲ್ಲ. ಕಳವಳವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
        }[language],
        severity: 'normal'
      });
    }

    // Sort by confidence
    conditions.sort((a, b) => b.confidence - a.confidence);

    return conditions.slice(0, 3);
  }
}

export const imageAnalyzer = new ImageAnalyzerEngine();
export default imageAnalyzer;