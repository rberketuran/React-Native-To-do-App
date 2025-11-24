
import { useTheme } from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const { toggleDarkMode } = useTheme();
  return (
    <SafeAreaView style={styles.container}>
      <Text
        style={
          styles.text
        }
      >Edit app/index.tsx to edit this screen.</Text>

      <TouchableOpacity onPress={toggleDarkMode}>
        <Text style={styles.text}>ToggleDarkMode</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5FCFF"
  },
  text: {
    color: "#333333",
    fontSize: 16
  }
})
