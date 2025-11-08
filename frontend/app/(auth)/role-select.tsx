import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

interface Role {
  id: string;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const roles: Role[] = [
  {
    id: 'Alumni',
    title: 'Alumni',
    description: 'I am a graduate of DSCE',
    icon: 'school',
  },
  {
    id: 'Student',
    title: 'Student',
    description: 'I am currently studying at DSCE',
    icon: 'book',
  },
  {
    id: 'Faculty',
    title: 'Faculty',
    description: 'I am a faculty member at DSCE',
    icon: 'person',
  },
  {
    id: 'Recruiter',
    title: 'Recruiter',
    description: 'I am looking to hire DSCE talent',
    icon: 'briefcase',
  },
];

export default function RoleSelectScreen() {
  const router = useRouter();
  const { selectRole } = useAuth();
  const { colors } = useTheme();
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = async () => {
    if (!selectedRole) {
      return;
    }

    try {
      setIsLoading(true);
      await selectRole(selectedRole);
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Role selection error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>I am a...</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Select your role to personalize your experience
          </Text>
        </View>

        <View style={styles.rolesContainer}>
          {roles.map((role) => (
            <TouchableOpacity
              key={role.id}
              style={[
                styles.roleCard,
                {
                  backgroundColor: colors.card,
                  borderColor: selectedRole === role.id ? colors.primary : colors.border,
                  borderWidth: selectedRole === role.id ? 2 : 1,
                },
              ]}
              onPress={() => setSelectedRole(role.id)}
            >
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor:
                      selectedRole === role.id
                        ? colors.primary
                        : colors.backgroundSecondary,
                  },
                ]}
              >
                <Ionicons
                  name={role.icon}
                  size={32}
                  color={selectedRole === role.id ? colors.secondary : colors.textSecondary}
                />
              </View>
              <Text style={[styles.roleTitle, { color: colors.text }]}>
                {role.title}
              </Text>
              <Text style={[styles.roleDescription, { color: colors.textSecondary }]}>
                {role.description}
              </Text>
              {selectedRole === role.id && (
                <View style={[styles.checkmark, { backgroundColor: colors.primary }]}>
                  <Ionicons name="checkmark" size={16} color={colors.white} />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[
            styles.continueButton,
            {
              backgroundColor: selectedRole ? colors.primary : colors.border,
            },
          ]}
          onPress={handleContinue}
          disabled={!selectedRole || isLoading}
        >
          <Text
            style={[
              styles.continueButtonText,
              { color: selectedRole ? colors.white : colors.textTertiary },
            ]}
          >
            {isLoading ? 'Setting up...' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 40,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
  },
  rolesContainer: {
    gap: 16,
    marginBottom: 32,
  },
  roleCard: {
    padding: 20,
    borderRadius: 16,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  roleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  roleDescription: {
    fontSize: 14,
  },
  checkmark: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueButton: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});