import 'react-native-gesture-handler';
import React, { useContext } from 'react';
import { useColorScheme } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from 'styled-components/native';
import { Ionicons } from '@expo/vector-icons'; 

import { GameProvider, GameContext } from './src/context/GameContext';
import { lightTheme, darkTheme } from './src/theme/themes';
import MainScreen from './src/screens/MainScreen';
import ChallengesScreen from './src/screens/ChallengesScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Tab = createBottomTabNavigator();

function Navigation() {
  const { themeMode } = useContext(GameContext);
  const systemColorScheme = useColorScheme();
  
  const activeTheme = themeMode === 'system' 
    ? (systemColorScheme === 'dark' ? darkTheme : lightTheme)
    : (themeMode === 'dark' ? darkTheme : lightTheme);

  return (
    <ThemeProvider theme={activeTheme}>
      <NavigationContainer>
        <Tab.Navigator screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: { backgroundColor: activeTheme.cardBg, borderTopColor: activeTheme.border },
          tabBarActiveTintColor: activeTheme.score,
          tabBarInactiveTintColor: activeTheme.text,
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Main') iconName = 'finger-print';
            else if (route.name === 'Challenges') iconName = 'trophy';
            else if (route.name === 'Settings') iconName = 'settings';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}>
          <Tab.Screen name="Main" component={MainScreen} options={{ tabBarLabel: 'Клікер' }} />
          <Tab.Screen name="Challenges" component={ChallengesScreen} options={{ tabBarLabel: 'Завдання' }} />
          <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarLabel: 'Налаштування' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <GameProvider>
        <Navigation />
      </GameProvider>
    </GestureHandlerRootView>
  );
}