import * as React from 'react'
import {View, Text, StyleSheet} from 'react-native';

export default function ProductsScreen ({navigation}){
  return(

     <View style={{ flex: 1, backgroundColor: '#c0c79e'}}>
    <View style={styles.header}>
    <Text style={styles.title}>My Products</Text>
    </View>
    </View>
  

  );
}

// Header styling for 'Products' screen
const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize:24,
    fontWeight: 'bold',
  },
  
});