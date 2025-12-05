// ============================================
// OFFLINE DATA BACKUP & RESTORE UTILITY
// Export/Import health records as JSON
// ============================================

export const dataBackup = {
  // All localStorage keys used by the app
  dataKeys: [
    'swasthyaMitra_healthHistory',
    'swasthyaMitra_medicines',
    'swasthyaMitra_doses',
    'swasthyaMitra_height',
    'swasthyaMitra_language',
    'swasthyaMitra_theme',
    'swasthyaMitra_userProfile'
  ],

  // Export all data as JSON
  exportData() {
    const exportObj = {
      appName: "Swasthya Mitra",
      exportDate: new Date().toISOString(),
      version: "1.0.0",
      data: {}
    };

    this.dataKeys.forEach(key => {
      const value = localStorage.getItem(key);
      if (value) {
        try {
          exportObj.data[key] = JSON.parse(value);
        } catch {
          exportObj.data[key] = value;
        }
      }
    });

    return exportObj;
  },

  // Download backup as JSON file
  downloadBackup() {
    const data = this.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `swasthya-mitra-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  },

  // Import data from JSON file
  importData(jsonData) {
    return new Promise((resolve, reject) => {
      try {
        // Validate structure
        if (!jsonData.appName || !jsonData.data) {
          throw new Error('Invalid backup file format');
        }

        // Import each key
        Object.entries(jsonData.data).forEach(([key, value]) => {
          if (this.dataKeys.includes(key)) {
            const stringValue = typeof value === 'object' ? JSON.stringify(value) : value;
            localStorage.setItem(key, stringValue);
          }
        });

        resolve({
          success: true,
          importedKeys: Object.keys(jsonData.data).length,
          exportDate: jsonData.exportDate
        });
      } catch (error) {
        reject({
          success: false,
          error: error.message
        });
      }
    });
  },

  // Read file and import
  async importFromFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = async (e) => {
        try {
          const jsonData = JSON.parse(e.target.result);
          const result = await this.importData(jsonData);
          resolve(result);
        } catch (error) {
          reject({
            success: false,
            error: 'Failed to parse backup file'
          });
        }
      };

      reader.onerror = () => {
        reject({
          success: false,
          error: 'Failed to read file'
        });
      };

      reader.readAsText(file);
    });
  },

  // Clear all app data
  clearAllData() {
    this.dataKeys.forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  },

  // Get storage usage
  getStorageInfo() {
    let totalSize = 0;
    const details = {};

    this.dataKeys.forEach(key => {
      const value = localStorage.getItem(key);
      if (value) {
        const size = new Blob([value]).size;
        totalSize += size;
        details[key] = size;
      }
    });

    return {
      totalBytes: totalSize,
      totalKB: (totalSize / 1024).toFixed(2),
      details
    };
  }
};

export default dataBackup;