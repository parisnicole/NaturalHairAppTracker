import * as React from 'react'
import {View, Text, StyleSheet, Pressable, ScrollView} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useFonts, PlayfairDisplay_400Regular, PlayfairDisplay_700Bold }from '@expo-google-fonts/playfair-display';
import {hairProfile} from '../../../data/profileData';

export default function ProfileScreen ({navigation}){
const [selectedHairTypes, setSelectedHairTypes] = React.useState([]);
const [selectedHairPorosity, setSelectedHairPorosity] = React.useState('');
const [selectedHairDensity, setSelectedHairDensity] = React.useState('');
const [selectedHairGoals, setSelectedHairGoals] = React.useState([]);
const [selectedHairLengthGoal, setSelectedHairLengthGoal] = React.useState('');
const [selectedHairConcerns, setSelectedHairConcerns] = React.useState([]);

const [hairTypeDropdownOpen, setHairTypeDropdownOpen] = React.useState(false);
const [porosityDropdownOpen, setPorosityDropdownOpen] = React.useState(false);
const [hairDensityDropdownOpen, setHairDensityDropdownOpen] = React.useState(false);
const [hairGoalsDropdownOpen, setHairGoalsDropdownOpen] = React.useState(false);
const [hairLengthGoalDropdownOpen, setHairLengthGoalDropdownOpen] = React.useState(false);
const [hairConcernsDropdownOpen, setHairConcernsDropdownOpen] = React.useState(false);


const selectHairPorosity = (type) => {
  setSelectedHairPorosity(type);
  setPorosityDropdownOpen(false);
};

const selectHairDensity = (type) => {
  setSelectedHairDensity(type);
  setHairDensityDropdownOpen(false);
}

const selectHairLengthGoal = (type) => {
  setSelectedHairLengthGoal(type);
  setHairLengthGoalDropdownOpen(false);
}





// Toggle selecting for dropdown menu
const toggleHairType = (type) => {
  if (selectedHairTypes.includes(type)) {
    setSelectedHairTypes(selectedHairTypes.filter(item => item !== type));
  } else {
    setSelectedHairTypes([...selectedHairTypes, type]);
  }
};

const toggleHairGoals = (type) => {
  if (selectedHairGoals.includes(type)) {
    setSelectedHairGoals(selectedHairGoals.filter(item => item !== type));
  } else {
    setSelectedHairGoals([...selectedHairGoals, type]);
  }
};

const toggleHairLengthGoal = (type) => {
  if (selectedHairLengthGoal.includes(type)) {
    setSelectedHairLengthGoal(selectedHairLengthGoal.filter(item => item !== type));
  } else {
    setSelectedHairLengthGoal([...selectedHairLengthGoal, type]);
  }
};

const toggleHairConcerns = (type) => {
  if (selectedHairConcerns.includes(type)) {
    setSelectedHairConcerns(selectedHairConcerns.filter(item => item !== type));
  } else {
    setSelectedHairConcerns([...selectedHairConcerns, type]);
  }
};


  // User Profile (object)
const saveProfile = async () => {
const profile = {
  hairType: selectedHairTypes,
  hairPorosity: selectedHairPorosity,
  hairDensity: selectedHairDensity,
  hairGoals: selectedHairGoals,
  hairLengthGoal: selectedHairLengthGoal,
  hairConcerns: selectedHairConcerns,
};

 try {
    const profileJSON = JSON.stringify(profile);

    await AsyncStorage.setItem('hairProfile', profileJSON);

    console.log('Profile saved successfully!');
  } catch (error) {
    console.log('Error saving profile:', error);
  }
};

const loadProfile = async () => {
  try {
    const savedProfile = await AsyncStorage.getItem('hairProfile');

    if (savedProfile !== null) {
      const profile = JSON.parse(savedProfile);
  setSelectedHairTypes(profile.hairType);
  setSelectedHairPorosity(profile.hairPorosity);
  setSelectedHairDensity(profile.hairDensity);
  setSelectedHairGoals(profile.hairGoals);
  setSelectedHairLengthGoal(profile.hairLengthGoal);
  setSelectedHairConcerns(profile.hairConcerns);

      console.log(profile);
    }
  } catch (error) {
    console.log('Error loading profile:', error);
  }
};

// Load saved information from Profile
React.useEffect(() => {
  loadProfile();
}, []);

  // Load custom fonts
  const [fontsLoaded] = useFonts({
    PlayfairDisplay_400Regular,
    PlayfairDisplay_700Bold
    
  });

  if (!fontsLoaded){
    return null;
  }

return (
  <ScrollView style={{ flex: 1, backgroundColor: '#c0c79e' }}>
    <View style={styles.header}>
      <Text style={styles.title}>My Profile</Text>
  
{/* Dropdown menu for hair type */}
<Pressable onPress={() => setHairTypeDropdownOpen(!hairTypeDropdownOpen)}>
  <View style={styles.dropdownRow}>
    <Text style={styles.dropdownTitle}>Hair Type:</Text>
    <Text style={styles.selectedText}>
      {selectedHairTypes.length > 0
        ? selectedHairTypes.join(', ')
        : 'Select Hair Type'}
    </Text>
  </View>
</Pressable>

{hairTypeDropdownOpen && (
  <View>
    {hairProfile.hairType.map((type) => (
      <Pressable key={type} onPress={() => toggleHairType(type)}>
        <Text style={styles.dropdownOption}>
          {selectedHairTypes.includes(type) ? `✓ ${type}` : type}
        </Text>
      </Pressable>
    ))}
  </View>
)}


  {/* Dropdown menu for hair porosity */}
     <Pressable onPress={() => setPorosityDropdownOpen(!porosityDropdownOpen)}>
     <View style={styles.dropdownRow}>
    <Text style={styles.dropdownTitle}>Hair Porosity:</Text>
    <Text style={styles.selectedText}>
      {selectedHairPorosity || 'Select Hair Porosity'}
    </Text>
  </View>
</Pressable>

{porosityDropdownOpen && (
  <View>
    {hairProfile.hairPorosity.map((type) => (
      <Pressable
        key={type}
        onPress={() => selectHairPorosity(type)}
      >
         <Text style={styles.dropdownOption}>
          {selectedHairPorosity === type ? `✓ ${type}` : type}
         </Text>
      </Pressable>
    ))}
  </View>
)}

 {/* Dropdown menu for hair density */}
     <Pressable onPress={() => setHairDensityDropdownOpen(!hairDensityDropdownOpen)}>
     <View style={styles.dropdownRow}>
    <Text style={styles.dropdownTitle}>Hair Density:</Text>
    <Text style={styles.selectedText}>
      {selectedHairDensity || 'Select Hair Density'}
    </Text>
  </View>
</Pressable>

{hairDensityDropdownOpen && (
  <View>
    {hairProfile.hairDensity.map((type) => (
      <Pressable
        key={type}
        onPress={() => selectHairDensity(type)}
      >
          <Text style={styles.dropdownOption}>
          {selectedHairDensity === type ? `✓ ${type}` : type}
         
         </Text>
      </Pressable>
    ))}
  </View>
)}

 {/* Dropdown menu for hair goals */}
 <Text style={styles.titleheader}>My Goals</Text>
     <Pressable onPress={() => setHairGoalsDropdownOpen(!hairGoalsDropdownOpen)}>
      <View style={styles.dropdownRow}>
    <Text style={styles.dropdownTitle}>Hair Goals:</Text>
    <Text style={styles.selectedText}>
      {selectedHairGoals.length > 0
        ? selectedHairGoals.join(', ')
        : 'Select Hair Goals'}
    </Text>
  </View>
</Pressable>

{hairGoalsDropdownOpen && (
  <View>
    {hairProfile.hairGoals.map((type) => (
      <Pressable
        key={type}
        onPress={() => toggleHairGoals(type)}
      >
         <Text style={styles.dropdownOption}>
          {selectedHairGoals.includes(type) ? `✓ ${type}` : type}
         </Text>
      </Pressable>
    ))}
  </View>
)}

 {/* Dropdown menu for hair length goal */}
     <Pressable onPress={() => setHairLengthGoalDropdownOpen(!hairLengthGoalDropdownOpen)}>
     <View style={styles.dropdownRow}>
    <Text style={styles.dropdownTitle}>Hair Length Goal:</Text>
    <Text style={styles.selectedText}>
      {selectedHairLengthGoal || 'Select Hair Length Goal'}
    </Text>
  </View>
</Pressable>

{hairLengthGoalDropdownOpen && (
  <View>
    {hairProfile.hairLengthGoal.map((type) => (
      <Pressable
        key={type}
        onPress={() => selectHairLengthGoal(type)}
      >
         <Text style={styles.dropdownOption}>
          {selectedHairLengthGoal === type ? `✓ ${type}` : type}
         </Text>
      </Pressable>
    ))}
  </View>
)}

 {/* Dropdown menu for hair concerns */}
 <Text style={styles.titleheader}>My Concerns</Text>
     <Pressable onPress={() => setHairConcernsDropdownOpen(!hairConcernsDropdownOpen)}>
     <View style={styles.dropdownRow}>
    <Text style={styles.dropdownTitle}>Hair Concerns:</Text>
    <Text style={styles.selectedText}>
      {selectedHairConcerns.length > 0
        ? selectedHairConcerns.join(', ')
        : 'Select Hair Concerns'}
    </Text>
  </View>
</Pressable>

{hairConcernsDropdownOpen && (
  <View>
    {hairProfile.hairConcerns.map((type) => (
      <Pressable
        key={type}
        onPress={() => toggleHairConcerns(type)}
      >
         <Text style={styles.dropdownOption}>
          {selectedHairConcerns.includes(type) ? `✓ ${type}` : type}
         </Text>
      </Pressable>
    ))}
  </View>
)}

{/* Save button */}
<Pressable style={styles.saveButton}
onPress={saveProfile} >

<Text style={styles.saveButtonText}>Save</Text>
</Pressable>   
    </View>
  </ScrollView>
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
    fontSize: 30,
    fontWeight: 'bold',
    fontFamily: 'PlayfairDisplay_700Bold',
  },

  titleheader: {
    fontSize:20,
    fontWeight: 'bold',
    fontFamily: 'PlayfairDisplay_700Bold',
  },

 // Dropdown title styling
  dropdownTitle: {
  fontSize: 20,
  fontFamily: 'PlayfairDisplay_400Regular',
},

// Drop down options styling
dropdownOption: {
  fontSize: 16,
},

dropdownRow: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingVertical: 12,
},

selectedText: {
  fontSize: 16,
  color: '#312b36',
    flexShrink: 1,
},

// Save button styling
saveButton: {
  backgroundColor: '#989a71',
  padding: 14,
  borderRadius: 10,
  alignItems: 'center',
  marginTop: 20,
},

saveButtonText: {
  color: 'white',
  fontSize: 16,
  fontWeight: 'bold',
},


});