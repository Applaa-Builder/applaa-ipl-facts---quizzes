import React, { useRef, useState, useCallback } from "react";
import { StyleSheet, View, ActivityIndicator, RefreshControl, ScrollView, useColorScheme, Platform } from "react-native";
import { WebView } from "react-native-webview";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";

export default function HomeScreen() {
  const webViewRef = useRef<WebView>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const colorScheme = useColorScheme();

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    if (webViewRef.current) {
      webViewRef.current.reload();
    }
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  }, []);

  // Inject JavaScript to handle dark mode
  const injectDarkModeJS = `
    (function() {
      document.body.classList.${colorScheme === "dark" ? "add" : "remove"}("dark-mode");
    })();
  `;

  const renderLoading = () => {
    return <View />;
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: Colors[colorScheme ?? "light"].background }]} edges={["bottom"]}>
      {Platform.OS === "web" ? (
        <iframe 
          src="https://iplfacts.com" 
          style={{ flex: 1, width: "100%", height: "100%", border: "none" }}
          title="IPL Facts"
        />
      ) : (
        <>
          {isLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.primary} />
            </View>
          )}
          
          <ScrollView
            contentContainerStyle={styles.scrollView}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                colors={[Colors.primary]}
                tintColor={Colors[colorScheme ?? "light"].text}
              />
            }
          >
            <WebView
              ref={webViewRef}
              source={{ uri: "https://iplfacts.com" }}
              style={styles.webview}
              onLoadStart={() => setIsLoading(true)}
              onLoadEnd={() => setIsLoading(false)}
              injectedJavaScript={injectDarkModeJS}
              javaScriptEnabled={true}
              domStorageEnabled={true}
              startInLoadingState={true}
              renderLoading={renderLoading}
              pullToRefreshEnabled={true}
              onShouldStartLoadWithRequest={(request) => {
                // Allow navigation within the same domain
                return request.url.startsWith("https://iplfacts.com");
              }}
            />
          </ScrollView>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1,
  },
});