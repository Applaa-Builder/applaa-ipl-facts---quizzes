import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, useColorScheme, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, Stack, useRouter } from "expo-router";
import Colors from "@/constants/colors";
import { Award, ChevronRight, Check, X } from "lucide-react-native";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
import { quizzes } from "@/mocks/quizzes";

// Define quiz types
interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface QuizData {
  title: string;
  questions: QuizQuestion[];
}

interface QuizDataMap {
  [key: string]: QuizData;
}

// Create a typed version of the quiz data
const QUIZ_DATA: QuizDataMap = {
  "1": {
    title: "IPL History Quiz",
    questions: quizzes[0].questions
  },
  "2": {
    title: "IPL Records & Stats",
    questions: quizzes[1].questions
  },
  "3": {
    title: "IPL Teams & Players",
    questions: quizzes[2].questions
  }
};

export default function QuizDetailScreen() {
  const { id } = useLocalSearchParams();
  const quizId = Array.isArray(id) ? id[0] : id || "";
  const colorScheme = useColorScheme();
  const router = useRouter();
  
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  useEffect(() => {
    // In a real app, this would fetch quiz data from an API or local storage
    if (quizId && QUIZ_DATA[quizId]) {
      setQuiz(QUIZ_DATA[quizId]);
    } else {
      Alert.alert("Error", "Quiz not found");
      router.back();
    }
  }, [quizId, router]);

  const handleOptionSelect = (optionIndex: number) => {
    if (isAnswered || !quiz) return;
    
    if (Platform.OS !== "web") {
      Haptics.selectionAsync();
    }
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    const currentQuestion = quiz.questions[currentQuestionIndex];
    if (optionIndex === currentQuestion.correctAnswer) {
      setScore(score + 1);
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } else {
      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    }
  };

  const handleNextQuestion = () => {
    if (!quiz) return;
    
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setQuizCompleted(true);
      // In a real app, this would save the score to AsyncStorage or a backend
      showRewardedAd();
    }
  };

  const showRewardedAd = () => {
    if (!quiz) return;
    
    // In a real app, this would show an AdMob rewarded ad
    Alert.alert(
      "Quiz Completed!",
      `You scored ${score} out of ${quiz.questions.length}`,
      [
        { 
          text: "Back to Quizzes", 
          onPress: () => router.back()
        },
      ]
    );
  };

  if (!quiz) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? "light"].background }]}>
        <Text style={{ color: Colors[colorScheme ?? "light"].text }}>Loading quiz...</Text>
      </SafeAreaView>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? "light"].background }]}>
      <Stack.Screen options={{ title: quiz.title }} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {!quizCompleted ? (
          <>
            <View style={styles.progressContainer}>
              <View 
                style={[
                  styles.progressBar,
                  { backgroundColor: Colors[colorScheme ?? "light"].border }
                ]}
              >
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%`,
                      backgroundColor: Colors.primary
                    }
                  ]}
                />
              </View>
              <Text style={[styles.progressText, { color: Colors[colorScheme ?? "light"].text }]}>
                Question {currentQuestionIndex + 1} of {quiz.questions.length}
              </Text>
            </View>
            
            <View style={[styles.questionCard, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
              <Text style={[styles.questionText, { color: Colors[colorScheme ?? "light"].text }]}>
                {currentQuestion.question}
              </Text>
              
              <View style={styles.optionsContainer}>
                {currentQuestion.options.map((option: string, index: number) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.optionButton,
                      { backgroundColor: Colors[colorScheme ?? "light"].background },
                      selectedOption === index && (
                        index === currentQuestion.correctAnswer
                          ? { backgroundColor: "rgba(76, 175, 80, 0.2)", borderColor: "#4CAF50" }
                          : { backgroundColor: "rgba(244, 67, 54, 0.2)", borderColor: "#F44336" }
                      )
                    ]}
                    onPress={() => handleOptionSelect(index)}
                    disabled={isAnswered}
                  >
                    <Text 
                      style={[
                        styles.optionText, 
                        { color: Colors[colorScheme ?? "light"].text }
                      ]}
                    >
                      {option}
                    </Text>
                    
                    {isAnswered && index === currentQuestion.correctAnswer && (
                      <View style={[styles.iconContainer, { backgroundColor: "#4CAF50" }]}>
                        <Check size={16} color="#fff" />
                      </View>
                    )}
                    
                    {isAnswered && selectedOption === index && index !== currentQuestion.correctAnswer && (
                      <View style={[styles.iconContainer, { backgroundColor: "#F44336" }]}>
                        <X size={16} color="#fff" />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {isAnswered && (
              <TouchableOpacity
                style={[styles.nextButton, { backgroundColor: Colors.primary }]}
                onPress={handleNextQuestion}
              >
                <Text style={styles.nextButtonText}>
                  {currentQuestionIndex < quiz.questions.length - 1 ? "Next Question" : "Finish Quiz"}
                </Text>
                <ChevronRight size={20} color="#fff" />
              </TouchableOpacity>
            )}
          </>
        ) : (
          <View style={[styles.resultsCard, { backgroundColor: Colors[colorScheme ?? "light"].card }]}>
            <Award size={60} color={Colors.secondary} style={styles.resultsIcon} />
            
            <Text style={[styles.resultsTitle, { color: Colors[colorScheme ?? "light"].text }]}>
              Quiz Completed!
            </Text>
            
            <Text style={[styles.resultsScore, { color: Colors[colorScheme ?? "light"].text }]}>
              You scored
            </Text>
            
            <View style={styles.scoreCircle}>
              <Text style={styles.scoreText}>
                {score}/{quiz.questions.length}
              </Text>
            </View>
            
            <Text style={[styles.resultsFeedback, { color: Colors[colorScheme ?? "light"].text }]}>
              {score === quiz.questions.length
                ? "Perfect! You're an IPL expert!"
                : score > quiz.questions.length / 2
                ? "Great job! You know your IPL facts!"
                : "Keep learning about IPL to improve your score!"}
            </Text>
            
            <TouchableOpacity
              style={[styles.backButton, { backgroundColor: Colors.primary }]}
              onPress={() => router.back()}
            >
              <Text style={styles.backButtonText}>Back to Quizzes</Text>
            </TouchableOpacity>
          </View>
        )}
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
    flexGrow: 1,
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
  },
  progressText: {
    fontSize: 14,
    textAlign: "right",
  },
  questionCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  questionText: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 24,
    lineHeight: 28,
  },
  optionsContainer: {
    gap: 12,
  },
  optionButton: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.1)",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionText: {
    fontSize: 16,
    flex: 1,
  },
  iconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  resultsCard: {
    borderRadius: 12,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    flex: 1,
    justifyContent: "center",
  },
  resultsIcon: {
    marginBottom: 24,
  },
  resultsTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  resultsScore: {
    fontSize: 18,
    marginBottom: 16,
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  scoreText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  resultsFeedback: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 24,
  },
  backButton: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    width: "100%",
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});