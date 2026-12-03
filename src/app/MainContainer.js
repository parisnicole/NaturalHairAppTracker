
import * as React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

// Screens
import HomeScreen from './navigation/screens/HomeScreen';
import RoutineScreen from './navigation/screens/RoutineScreen';
import JournalScreen from './navigation/screens/JournalScreen';
import ProductsScreen from './navigation/screens/ProductsScreen';
import ProfileScreen from './navigation/screens/ProfileScreen';

// Screen Names
const homeName = 'Home';
const routineName = 'Routine';
const journalName = 'Journal';
const productsName = 'Products';
const profileName = 'Profile';

const Tab = createBottomTabNavigator();

export default function MainContainer() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName={homeName}
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            const rn = route.name;

            if (rn === homeName) {
              iconName = focused ? 'home' : 'home-outline';
            } else if (rn === routineName) {
              iconName = focused ? 'calendar' : 'calendar-outline';
            } else if (rn === journalName) {
              iconName = focused ? 'book' : 'book-outline';
            } else if (rn === productsName) {
              iconName = focused ? 'bag' : 'bag-outline';
            } else if (rn === profileName) {
              iconName = focused ? 'person' : 'person-outline';
            }

            return (
              <Ionicons name={iconName} size={size} color={color} />
            );
          },
        })}
      >
        <Tab.Screen name={homeName} component={HomeScreen} />
        <Tab.Screen name={routineName} component={RoutineScreen} />
        <Tab.Screen name={journalName} component={JournalScreen} />
        <Tab.Screen name={productsName} component={ProductsScreen} />
        <Tab.Screen name={profileName} component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
