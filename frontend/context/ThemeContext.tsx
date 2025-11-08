import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '../constants/Colors';

type ThemeType = 'light' | 'dark' | 'auto';

interface ThemeContextType {
  theme: 'light' | 'dark';
  themePreference: ThemeType;
  colors: typeof Colors.light;
  setThemePreference: (theme: ThemeType) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themePreference, setThemePref] = useState<ThemeType>('auto');

  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const saved = await AsyncStorage.getItem('themePreference');
      if (saved && (saved === 'light' || saved === 'dark' || saved === 'auto')) {
        setThemePref(saved as ThemeType);
      }
    } catch (error) {
      console.error('Error loading theme preference:', error);
    }
  };

  const setThemePreference = async (preference: ThemeType) => {
    try {
      await AsyncStorage.setItem('themePreference', preference);
      setThemePref(preference);
    } catch (error) {
      console.error('Error saving theme preference:', error);
    }
  };

  // Determine actual theme based on preference
  const actualTheme: 'light' | 'dark' = 
    themePreference === 'auto' 
      ? (systemColorScheme === 'dark' ? 'dark' : 'light')
      : (themePreference as 'light' | 'dark');

  const colors = Colors[actualTheme];

  return (
    <ThemeContext.Provider
      value={{
        theme: actualTheme,
        themePreference,
        colors,
        setThemePreference,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};