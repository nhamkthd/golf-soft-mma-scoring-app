import { BackHandler, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useEffect } from "react";

export default function HomeScreen() {

  const handleBackHardKey = () => {
    return true;
  };


  useEffect(() => {
    // registerForPushNotificationsAsync();
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      handleBackHardKey
    );
    return () => backHandler.remove();
  }, []);
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView
          style={{
            flex: 1,
            width: "100%",
            height: "100%",
          }}
        >
          <WebView
            source={{ uri: "https://vmma-scoring.vn" }}
            cacheEnabled={false}
            renderLoading={() => (
              <ThemedView
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                Loading...
              </ThemedView>
            )}
            renderError={() => (
              <ThemedView
                style={{
                  flex: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <ThemedText type="title">Failed to load content</ThemedText>
              </ThemedView>
            )}
          />
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    flexDirection: "row",
  },
  safeArea: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    textAlign: "center",
  },
  code: {
    textTransform: "uppercase",
  }
});
