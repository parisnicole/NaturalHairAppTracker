import * as React from 'react'
import {View, Text, StyleSheet} from 'react-native';


export default function RoutineScreen ({navigation}){
  return(
     <View style={{ flex: 1, backgroundColor: '#c0c79e'}}>
  <View style={styles.header}>
        <Text style={styles.title}>My Routines</Text>
        </View>
        </View>
  );
}
// Header styling for 'Routine' screen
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