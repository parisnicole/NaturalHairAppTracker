import * as React from 'react'
import {View, Text, StyleSheet} from 'react-native';

export default function JournalScreen ({navigation}){
  return(
     <View style={{ flex: 1, backgroundColor: '#c0c79e'}}>
  <View style={styles.header}>
      <Text style={styles.title}>My Journal</Text>
      </View>
      </View>
  );
}
// Header styling for 'Journal' screen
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