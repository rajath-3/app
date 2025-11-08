import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';
import { useRouter } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';
import { events, Event } from '../../data/mockData';
import { format } from 'date-fns';

export default function EventsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [selectedDate, setSelectedDate] = useState('');
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');

  // Create marked dates for calendar
  const markedDates: any = {};
  events.forEach(event => {
    const dateKey = format(new Date(event.date), 'yyyy-MM-dd');
    markedDates[dateKey] = {
      marked: true,
      dotColor: colors.primary,
      selectedColor: colors.primary,
    };
  });

  const upcomingEvents = events.filter(e => e.status === 'Upcoming');
  const pastEvents = events.filter(e => e.status === 'Completed');

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'Conference': return 'people';
      case 'Workshop': return 'build';
      case 'Meetup': return 'cafe';
      case 'Webinar': return 'videocam';
      case 'Alumni Meet': return 'school';
      case 'Career Fair': return 'briefcase';
      default: return 'calendar';
    }
  };

  const renderEventCard = (event: Event) => (
    <TouchableOpacity
      key={event.id}
      style={[styles.eventCard, { backgroundColor: colors.card }]}
      onPress={() => router.push(`/events/${event.id}` as any)}
    >
      <View style={[styles.eventIconCircle, { backgroundColor: colors.primary }]}>
        <Ionicons name={getEventIcon(event.type) as any} size={24} color={colors.secondary} />
      </View>

      <View style={styles.eventContent}>
        <View style={styles.eventHeader}>
          <View style={[styles.eventTypeBadge, { backgroundColor: colors.backgroundSecondary }]}>
            <Text style={[styles.eventType, { color: colors.primary }]}>
              {event.type}
            </Text>
          </View>
          {event.isVirtual && (
            <View style={[styles.virtualBadge, { backgroundColor: colors.info }]}>
              <Ionicons name="videocam" size={12} color={colors.white} />
              <Text style={[styles.virtualText, { color: colors.white }]}>Virtual</Text>
            </View>
          )}
        </View>

        <Text style={[styles.eventTitle, { color: colors.text }]} numberOfLines={2}>
          {event.title}
        </Text>

        <View style={styles.eventMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="calendar" size={14} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {format(new Date(event.date), 'MMM d, yyyy')}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="location" size={14} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]} numberOfLines={1}>
              {event.location}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="people" size={14} color={colors.textSecondary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>
              {event.attendees} attending
            </Text>
          </View>
        </View>

        {event.status === 'Upcoming' && (
          <TouchableOpacity
            style={[styles.registerButton, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.registerText, { color: colors.white }]}>Register Now</Text>
            <Ionicons name="arrow-forward" size={16} color={colors.white} />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <Text style={[styles.headerTitle, { color: colors.white }]}>Events</Text>
        <Text style={[styles.headerSubtitle, { color: colors.secondary }]}>
          {upcomingEvents.length} upcoming events
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* View Toggle */}
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              {
                backgroundColor: viewMode === 'calendar' ? colors.primary : colors.card,
              },
            ]}
            onPress={() => setViewMode('calendar')}
          >
            <Ionicons
              name="calendar"
              size={20}
              color={viewMode === 'calendar' ? colors.white : colors.textSecondary}
            />
            <Text
              style={[
                styles.toggleText,
                {
                  color: viewMode === 'calendar' ? colors.white : colors.textSecondary,
                },
              ]}
            >
              Calendar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.toggleButton,
              {
                backgroundColor: viewMode === 'list' ? colors.primary : colors.card,
              },
            ]}
            onPress={() => setViewMode('list')}
          >
            <Ionicons
              name="list"
              size={20}
              color={viewMode === 'list' ? colors.white : colors.textSecondary}
            />
            <Text
              style={[
                styles.toggleText,
                {
                  color: viewMode === 'list' ? colors.white : colors.textSecondary,
                },
              ]}
            >
              List
            </Text>
          </TouchableOpacity>
        </View>

        {/* Calendar View */}
        {viewMode === 'calendar' && (
          <View style={styles.calendarContainer}>
            <Calendar
              markedDates={markedDates}
              onDayPress={(day) => setSelectedDate(day.dateString)}
              theme={{
                backgroundColor: colors.background,
                calendarBackground: colors.card,
                textSectionTitleColor: colors.textSecondary,
                selectedDayBackgroundColor: colors.primary,
                selectedDayTextColor: colors.white,
                todayTextColor: colors.primary,
                dayTextColor: colors.text,
                textDisabledColor: colors.textTertiary,
                dotColor: colors.primary,
                selectedDotColor: colors.white,
                arrowColor: colors.primary,
                monthTextColor: colors.text,
                textDayFontWeight: '500',
                textMonthFontWeight: 'bold',
                textDayHeaderFontWeight: '600',
              }}
            />
          </View>
        )}

        {/* Upcoming Events */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming Events</Text>
          {upcomingEvents.map(renderEventCard)}
        </View>

        {/* Past Events */}
        <View style={[styles.section, styles.lastSection]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Past Events</Text>
          {pastEvents.map(renderEventCard)}
        </View>
      </ScrollView>

      {/* Add Event FAB (for admins) */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.primary }]}
        onPress={() => router.push('/events/create' as any)}
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  viewToggle: {
    flexDirection: 'row',
    padding: 20,
    gap: 12,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    gap: 8,
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '600',
  },
  calendarContainer: {
    padding: 20,
    paddingTop: 0,
  },
  section: {
    padding: 20,
  },
  lastSection: {
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  eventCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  eventIconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventContent: {
    flex: 1,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  eventTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  eventType: {
    fontSize: 11,
    fontWeight: '600',
  },
  virtualBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    gap: 4,
  },
  virtualText: {
    fontSize: 10,
    fontWeight: '600',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  eventMeta: {
    gap: 6,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    flex: 1,
  },
  registerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    borderRadius: 8,
    gap: 6,
  },
  registerText: {
    fontSize: 14,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});