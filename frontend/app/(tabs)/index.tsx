import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { events, jobs, notifications } from '../../data/mockData';
import { format } from 'date-fns';

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const { colors } = useTheme();

  const quickActions = [
    { id: '1', title: 'Browse Jobs', icon: 'briefcase', route: '/jobs' },
    { id: '2', title: 'Find Mentors', icon: 'people', route: '/mentorship' },
    { id: '3', title: 'Forum', icon: 'chatbubbles', route: '/forum' },
    { id: '4', title: 'Settings', icon: 'settings', route: '/settings' },
  ];

  const upcomingEvents = events.filter(e => e.status === 'Upcoming').slice(0, 3);
  const recentJobs = jobs.slice(0, 3);
  const recentNotifications = notifications.slice(0, 5);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.primary }]}>
          <View style={styles.headerContent}>
            <View>
              <Text style={[styles.greeting, { color: colors.white }]}>
                Welcome back,
              </Text>
              <Text style={[styles.userName, { color: colors.secondary }]}>
                {user?.name || 'User'}
              </Text>
            </View>
            <TouchableOpacity
              style={[styles.notificationButton, { backgroundColor: colors.secondary }]}
              onPress={() => router.push('/notifications')}
            >
              <Ionicons name="notifications" size={24} color={colors.primary} />
              <View style={[styles.badge, { backgroundColor: colors.error }]}>
                <Text style={[styles.badgeText, { color: colors.white }]}>
                  {recentNotifications.filter(n => !n.read).length}
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* User Info Card */}
          <View style={[styles.userCard, { backgroundColor: colors.card }]}>
            <View style={styles.userInfo}>
              <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                <Text style={[styles.avatarText, { color: colors.secondary }]}>
                  {user?.name?.charAt(0) || 'U'}
                </Text>
              </View>
              <View style={styles.userDetails}>
                <Text style={[styles.userRole, { color: colors.text }]}>{user?.role}</Text>
                <Text style={[styles.userMeta, { color: colors.textSecondary }]}>
                  {user?.batch && `Batch ${user.batch} • `}
                  {user?.department || user?.company}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickActions}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.actionCard, { backgroundColor: colors.card }]}
                onPress={() => router.push(action.route as any)}
              >
                <View style={[styles.actionIcon, { backgroundColor: colors.primary }]}>
                  <Ionicons name={action.icon as any} size={24} color={colors.secondary} />
                </View>
                <Text style={[styles.actionTitle, { color: colors.text }]}>
                  {action.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Upcoming Events */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Upcoming Events
            </Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/events')}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          {upcomingEvents.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={[styles.eventCard, { backgroundColor: colors.card }]}
              onPress={() => router.push(`/events/${event.id}` as any)}
            >
              <View style={[styles.eventDate, { backgroundColor: colors.primary }]}>
                <Text style={[styles.eventDay, { color: colors.secondary }]}>
                  {format(new Date(event.date), 'd')}
                </Text>
                <Text style={[styles.eventMonth, { color: colors.white }]}>
                  {format(new Date(event.date), 'MMM')}
                </Text>
              </View>
              <View style={styles.eventDetails}>
                <Text style={[styles.eventTitle, { color: colors.text }]} numberOfLines={1}>
                  {event.title}
                </Text>
                <View style={styles.eventMeta}>
                  <Ionicons name="location" size={14} color={colors.textSecondary} />
                  <Text style={[styles.eventLocation, { color: colors.textSecondary }]}>
                    {event.location}
                  </Text>
                </View>
                <View style={styles.eventMeta}>
                  <Ionicons name="people" size={14} color={colors.textSecondary} />
                  <Text style={[styles.eventAttendees, { color: colors.textSecondary }]}>
                    {event.attendees} attending
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Recent Jobs */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Job Opportunities
            </Text>
            <TouchableOpacity onPress={() => router.push('/jobs' as any)}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          {recentJobs.map((job) => (
            <TouchableOpacity
              key={job.id}
              style={[styles.jobCard, { backgroundColor: colors.card }]}
              onPress={() => router.push(`/jobs/${job.id}` as any)}
            >
              <View style={styles.jobHeader}>
                <Text style={[styles.jobTitle, { color: colors.text }]} numberOfLines={1}>
                  {job.title}
                </Text>
                <View style={[styles.jobTypeBadge, { backgroundColor: colors.backgroundSecondary }]}>
                  <Text style={[styles.jobType, { color: colors.primary }]}>
                    {job.type}
                  </Text>
                </View>
              </View>
              <Text style={[styles.jobCompany, { color: colors.textSecondary }]}>
                {job.company}
              </Text>
              <View style={styles.jobFooter}>
                <View style={styles.jobMeta}>
                  <Ionicons name="location" size={14} color={colors.textSecondary} />
                  <Text style={[styles.jobLocation, { color: colors.textSecondary }]}>
                    {job.location}
                  </Text>
                </View>
                <Text style={[styles.jobSalary, { color: colors.primary }]}>
                  {job.salary}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Notifications Feed */}
        <View style={[styles.section, styles.lastSection]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recent Updates
          </Text>
          {recentNotifications.map((notification) => (
            <TouchableOpacity
              key={notification.id}
              style={[
                styles.notificationCard,
                { backgroundColor: notification.read ? colors.card : colors.backgroundSecondary },
              ]}
            >
              <View
                style={[
                  styles.notificationIcon,
                  {
                    backgroundColor:
                      notification.type === 'event'
                        ? colors.info
                        : notification.type === 'message'
                        ? colors.success
                        : colors.primary,
                  },
                ]}
              >
                <Ionicons
                  name={
                    notification.type === 'event'
                      ? 'calendar'
                      : notification.type === 'message'
                      ? 'chatbubble'
                      : notification.type === 'job'
                      ? 'briefcase'
                      : 'notifications'
                  }
                  size={16}
                  color={colors.white}
                />
              </View>
              <View style={styles.notificationContent}>
                <Text style={[styles.notificationTitle, { color: colors.text }]}>
                  {notification.title}
                </Text>
                <Text
                  style={[styles.notificationMessage, { color: colors.textSecondary }]}
                  numberOfLines={2}
                >
                  {notification.message}
                </Text>
                <Text style={[styles.notificationTime, { color: colors.textTertiary }]}>
                  {format(new Date(notification.timestamp), 'MMM d, h:mm a')}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 20,
    paddingBottom: 80,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  userCard: {
    borderRadius: 16,
    padding: 16,
    marginTop: -40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  userRole: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  userMeta: {
    fontSize: 14,
  },
  section: {
    padding: 20,
  },
  lastSection: {
    paddingBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  eventCard: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  eventDate: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventDay: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  eventMonth: {
    fontSize: 12,
    fontWeight: '600',
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  eventLocation: {
    fontSize: 13,
  },
  eventAttendees: {
    fontSize: 13,
  },
  jobCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  jobTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  jobType: {
    fontSize: 11,
    fontWeight: '600',
  },
  jobCompany: {
    fontSize: 14,
    marginBottom: 8,
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  jobLocation: {
    fontSize: 13,
  },
  jobSalary: {
    fontSize: 14,
    fontWeight: '600',
  },
  notificationCard: {
    flexDirection: 'row',
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  notificationIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 13,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 11,
  },
});
