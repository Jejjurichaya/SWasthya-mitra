// ============================================
// OFFLINE HOSPITAL DATABASE
// Pre-loaded hospital/clinic information
// ============================================

export const hospitalDatabase = {
  // Major cities with hospitals
  hospitals: [
    // Karnataka - Bangalore
    {
      id: "h1",
      name: { en: "Manipal Hospital", hi: "मणिपाल अस्पताल", kn: "ಮಣಿಪಾಲ್ ಆಸ್ಪತ್ರೆ" },
      city: "Bangalore",
      state: "Karnataka",
      type: "multi-specialty",
      emergency: true,
      phone: "080-25023355",
      address: { 
        en: "98, HAL Old Airport Road, Bangalore - 560017",
        hi: "98, HAL ओल्ड एयरपोर्ट रोड, बेंगलुरु - 560017",
        kn: "98, HAL ಹಳೆ ವಿಮಾನ ನಿಲ್ದಾಣ ರಸ್ತೆ, ಬೆಂಗಳೂರು - 560017"
      },
      services: ["Emergency", "ICU", "Surgery", "Cardiology", "Neurology", "Pediatrics"]
    },
    {
      id: "h2",
      name: { en: "St. John's Hospital", hi: "सेंट जॉन्स अस्पताल", kn: "ಸೇಂಟ್ ಜಾನ್ಸ್ ಆಸ್ಪತ್ರೆ" },
      city: "Bangalore",
      state: "Karnataka",
      type: "multi-specialty",
      emergency: true,
      phone: "080-22065000",
      address: {
        en: "Sarjapur Road, Bangalore - 560034",
        hi: "सर्जापुर रोड, बेंगलुरु - 560034",
        kn: "ಸರ್ಜಾಪುರ ರಸ್ತೆ, ಬೆಂಗಳೂರು - 560034"
      },
      services: ["Emergency", "Trauma", "Orthopedics", "Oncology", "Cardiology"]
    },
    {
      id: "h3",
      name: { en: "Victoria Hospital", hi: "विक्टोरिया अस्पताल", kn: "ವಿಕ್ಟೋರಿಯಾ ಆಸ್ಪತ್ರೆ" },
      city: "Bangalore",
      state: "Karnataka",
      type: "government",
      emergency: true,
      phone: "080-26701150",
      address: {
        en: "Fort, Bangalore - 560002",
        hi: "फोर्ट, बेंगलुरु - 560002",
        kn: "ಕೋಟೆ, ಬೆಂಗಳೂರು - 560002"
      },
      services: ["Emergency", "General Medicine", "Surgery", "Gynecology", "Pediatrics"]
    },
    // Karnataka - Mysore
    {
      id: "h4",
      name: { en: "JSS Hospital", hi: "JSS अस्पताल", kn: "JSS ಆಸ್ಪತ್ರೆ" },
      city: "Mysore",
      state: "Karnataka",
      type: "multi-specialty",
      emergency: true,
      phone: "0821-2335555",
      address: {
        en: "MG Road, Mysore - 570004",
        hi: "MG रोड, मैसूर - 570004",
        kn: "MG ರಸ್ತೆ, ಮೈಸೂರು - 570004"
      },
      services: ["Emergency", "Cardiology", "Neurology", "Orthopedics", "Oncology"]
    },
    {
      id: "h5",
      name: { en: "K.R. Hospital", hi: "K.R. अस्पताल", kn: "K.R. ಆಸ್ಪತ್ರೆ" },
      city: "Mysore",
      state: "Karnataka",
      type: "government",
      emergency: true,
      phone: "0821-2520512",
      address: {
        en: "Irwin Road, Mysore - 570001",
        hi: "इरविन रोड, मैसूर - 570001",
        kn: "ಇರ್ವಿನ್ ರಸ್ತೆ, ಮೈಸೂರು - 570001"
      },
      services: ["Emergency", "General Medicine", "Surgery", "Trauma"]
    },
    // Delhi NCR
    {
      id: "h6",
      name: { en: "AIIMS Delhi", hi: "एम्स दिल्ली", kn: "AIIMS ದೆಹಲಿ" },
      city: "Delhi",
      state: "Delhi",
      type: "government",
      emergency: true,
      phone: "011-26588500",
      address: {
        en: "Ansari Nagar, New Delhi - 110029",
        hi: "अंसारी नगर, नई दिल्ली - 110029",
        kn: "ಅನ್ಸಾರಿ ನಗರ, ನವದೆಹಲಿ - 110029"
      },
      services: ["Emergency", "All Specialties", "Research", "Trauma Center"]
    },
    {
      id: "h7",
      name: { en: "Safdarjung Hospital", hi: "सफदरजंग अस्पताल", kn: "ಸಫ್ದರ್‌ಜಂಗ್ ಆಸ್ಪತ್ರೆ" },
      city: "Delhi",
      state: "Delhi",
      type: "government",
      emergency: true,
      phone: "011-26707437",
      address: {
        en: "Ring Road, New Delhi - 110029",
        hi: "रिंग रोड, नई दिल्ली - 110029",
        kn: "ರಿಂಗ್ ರೋಡ್, ನವದೆಹಲಿ - 110029"
      },
      services: ["Emergency", "Burns", "Trauma", "General Medicine"]
    },
    {
      id: "h8",
      name: { en: "Apollo Hospital Delhi", hi: "अपोलो अस्पताल दिल्ली", kn: "ಅಪೊಲೊ ಆಸ್ಪತ್ರೆ ದೆಹಲಿ" },
      city: "Delhi",
      state: "Delhi",
      type: "private",
      emergency: true,
      phone: "011-71791090",
      address: {
        en: "Sarita Vihar, Delhi Mathura Road, New Delhi - 110076",
        hi: "सरिता विहार, दिल्ली मथुरा रोड, नई दिल्ली - 110076",
        kn: "ಸರಿತಾ ವಿಹಾರ್, ದೆಹಲಿ ಮಥುರಾ ರಸ್ತೆ, ನವದೆಹಲಿ - 110076"
      },
      services: ["Emergency", "Cardiology", "Oncology", "Transplant", "Neurology"]
    },
    // Mumbai
    {
      id: "h9",
      name: { en: "KEM Hospital", hi: "KEM अस्पताल", kn: "KEM ಆಸ್ಪತ್ರೆ" },
      city: "Mumbai",
      state: "Maharashtra",
      type: "government",
      emergency: true,
      phone: "022-24136051",
      address: {
        en: "Parel, Mumbai - 400012",
        hi: "परेल, मुंबई - 400012",
        kn: "ಪರೇಲ್, ಮುಂಬೈ - 400012"
      },
      services: ["Emergency", "Trauma", "General Surgery", "Medicine"]
    },
    {
      id: "h10",
      name: { en: "Lilavati Hospital", hi: "लीलावती अस्पताल", kn: "ಲೀಲಾವತಿ ಆಸ್ಪತ್ರೆ" },
      city: "Mumbai",
      state: "Maharashtra",
      type: "private",
      emergency: true,
      phone: "022-26751000",
      address: {
        en: "Bandra West, Mumbai - 400050",
        hi: "बांद्रा वेस्ट, मुंबई - 400050",
        kn: "ಬಾಂದ್ರಾ ವೆಸ್ಟ್, ಮುಂಬೈ - 400050"
      },
      services: ["Emergency", "Cardiology", "Neurology", "Orthopedics", "Oncology"]
    },
    // Hyderabad
    {
      id: "h11",
      name: { en: "NIMS Hyderabad", hi: "NIMS हैदराबाद", kn: "NIMS ಹೈದರಾಬಾದ್" },
      city: "Hyderabad",
      state: "Telangana",
      type: "government",
      emergency: true,
      phone: "040-23390999",
      address: {
        en: "Punjagutta, Hyderabad - 500082",
        hi: "पंजागुट्टा, हैदराबाद - 500082",
        kn: "ಪುಂಜಗುಟ್ಟ, ಹೈದರಾಬಾದ್ - 500082"
      },
      services: ["Emergency", "All Specialties", "Trauma", "Research"]
    },
    {
      id: "h12",
      name: { en: "Apollo Hospital Hyderabad", hi: "अपोलो अस्पताल हैदराबाद", kn: "ಅಪೊಲೊ ಆಸ್ಪತ್ರೆ ಹೈದರಾಬಾದ್" },
      city: "Hyderabad",
      state: "Telangana",
      type: "private",
      emergency: true,
      phone: "040-23607777",
      address: {
        en: "Jubilee Hills, Hyderabad - 500033",
        hi: "जुबली हिल्स, हैदराबाद - 500033",
        kn: "ಜುಬಿಲಿ ಹಿಲ್ಸ್, ಹೈದರಾಬಾದ್ - 500033"
      },
      services: ["Emergency", "Cardiology", "Transplant", "Oncology", "Neurology"]
    },
    // Chennai
    {
      id: "h13",
      name: { en: "Government General Hospital", hi: "सरकारी जनरल अस्पताल", kn: "ಸರ್ಕಾರಿ ಜನರಲ್ ಆಸ್ಪತ್ರೆ" },
      city: "Chennai",
      state: "Tamil Nadu",
      type: "government",
      emergency: true,
      phone: "044-25305000",
      address: {
        en: "Park Town, Chennai - 600003",
        hi: "पार्क टाउन, चेन्नई - 600003",
        kn: "ಪಾರ್ಕ್ ಟೌನ್, ಚೆನ್ನೈ - 600003"
      },
      services: ["Emergency", "Trauma", "General Medicine", "Surgery"]
    },
    {
      id: "h14",
      name: { en: "Apollo Hospital Chennai", hi: "अपोलो अस्पताल चेन्नई", kn: "ಅಪೊಲೊ ಆಸ್ಪತ್ರೆ ಚೆನ್ನೈ" },
      city: "Chennai",
      state: "Tamil Nadu",
      type: "private",
      emergency: true,
      phone: "044-28296517",
      address: {
        en: "Greams Road, Chennai - 600006",
        hi: "ग्रीम्स रोड, चेन्नई - 600006",
        kn: "ಗ್ರೀಮ್ಸ್ ರೋಡ್, ಚೆನ್ನೈ - 600006"
      },
      services: ["Emergency", "Cardiology", "Transplant", "Oncology", "Neurology"]
    },
    // Hubli-Dharwad
    {
      id: "h15",
      name: { en: "KIMS Hospital Hubli", hi: "KIMS अस्पताल हुबली", kn: "KIMS ಆಸ್ಪತ್ರೆ ಹುಬ್ಬಳ್ಳಿ" },
      city: "Hubli",
      state: "Karnataka",
      type: "government",
      emergency: true,
      phone: "0836-2222510",
      address: {
        en: "Vidyanagar, Hubli - 580021",
        hi: "विद्यानगर, हुबली - 580021",
        kn: "ವಿದ್ಯಾನಗರ, ಹುಬ್ಬಳ್ಳಿ - 580021"
      },
      services: ["Emergency", "General Medicine", "Surgery", "Orthopedics"]
    },
    // Mangalore
    {
      id: "h16",
      name: { en: "KMC Hospital Mangalore", hi: "KMC अस्पताल मैंगलोर", kn: "KMC ಆಸ್ಪತ್ರೆ ಮಂಗಳೂರು" },
      city: "Mangalore",
      state: "Karnataka",
      type: "private",
      emergency: true,
      phone: "0824-2445858",
      address: {
        en: "Attavar, Mangalore - 575001",
        hi: "अत्तावर, मैंगलोर - 575001",
        kn: "ಅತ್ತಾವರ, ಮಂಗಳೂರು - 575001"
      },
      services: ["Emergency", "Cardiology", "Neurology", "Orthopedics", "Oncology"]
    },
    {
      id: "h17",
      name: { en: "Wenlock Hospital", hi: "वेनलॉक अस्पताल", kn: "ವೆನ್ಲಾಕ್ ಆಸ್ಪತ್ರೆ" },
      city: "Mangalore",
      state: "Karnataka",
      type: "government",
      emergency: true,
      phone: "0824-2426781",
      address: {
        en: "KS Rao Road, Mangalore - 575001",
        hi: "KS राव रोड, मैंगलोर - 575001",
        kn: "KS ರಾವ್ ರಸ್ತೆ, ಮಂಗಳೂರು - 575001"
      },
      services: ["Emergency", "General Medicine", "Surgery", "Trauma"]
    },
    // Kolkata
    {
      id: "h18",
      name: { en: "SSKM Hospital", hi: "SSKM अस्पताल", kn: "SSKM ಆಸ್ಪತ್ರೆ" },
      city: "Kolkata",
      state: "West Bengal",
      type: "government",
      emergency: true,
      phone: "033-22041101",
      address: {
        en: "AJC Bose Road, Kolkata - 700020",
        hi: "AJC बोस रोड, कोलकाता - 700020",
        kn: "AJC ಬೋಸ್ ರೋಡ್, ಕೋಲ್ಕತಾ - 700020"
      },
      services: ["Emergency", "Trauma", "General Medicine", "Surgery"]
    }
  ],

  // Emergency helplines
  emergencyNumbers: {
    ambulance: "108",
    police: "100",
    fire: "101",
    womenHelpline: "1091",
    childHelpline: "1098",
    poisonControl: "1066",
    nationalEmergency: "112"
  },

  // Get hospitals by city
  getHospitalsByCity(city) {
    return this.hospitals.filter(h => 
      h.city.toLowerCase() === city.toLowerCase()
    );
  },

  // Get hospitals by state
  getHospitalsByState(state) {
    return this.hospitals.filter(h => 
      h.state.toLowerCase() === state.toLowerCase()
    );
  },

  // Get emergency hospitals
  getEmergencyHospitals() {
    return this.hospitals.filter(h => h.emergency);
  },

  // Get government hospitals
  getGovernmentHospitals() {
    return this.hospitals.filter(h => h.type === 'government');
  },

  // Get all cities
  getCities() {
    return [...new Set(this.hospitals.map(h => h.city))];
  },

  // Get all states
  getStates() {
    return [...new Set(this.hospitals.map(h => h.state))];
  }
};

export default hospitalDatabase;