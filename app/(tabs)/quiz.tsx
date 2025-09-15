import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, useColorScheme, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Colors from "@/constants/colors";
import { Award, ChevronRight } from "lucide-react-native";
import { quizzes } from "@/mocks/quizzes";

// Define quiz types
interface Quiz {
  id: string;
  title: string;
  questions: number;
  difficulty: string;
}

interface UserScore {
  completed: boolean;
  score: number;
  total: number;
}

interface UserScores {
  [key: string]: UserScore;
}

export default function QuizScreen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const [quizList, setQuizList] = useState<Quiz[]>([
    { id: "1", title: "IPL History Quiz", questions: 10, difficulty: "Easy" },
    { id: "2", title: "IPL Records & Stats", questions: 15, difficulty: "Medium" },
    { id: "3", title: "IPL Teams & Players", questions: 12, difficulty: "Hard" },
    { id: "4", title: "IPL 2023 Special", questions: 8, difficulty: "Medium" },
    { id: "5", title: "IPL Finals Quiz", questions: 10, difficulty: "Hard" },
  ]);
  const [userScores, setUserScores] = useState<UserScores>({});

  useEffect(() => {
    // In a real app, we would load user scores from AsyncStorage or a backend
    const mockUserScores: UserScores = {
      "1": { completed: true, score: 8, total: 10 },
      "3": { completed: true, score: 7, total: 12 },
    };
    setUserScores(mockUserScores);
  }, []);

  const handleQuizPress = (quizId: string) => {
    router.push(`/quiz/${quizId}`);
  };

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case "Easy":
        return "#4CAF50";
      case "Medium":
        return "#FF9800";
      case "Hard":
        return "#F44336";
      default:
        return Colors[colorScheme ?? "light"].text;
    }
  };

  const showRewardedAd = () => {
    // In a real app, this would show an AdMob rewarded ad
    Alert.alert(
      "Unlock Premium Quiz",
      "Watch a short ad to unlock this premium quiz?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Watch Ad", 
          onPress: () => {
            // Simulate ad completion
            setTimeout(() => {
              Alert.alert("Quiz Unlocked!", "You can now play the premium quiz.");
            }, 1000);
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? "light"].background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Award size={24} color={Colors.secondary} />
          <Text style={[styles.headerTitle, { color: Colors[colorScheme ?? "light"].text }]}>
            Cricket Quizzes
          </Text>
        </View>
        
        <Text style={[styles.subtitle, { color: Colors[colorScheme ?? "light"].text }]}>
          Test your IPL knowledge with these fun quizzes!
        </Text>
        
        <View style={styles.quizList}>
          {quizList.map((quiz) => (
            <TouchableOpacity
              key={quiz.id}
              style={[
                styles.quizCard,
                { backgroundColor: Colors[colorScheme ?? "light"].card }
              ]}
              onPress={() => handleQuizPress(quiz.id)}
            >
              <View style={styles.quizInfo}>
                <Text style={[styles.quizTitle, { color: Colors[colorScheme ?? "light"].text }]}>
                  {quiz.title}
                </Text>
                <View style={styles.quizMeta}>
                  <Text style={[styles.quizQuestions, { color: Colors[colorScheme ?? "light"].text }]}>
                    {quiz.questions} questions
                  </Text>
                  <Text
                    style={[
                      styles.quizDifficulty,
                      { color: getDifficultyColor(quiz.difficulty) }
                    ]}
                  >
                    {quiz.difficulty}
                  </Text>
                </View>
                
                {userScores[quiz.id] && (
                  <View style={styles.scoreContainer}>
                    <Text style={[styles.scoreText, { color: Colors[colorScheme ?? "light"].text }]}>
                      Your score: {userScores[quiz.id]?.score}/{userScores[quiz.id]?.total}
                    </Text>
                    <View 
                      style={[
                        styles.scoreBar,
                        { backgroundColor: Colors[colorScheme ?? "light"].border }
                      ]}
                    >
                      <View
                        style={[
                          styles.scoreProgress,
                          {
                            width: `${(userScores[quiz.id]?.score / userScores[quiz.id]?.total) * 100}%`,
                            backgroundColor: Colors.primary
                          }
                        ]}
                      />
                    </View>
                  </View>
                )}
              </View>
              <ChevronRight size={20} color={Colors[colorScheme ?? "light"].text} />
            </TouchableOpacity>
          ))}
        </View>
        
        <TouchableOpacity
          style={[styles.premiumButton, { backgroundColor: Colors.secondary }]}
          onPress={showRewardedAd}
        >
          <Text style={styles.premiumButtonText}>Unlock Premium Quiz</Text>
        </TouchableOpacity>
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
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    opacity: 0.8,
  },
  quizList: {
    gap: 16,
  },
  quizCard: {
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quizInfo: {
    flex: 1,
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  quizMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  quizQuestions: {
    fontSize: 14,
    marginRight: 12,
    opacity: 0.7,
  },
  quizDifficulty: {
    fontSize: 14,
    fontWeight: "500",
  },
  scoreContainer: {
    marginTop: 4,
  },
  scoreText: {
    fontSize: 14,
    marginBottom: 4,
  },
  scoreBar: {
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  scoreProgress: {
    height: "100%",
  },
  premiumButton: {
    marginTop: 24,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  premiumButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});