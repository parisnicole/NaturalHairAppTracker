import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert, Keyboard } from 'react-native';
import {
  PlayfairDisplay_400Regular,PlayfairDisplay_700Bold, useFonts,} from "@expo-google-fonts/playfair-display";
import AsyncStorage from '@react-native-async-storage/async-storage';



const categories = [
  'Shampoo',
  'Conditioner',
  'Leave-in Conditioner',
  'Styling',
  'Oils',
  'Heat Protectant',
];

export default function AddProductForm({ navigation, route }) {

  const productToEdit = route.params?.product;
  const [productName, setProductName] = useState(productToEdit?.productName || '');

  const [selectedCategory, setSelectedCategory] = useState(productToEdit?.selectedCategory || '');
  const [brandName, setBrandName] = useState(productToEdit?.brandName || '');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [productNotes, setProductNotes] = useState(productToEdit?.productNotes || '');

 // Loads custom fonts
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold,
  });

  // Waits for fonts to load
  if (!fontsLoaded) {
    return null;
  }

 // Save button 
const handleSave = async () => {
  // Check that required fields are filled in
  if (!productName.trim() || !brandName.trim()) {
    Alert.alert('Missing information', 'Please enter a product name and brand.');

    return;
  }

  try {
    // Get products that are already saved
    const storedProducts = await AsyncStorage.getItem('@natural_hair_products');
    const existingProducts = storedProducts ? JSON.parse(storedProducts) : [];

    // Create the product object
    const updatedProduct = {
       id: productToEdit ? productToEdit.id : Date.now().toString(),
      productName: productName.trim(),
      brandName: brandName.trim(),
      selectedCategory,
      productNotes,
    };

    let updatedProducts;

    if (productToEdit) {
  // Update existing product
  updatedProducts = existingProducts.map((product) =>
    product.id === updatedProduct.id ? updatedProduct : product
  );
    } else {
 // Add a new product
    const updatedProducts = [...existingProducts, newProduct];
    }

   

    await AsyncStorage.setItem(
      '@natural_hair_products',
      JSON.stringify(updatedProducts)
    );

    Alert.alert('Success', productToEdit ? 
      'Your product has been updated!'
    : 'Your product has been saved!',
  [
      {
        text: 'OK',
        onPress: () => navigation.goBack(),
      },
    ]);
  } catch (error) {
    Alert.alert('Error', 'Something went wrong while saving your product.');
    console.log(error);
  }
};



  return (
      <View style={styles.container}>
         <Text style={styles.title}>
         {productToEdit ? 'Edit Product' : 'Product Details'}
         </Text>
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
<Text style={styles.label}>Product Category</Text>

<View>

  {/* Dropdown button */}
  <Pressable
    style={styles.dropdownButton}
    onPress={() => setDropdownVisible(!dropdownVisible)}
  >
    <Text style={styles.dropdownText}>
      {selectedCategory || 'Select a category'}
    </Text>

    <Text>⌄</Text>
  </Pressable>

  {/* Dropdown options */}
  {dropdownVisible && (
    <View style={styles.dropdownList}>

      {categories.map((category) => (
        <Pressable
          key={category}
          style={styles.dropdownItem}
          onPress={() => {
            setSelectedCategory(category);
            setDropdownVisible(false);
          }}
        >
          <Text style={styles.dropdownItemText}>
            {category}
          </Text>
        </Pressable>
      ))}

    </View>
  )}

</View>

<Pressable
  onPress={() => Keyboard.dismiss()}
  style={styles.doneButton}
>
  <Text style={styles.doneButtonText}> Done ✓</Text>
</Pressable>


      <View>
      <Text style={styles.label}>Product Notes</Text>
      <TextInput style={styles.input}
      value={productNotes}
      onChangeText={setProductNotes}
      placeholder="What do you think about this product?"
      multiline={true}
      numberOfLines={4}
      textAlignVertical="top"

      />
    </View>

   <Pressable
  style={({ pressed }) => [styles.saveButton,
    pressed && styles.saveButtonPressed,]}
  onPress={handleSave}>
  <Text style={styles.saveButtonText}>
    {productToEdit ? 'Save Changes' : 'Save Product'}
    </Text>
</Pressable>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c0c79e",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontFamily: "PlayfairDisplay_700Bold",
    textAlign: 'center',
  },

  input: {
    fontSize: 17,
    backgroundColor: "#FAF9F6",
    padding: 12,
    borderRadius: 12,
  },

  label: {
    fontSize: 21,
  },

  dropdownButton: {
    backgroundColor: "#FAF9F6",
    borderWidth: 1,
    borderColor: '#D3D3D3',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dropdownText: {
    fontSize: 17,
    color: '#333333',
  },

  dropdownList: {
    backgroundColor: "#FAF9F6",
    borderWidth: 1,
    borderColor: '#D3D3D3',
    borderRadius: 10,
    marginTop: 5,
    overflow: 'hidden',
  },

  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  dropdownItemText: {
    fontSize: 14,
    color: '#333333',
  },
  saveButton: {
  backgroundColor: '#8FA382',
  padding: 15,
  borderRadius: 12,
  alignItems: 'center',
  marginTop: 20,
},



saveButtonText: {
  fontSize: 17,
  fontWeight: 'bold',
  color: '#FFFFFF',
},
saveButtonPressed: {
  backgroundColor: '#657A5C'},
doneButton: {
  alignSelf: 'flex-end',
  paddingVertical: 2,
  paddingHorizontal: 2,
  marginBottom: 2,
},

doneButtonText: {
  color: '#657A5C',
  fontSize: 18,
  fontWeight: 'bold',
},
  
});