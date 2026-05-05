// src/navigation/DrawerNavigator.js
import React from 'react';
import 'react-native-gesture-handler';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import DetectorScreen from '../screens/DetectorScreen';
import HistoryScreen from '../screens/HistoryScreen';

const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: { backgroundColor: '#0f172a' },
        headerTintColor: '#fff',
        drawerStyle: { backgroundColor: '#0f172a' },
        drawerLabelStyle: { color: '#fff', fontSize: 16 },
        drawerActiveBackgroundColor: '#3b82f6',
        drawerActiveTintColor: '#fff',
      }}
    >
      <Drawer.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          title: "Home",
          drawerIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
        }}
      />
      <Drawer.Screen 
        name="Detector" 
        component={DetectorScreen}
        options={{
          title: "News Detector",
          drawerIcon: ({ color }) => <Ionicons name="search" size={24} color={color} />
        }}
      />
      <Drawer.Screen 
        name="History" 
        component={HistoryScreen}
        options={{
          title: "History",
          drawerIcon: ({ color }) => <Ionicons name="time" size={24} color={color} />
        }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;