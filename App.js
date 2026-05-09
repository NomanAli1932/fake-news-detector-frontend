import 'react-native-gesture-handler';

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './src/screens/HomeScreen';
import DetectorScreen from './src/screens/DetectorScreen';
import HistoryScreen from './src/screens/HistoryScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#0f172a" />

      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName = 'home';

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Detector') {
              iconName = focused ? 'search' : 'search-outline';
            } else if (route.name === 'History') {
              iconName = focused ? 'time' : 'time-outline';
            }

            return (
              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },

          tabBarActiveTintColor: '#3b82f6',
          tabBarInactiveTintColor: 'gray',

          tabBarStyle: {
            height: 60,
            paddingBottom: 8
          },

          headerStyle: {
            backgroundColor: '#0f172a'
          },

          headerTintColor: '#fff',

          headerTitleStyle: {
            fontWeight: 'bold'
          }
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
        />

        <Tab.Screen
          name="Detector"
          component={DetectorScreen}
          options={{ title: 'News Detector' }}
        />

        <Tab.Screen
          name="History"
          component={HistoryScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}