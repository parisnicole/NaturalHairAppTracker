import * as React from 'react'
import {View, Text, StyleSheet} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {useFonts, PlayfairDisplay_400Regular, PlayfairDisplay_700Bold }from '@expo-google-fonts/playfair-display';

export default function ProfileScreen ({navigation}){

  // Load custom fonts
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold
    
  });

  if (!fontsLoaded){
    return null;
  }




  return(
        <View style={{ flex: 1, backgroundColor: '#c0c79e'}}>
        <View style={styles.header}>
        <Text style={styles.title}>My Profile</Text>
        </View>
        </View>
      
  );
}


// Header styling for 'Profile' screen
const styles = StyleSheet.create({

  // Background color
  screen: {
    flex: 1, 
    backgroundColor: '#c0c79e',
 
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },

  // Title 
  title: {
    fontSize:24,
    fontWeight: 'bold',
    fontFamily: 'PlayfairDisplay_700Bold',
  },



});