import * as React from 'react'
import {View, Text, StyleSheet} from 'react-native';

export default function ProfileScreen ({navigation}){
  return(
    
        <View style={styles.header}>
        <Text style={styles.title}>My Profile</Text>
        </View>
      
  );
}

// Header styling for 'Profile' screen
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