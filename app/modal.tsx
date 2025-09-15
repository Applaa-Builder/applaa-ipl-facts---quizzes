import React from "react";
import { StatusBar } from "expo-status-bar";
import { Platform, StyleSheet, Text, View, TouchableOpacity, useColorScheme, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { X } from "lucide-react-native";
import { useRouter } from "expo-router";

export default function ModalScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? "light"].background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: Colors[colorScheme ?? "light"].text }]}>About IPL Facts</Text>
        <TouchableOpacity style={styles.closeButton} onPress={() => router.back()}>
          <X size={24} color={Colors[colorScheme ?? "light"].text} />
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.content}>
        <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? "light"].text }]}>
          Welcome to IPL Facts!
        </Text>
        
        <Text style={[styles.paragraph, { color: Colors[colorScheme ?? "light"].text }]}>
          IPL Facts is your ultimate companion for Indian Premier League cricket. Whether you're a die-hard fan or just getting started with cricket, our app provides you with interesting facts, engaging quizzes, and timely match alerts.
        </Text>
        
        <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? "light"].text }]}>
          Features
        </Text>
        
        <View style={styles.featureList}>
          <View style={[styles.featureItem, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
            <Text style={[styles.featureTitle, { color: Colors[colorScheme ?? "light"].text }]}>
              Latest IPL Facts
            </Text>
            <Text style={[styles.featureDescription, { color: Colors[colorScheme ?? "light"].text }]}>
              Browse through interesting facts about IPL teams, players, records, and history.
            </Text>
          </View>
          
          <View style={[styles.featureItem, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
            <Text style={[styles.featureTitle, { color: Colors[colorScheme ?? "light"].text }]}>
              Interactive Quizzes
            </Text>
            <Text style={[styles.featureDescription, { color: Colors[colorScheme ?? "light"].text }]}>
              Test your IPL knowledge with our fun and challenging quizzes. Earn points and compete with friends!
            </Text>
          </View>
          
          <View style={[styles.featureItem, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
            <Text style={[styles.featureTitle, { color: Colors[colorScheme ?? "light"].text }]}>
              Match Alerts
            </Text>
            <Text style={[styles.featureDescription, { color: Colors[colorScheme ?? "light"].text }]}>
              Never miss a match with our timely notifications about upcoming games, results, and key moments.
            </Text>
          </View>
        </View>
        
        <Text style={[styles.sectionTitle, { color: Colors[colorScheme ?? "light"].text }]}>
          About Us
        </Text>
        
        <Text style={[styles.paragraph, { color: Colors[colorScheme ?? "light"].text }]}>
          IPL Facts was created by a team of passionate cricket enthusiasts who wanted to share their love for the game with fans around the world. Our mission is to make cricket knowledge accessible and fun for everyone.
        </Text>
        
        <Text style={[styles.paragraph, { color: Colors[colorScheme ?? "light"].text }]}>
          We're constantly updating our database with new facts, quizzes, and features to enhance your experience. If you have any suggestions or feedback, please don't hesitate to reach out to us!
        </Text>
        
        <Text style={[styles.version, { color: Colors[colorScheme ?? "light"].text }]}>
          Version 1.0.0
        </Text>
      </ScrollView>

      {/* Use a light status bar on iOS to account for the black space above the modal */}
      <StatusBar style={Platform.OS === "ios" ? "light" : "auto"} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  closeButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 24,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  featureList: {
    gap: 16,
    marginBottom: 16,
  },
  featureItem: {
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 16,
    lineHeight: 22,
  },
  version: {
    textAlign: "center",
    marginTop: 32,
    marginBottom: 24,
    fontSize: 14,
    opacity: 0.6,
  },
});