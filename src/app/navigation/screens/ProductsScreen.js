import {
  PlayfairDisplay_400Regular,PlayfairDisplay_700Bold, useFonts,} from "@expo-google-fonts/playfair-display";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ProductsScreen({ navigation }) {
  // Loads custom fonts
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
  });

  // Waits for fonts to load
  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Products</Text>
      </View>

      {/* Add Product button */}
     <Pressable
  style={styles.addProductButton}
  onPress={() => navigation.navigate('AddProductForm')}
>
  <Text style={styles.addProductButtonText}>
    + Add Product
</Text>
</Pressable>
    </View>
  );
}

// Products screen styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c0c79e",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },

  title: {
    fontSize: 24,
    fontFamily: "PlayfairDisplay_700Bold",
  },

  // Add product button styling
  addProductButton: {
    backgroundColor: "#8FA382",
    padding: 30,
    borderRadius: 10,
    alignItems: "center",
    alignSelf: "flex-end",
    marginTop: 10,
  },

  addProductButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
