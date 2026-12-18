import * as React from 'react'
import {View, Text, StyleSheet, Pressable} from 'react-native';

export default function JournalScreen ({navigation}){
  return(
     <View style={{ flex: 1, backgroundColor: '#c0c79e'}}>
  <View style={styles.header}>
      <Text style={styles.title}>My Journal</Text>
       {/* Add Journal Entry Button */}
      <Pressable
        style={styles.addJournalEntryButton}
        onPress={() => navigation.navigate('AddJournalEntry')}
      >
        <Text style={styles.addJournalEntryButtonText}>
          + Add New Entry
        </Text>
      </Pressable>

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

   addJournalEntryButton: {
    backgroundColor: '#8FA382',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginHorizontal: 20,
    marginTop: 10,
  },

  addJournalEntryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },

});