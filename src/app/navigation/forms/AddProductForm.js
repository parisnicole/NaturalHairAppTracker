import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import {
  PlayfairDisplay_400Regular,PlayfairDisplay_700Bold, useFonts,} from "@expo-google-fonts/playfair-display";

export default function AddProductForm() {
  const [productName, setProductName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [productNotes, setProductNotes] = useState('');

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
         <Text style={styles.title}>Product Details</Text>
    <View>
      <Text style={styles.label}>Product Name *</Text>
      <TextInput style={styles.input}
      value={productName}
      onChangeText={setProductName}
      placeholder="e.g. Curl Enhancing Smoothie"
      />
    </View>
      <View>
      <Text style={styles.label}>Brand *</Text>
      <TextInput style={styles.input}
      value={brandName}
      onChangeText={setBrandName}
      placeholder="SheaMoisture"
      />
    </View>

{/* Make sure to add 'Product Category' and 'Product Type' */}


      <View>
      <Text style={styles.label}>Product Notes</Text>
      <TextInput style={styles.input}
      value={productNotes}
      onChangeText={setProductNotes}
      placeholder="What do you think about this product?"
      />
    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c0c79e",
    
  },

  title: {
    fontSize: 24,
    fontFamily: "PlayfairDisplay_700Bold",
    textAlign: 'center',
   
  },

  input:{
  fontSize: 17,
  backgroundColor: "#FAF9F6",
  padding: 12,
  borderRadius: 12,
  },

  label:{
    fontSize: 21,
  },
});