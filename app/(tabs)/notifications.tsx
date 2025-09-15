import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, Switch, FlatList, TouchableOpacity, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { Bell, Calendar, Trophy, Info } from "lucide-react-native";
import { notifications as mockNotifications } from "@/mocks/notifications";

// Define notification type
interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: "match" | "quiz" | "fact";
}

// Define preferences type
interface NotificationPreferences {
  matchAlerts: boolean;
  quizAlerts: boolean;
  factAlerts: boolean;
}

export default function NotificationsScreen() {
  const colorScheme = useColorScheme();
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications as Notification[]);
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    matchAlerts: true,
    quizAlerts: true,
    factAlerts: true,
  });

  const markAsRead = (id: string): void => {
    setNotifications(
      notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  };

  const getNotificationIcon = (type: "match" | "quiz" | "fact") => {
    switch (type) {
      case "match":
        return <Calendar size={20} color={Colors.primary} />;
      case "quiz":
        return <Trophy size={20} color={Colors.secondary} />;
      case "fact":
        return <Info size={20} color="#4CAF50" />;
      default:
        return <Bell size={20} color={Colors[colorScheme ?? "light"].text} />;
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return "Today";
    } else if (diffDays === 1) {
      return "Yesterday";
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        { backgroundColor: Colors[colorScheme ?? "light"].card },
        !item.read && styles.unreadNotification,
      ]}
      onPress={() => markAsRead(item.id)}
    >
      <View style={styles.notificationIcon}>
        {getNotificationIcon(item.type)}
      </View>
      <View style={styles.notificationContent}>
        <Text style={[styles.notificationTitle, { color: Colors[colorScheme ?? "light"].text }]}>
          {item.title}
        </Text>
        <Text style={[styles.notificationMessage, { color: Colors[colorScheme ?? "light"].text }]}>
          {item.message}
        </Text>
        <Text style={[styles.notificationDate, { color: Colors[colorScheme ?? "light"].text }]}>
          {formatDate(item.date)}
        </Text>
      </View>
      {!item.read && <View style={[styles.unreadDot, { backgroundColor: Colors.primary }]} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? "light"].background }]}>
      <View style={styles.header}>
        <Bell size={24} color={Colors.secondary} />
        <Text style={[styles.headerTitle, { color: Colors[colorScheme ?? "light"].text }]}>
          Notifications
        </Text>
      </View>
      
      <View style={[styles.preferencesCard, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
        <Text style={[styles.preferencesTitle, { color: Colors[colorScheme ?? "light"].text }]}>
          Notification Preferences
        </Text>
        
        <View style={styles.preferenceItem}>
          <View style={styles.preferenceInfo}>
            <Calendar size={20} color={Colors.primary} />
            <Text style={[styles.preferenceText, { color: Colors[colorScheme ?? "light"].text }]}>
              Match Alerts
            </Text>
          </View>
          <Switch
            value={preferences.matchAlerts}
            onValueChange={(value) => setPreferences({ ...preferences, matchAlerts: value })}
            trackColor={{ false: "#767577", true: Colors.primary }}
            thumbColor="#f4f3f4"
          />
        </View>
        
        <View style={styles.preferenceItem}>
          <View style={styles.preferenceInfo}>
            <Trophy size={20} color={Colors.secondary} />
            <Text style={[styles.preferenceText, { color: Colors[colorScheme ?? "light"].text }]}>
              Quiz Alerts
            </Text>
          </View>
          <Switch
            value={preferences.quizAlerts}
            onValueChange={(value) => setPreferences({ ...preferences, quizAlerts: value })}
            trackColor={{ false: "#767577", true: Colors.secondary }}
            thumbColor="#f4f3f4"
          />
        </View>
        
        <View style={styles.preferenceItem}>
          <View style={styles.preferenceInfo}>
            <Info size={20} color="#4CAF50" />
            <Text style={[styles.preferenceText, { color: Colors[colorScheme ?? "light"].text }]}>
              Fact Alerts
            </Text>
          </View>
          <Switch
            value={preferences.factAlerts}
            onValueChange={(value) => setPreferences({ ...preferences, factAlerts: value })}
            trackColor={{ false: "#767577", true: "#4CAF50" }}
            thumbColor="#f4f3f4"
          />
        </View>
      </View>
      
      <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? "light"].text }]}>
        Recent Notifications
      </Text>
      
      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.notificationsList}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 8,
  },
  preferencesCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  preferencesTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  preferenceItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  preferenceInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  preferenceText: {
    fontSize: 16,
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  notificationsList: {
    paddingBottom: 16,
  },
  notificationItem: {
    flexDirection: "row",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  unreadNotification: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  notificationIcon: {
    marginRight: 12,
    alignSelf: "flex-start",
    padding: 8,
    borderRadius: 8,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.8,
  },
  notificationDate: {
    fontSize: 12,
    opacity: 0.6,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginTop: 8,
  },
});