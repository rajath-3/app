import { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();
  const { colors } = useTheme();

  useEffect(() => {
    if (!isLoading) {
      // Navigate based on auth status
      setTimeout(() => {
        if (isAuthenticated) {
          router.replace('/(tabs)');
        } else {
          router.replace('/(auth)/login');
        }
      }, 1500); // Show splash for 1.5 seconds
    }
  }, [isLoading, isAuthenticated]);

  return (
    <View style={[styles.container, { backgroundColor: colors.primary }]}>
      <View style={styles.logoContainer}>
        <View style={[styles.logoCircle, { backgroundColor: colors.secondary }]}>
          <Ionicons name="school" size={80} color={colors.primary} />
        </View>
        <Text style={[styles.title, { color: colors.white }]}>DSCE</Text>
        <Text style={[styles.subtitle, { color: colors.secondary }]}>Alumni Connect</Text>
        <Text style={[styles.tagline, { color: colors.white }]}>Est. 1960</Text>
      </View>
      
      <ActivityIndicator size="large" color={colors.secondary} style={styles.loader} />
      
      <Text style={[styles.footer, { color: colors.white }]}>Dayananda Sagar College of Engineering</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    letterSpacing: 4,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 14,
    opacity: 0.8,
    letterSpacing: 2,
  },
  loader: {
    marginTop: 60,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
  },
});