import React, { useState, useCallback } from 'react';
import {
  PlayfairDisplay_400Regular,PlayfairDisplay_700Bold, useFonts,} from "@expo-google-fonts/playfair-display";
import { Pressable, StyleSheet, Text, View, ScrollView, Alert } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function ProductsScreen({ navigation }) {

  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
 
useFocusEffect(
  useCallback(() => {
    const loadProducts = async () => {
      try {
        const storedProducts = await AsyncStorage.getItem(
          '@natural_hair_products'
        );

        if (storedProducts !== null) {
          setProducts(JSON.parse(storedProducts));
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.log('Error loading products:', error);
      }
    };

    loadProducts();
  }, [])
);

// Deletes a product from the collection
const handleDeleteProduct = (productId) => {
  Alert.alert(
    'Confirm Action',
    'Are you sure you want to delete?',
    [
      {
        text: 'No',
        onPress: () => {
          // Do nothing; keep the product.
        },
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: async () => {
         try {
    // Removes a product from the products array
    const updatedProducts = products.filter(
      (product) => product.id !== productId
    );

    // Saves the updated products to AsyncStorage
    await AsyncStorage.setItem(
      '@natural_hair_products',
      JSON.stringify(updatedProducts)
    );

    // Updates screen
    setProducts(updatedProducts);

  } catch (error) {
    console.log('Error deleting product:', error);
  }
        },
        style: 'destructive',
      },
    ],
    { cancelable: true }
  );
};

// Edit product (directs to AddProductForm)
const handleEditProduct = (product) => {
  navigation.navigate('AddProductForm', {
  product: product,

  });
};
const filteredProducts = selectedCategory === 'All'
  ? products
  : products.filter(
      (product) => product.selectedCategory === selectedCategory
    );
  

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
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Products</Text>
        <Text style={styles.subheader}>Keep track of your natural hair care collection.</Text>
         
    </View>
  

      {/* Add Product button */}
     <Pressable
  style={styles.addProductButton}
  onPress={() => navigation.navigate('AddProductForm')}
>
  <Text style={styles.addProductButtonText}>
    + Add New Product
</Text>



</Pressable>
<View style={styles.categoryContainer}>

  <Pressable
    style={[styles.categoryItem, selectedCategory === 'All' && styles.selectedCategoryItem]}
    onPress={() => setSelectedCategory('All')}
  >
    <Text style={styles.categoryText}>All</Text>
  </Pressable>

  <Pressable
    style={[styles.categoryItem, selectedCategory === 'Shampoo' && styles.selectedCategoryItem]}
    onPress={() => setSelectedCategory('Shampoo')}
  >
    <Text style={styles.categoryText}>Shampoo</Text>
  </Pressable>

  <Pressable
    style={[styles.categoryItem, selectedCategory === 'Conditioner' && styles.selectedCategoryItem]}
    onPress={() => setSelectedCategory('Conditioner')}
  >
    <Text style={styles.categoryText}>Conditioner</Text>
  </Pressable>

  <Pressable
    style={[styles.categoryItem, selectedCategory === 'Leave-in Conditioner' && styles.selectedCategoryItem]}
    onPress={() => setSelectedCategory('Leave-in Conditioner')}
  >
    <Text style={styles.categoryText}>Leave-in Conditioner</Text>
  </Pressable>

  <Pressable
    style={[styles.categoryItem, selectedCategory === 'Styling' && styles.selectedCategoryItem]}
    onPress={() => setSelectedCategory('Styling')}
  >
    <Text style={styles.categoryText}>Styling</Text>
  </Pressable>

  <Pressable
    style={[styles.categoryItem, selectedCategory === 'Oils' && styles.selectedCategoryItem]}
    onPress={() => setSelectedCategory('Oils')}
  >
    <Text style={styles.categoryText}>Oils</Text>
  </Pressable>

  <Pressable
    style={[styles.categoryItem, selectedCategory === 'Heat Protectant' && styles.selectedCategoryItem]}
    onPress={() => setSelectedCategory('Heat Protectant')}
  >
    <Text style={styles.categoryText}>Heat Protectant</Text>
  </Pressable>

</View>

 {/* Saved Products */}
      <Text style={styles.productsHeading}>My Collection</Text>

      <View style={styles.productList}>
        {filteredProducts.length === 0 ? (
          <Text style={styles.emptyMessage}>
           {selectedCategory === 'All'
      ? 'No products added yet. Start building your collection!'
      : `No ${selectedCategory} products found.`}
          </Text>
        ) : (
          filteredProducts.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <Text style={styles.productName}>
                {product.productName}
              </Text>

              <Text style={styles.productBrand}>
                {product.brandName}
              </Text>

              <Text style={styles.productCategory}>
                {product.selectedCategory || 'Uncategorized'}
              </Text>

              {product.productNotes ? (
                <Text style={styles.productNotes}>
                  {product.productNotes}
                </Text>
              ) : null}

      {/* Edit Button (pencil and box icon) */}        
<Pressable
  style={styles.editProductButton}
  onPress={() => handleEditProduct(product)}
>
  <Ionicons name="create-outline" size={26} color="black" />
</Pressable>
              

              {/* Delete Button (trashcan icon) */}
<Pressable
  style={styles.deleteProductButton}
  onPress={() => handleDeleteProduct(product.id)}
>
  <Ionicons name="trash" size={26} color="red" />
</Pressable>
            </View>
          ))
        )}
      </View>

    </ScrollView>
  );
}



// Products screen styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c0c79e",
    padding: 20,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },

  title: {
    fontSize: 30,
    fontFamily: "PlayfairDisplay_700Bold",
  },

  // Add product button styling
  addProductButton: {
    backgroundColor: "#8FA382",
    paddingVertical: 14,
    paddingHorizontal: 20,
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

  categoriesHeading: {
  fontSize: 22,
  fontWeight: 'bold',
  marginBottom: 8,
},

categoryContainer: {
   flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
  marginTop: 10,
},
categoryItem: {
  backgroundColor: '#F5EAF0',
  paddingVertical: 8,
  paddingHorizontal: 12,
  borderRadius: 20,
},
categoryText: {
  fontSize: 14,
  color: '#000000',
},
productsHeading: {
  fontSize: 22,
  fontWeight: 'bold',
  marginTop: 25,
  marginBottom: 12,
},

productList: {
  gap: 12,
  marginTop: 5,
},

productCard: {
  backgroundColor: '#FAF9F6',
  padding: 15,
  borderRadius: 12,
},

productName: {
  fontSize: 18,
  fontWeight: 'bold',
},

productBrand: {
  fontSize: 15,
  color: '#666666',
  marginTop: 3,
},

productCategory: {
  fontSize: 14,
  color: '#657A5C',
  marginTop: 5,
},

productNotes: {
  fontSize: 14,
  marginTop: 8,
},

emptyMessage: {
  fontSize: 15,
  color: '#444444',
  marginTop: 5,
},

// Delete product button styling
deleteProductButton: {
alignSelf: 'flex-end',
padding: 3,
},

// Edit product button styling
editProductButton: {
 position: 'absolute',
    right: 5,
    padding: 10,
    borderRadius: 20,
},
selectedCategoryItem: {
  backgroundColor: '#8FA382',
  borderWidth: 1,
  borderColor: '#657A5C',
},
});
