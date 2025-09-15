import React, { useState } from "react";
import { StyleSheet, Text, View, Switch, TouchableOpacity, useColorScheme, Alert, ScrollView, Linking, Platform, GestureResponderEvent } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { Settings, Moon, Share2, Star, Info, ChevronRight, Smartphone, Globe, Bell } from "lucide-react-native";
import * as Haptics from "expo-haptics";

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === "dark");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [downloadEnabled, setDownloadEnabled] = useState(true);
  const [appVersion] = useState("1.0.0");

  const handleDarkModeToggle = () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    setIsDarkMode(!isDarkMode);
    // In a real app, this would update the system color scheme
  };

  const handleShareApp = async () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    
    try {
      const message = "🏏 Just learned an amazing IPL fact! Check out the IPLFacts app here: https://iplfacts.com";
      if (Platform.OS === "web") {
        // Web sharing
        if (navigator.share) {
          await navigator.share({
            title: "IPL Facts App",
            text: message,
            url: "https://iplfacts.com",
          });
        } else {
          // Fallback for browsers that don't support Web Share API
          Alert.alert("Share", "Copy this link: https://iplfacts.com");
        }
      } else {
        // Native sharing
        Alert.alert("Share", "Sharing functionality would be implemented here");
      }
    } catch (error) {
      console.error("Error sharing:", error);
    }
  };

  const handleRateApp = () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    
    // In a real app, this would open the app store page
    Alert.alert("Rate App", "This would open the app store page for rating");
  };

  const handleAboutPress = () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    Alert.alert(
      "About IPL Facts",
      "IPL Facts is your ultimate companion for Indian Premier League cricket. Get the latest facts, take fun quizzes, and stay updated with match alerts.\n\nDeveloped with ❤️ by cricket fans."
    );
  };

  const handlePrivacyPolicy = () => {
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    Linking.openURL("https://iplfacts.com/privacy");
  };

  const renderSettingItem = (
    icon: React.ReactNode, 
    title: string, 
    right: React.ReactNode, 
    onPress?: ((event: GestureResponderEvent) => void) | undefined
  ) => (
    <TouchableOpacity
      style={[
        styles.settingItem,
        { borderBottomColor: Colors[colorScheme ?? "light"].border }
      ]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.settingLeft}>
        {icon}
        <Text style={[styles.settingTitle, { color: Colors[colorScheme ?? "light"].text }]}>
          {title}
        </Text>
      </View>
      {right}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? "light"].background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Settings size={24} color={Colors.secondary} />
          <Text style={[styles.headerTitle, { color: Colors[colorScheme ?? "light"].text }]}>
            Settings
          </Text>
        </View>
        
        <View style={[styles.section, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
          <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? "light"].text }]}>
            Appearance
          </Text>
          
          {renderSettingItem(
            <Moon size={20} color={Colors.primary} />,
            "Dark Mode",
            <Switch
              value={isDarkMode}
              onValueChange={handleDarkModeToggle}
              trackColor={{ false: "#767577", true: Colors.primary }}
              thumbColor="#f4f3f4"
            />
          )}
        </View>
        
        <View style={[styles.section, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
          <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? "light"].text }]}>
            Notifications
          </Text>
          
          {renderSettingItem(
            <Bell size={20} color={Colors.primary} />,
            "Push Notifications",
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: "#767577", true: Colors.primary }}
              thumbColor="#f4f3f4"
            />
          )}
          
          {renderSettingItem(
            <Smartphone size={20} color={Colors.primary} />,
            "Download Content",
            <Switch
              value={downloadEnabled}
              onValueChange={setDownloadEnabled}
              trackColor={{ false: "#767577", true: Colors.primary }}
              thumbColor="#f4f3f4"
            />
          )}
        </View>
        
        <View style={[styles.section, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
          <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? "light"].text }]}>
            About
          </Text>
          
          {renderSettingItem(
            <Share2 size={20} color={Colors.primary} />,
            "Share App",
            <ChevronRight size={16} color={Colors[colorScheme ?? "light"].text} />,
            handleShareApp
          )}
          
          {renderSettingItem(
            <Star size={20} color={Colors.primary} />,
            "Rate App",
            <ChevronRight size={16} color={Colors[colorScheme ?? "light"].text} />,
            handleRateApp
          )}
          
          {renderSettingItem(
            <Info size={20} color={Colors.primary} />,
            "About IPL Facts",
            <ChevronRight size={16} color={Colors[colorScheme ?? "light"].text} />,
            handleAboutPress
          )}
          
          {renderSettingItem(
            <Globe size={20} color={Colors.primary} />,
            "Privacy Policy",
            <ChevronRight size={16} color={Colors[colorScheme ?? "light"].text} />,
            handlePrivacyPolicy
          )}
        </View>
        
        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: Colors[colorScheme ?? "light"].text }]}>
            Version {appVersion}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 8,
  },
  section: {
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    overflow: "hidden",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    padding: 16,
    paddingBottom: 8,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  settingTitle: {
    fontSize: 16,
    marginLeft: 12,
  },
  versionContainer: {
    alignItems: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  versionText: {
    fontSize: 14,
    opacity: 0.6,
  },
});