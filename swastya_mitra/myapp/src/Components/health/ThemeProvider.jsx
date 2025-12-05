// ============================================
// THEME PROVIDER - Dark/Light Mode
// ============================================

export const themes = {
  light: {
    name: 'light',
    colors: {
      background: 'bg-gradient-to-br from-emerald-50 via-white to-teal-50',
      card: 'bg-white',
      cardHover: 'hover:bg-gray-50',
      text: 'text-gray-900',
      textMuted: 'text-gray-500',
      textLight: 'text-gray-400',
      border: 'border-gray-200',
      input: 'bg-white border-gray-200',
      primary: 'bg-gradient-to-r from-emerald-500 to-teal-500',
      primaryHover: 'hover:from-emerald-600 hover:to-teal-600',
      secondary: 'bg-gray-100 text-gray-800',
      accent: 'bg-emerald-50 text-emerald-700',
      danger: 'bg-red-50 text-red-700',
      warning: 'bg-amber-50 text-amber-700',
      success: 'bg-green-50 text-green-700',
      shadow: 'shadow-lg shadow-gray-200/50'
    }
  },
  dark: {
    name: 'dark',
    colors: {
      background: 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900',
      card: 'bg-gray-800',
      cardHover: 'hover:bg-gray-700',
      text: 'text-white',
      textMuted: 'text-gray-400',
      textLight: 'text-gray-500',
      border: 'border-gray-700',
      input: 'bg-gray-700 border-gray-600 text-white',
      primary: 'bg-gradient-to-r from-emerald-600 to-teal-600',
      primaryHover: 'hover:from-emerald-500 hover:to-teal-500',
      secondary: 'bg-gray-700 text-gray-200',
      accent: 'bg-emerald-900/50 text-emerald-400',
      danger: 'bg-red-900/50 text-red-400',
      warning: 'bg-amber-900/50 text-amber-400',
      success: 'bg-green-900/50 text-green-400',
      shadow: 'shadow-lg shadow-black/30'
    }
  }
};

export const getTheme = (themeName) => {
  return themes[themeName] || themes.light;
};

export const saveTheme = (themeName) => {
  localStorage.setItem('swasthyaMitra_theme', themeName);
};

export const loadTheme = () => {
  return localStorage.getItem('swasthyaMitra_theme') || 'light';
};

export default { themes, getTheme, saveTheme, loadTheme };