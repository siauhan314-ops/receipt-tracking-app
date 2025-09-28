import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from '../screens/HomeScreen';
import InnerPageTemplate from '../screens/InnerPageTemplate';

export type RootStackParamList = {
  Home: undefined;
  InnerPage: { title: string };
};

const Stack = createStackNavigator<RootStackParamList>();

interface AppNavigatorProps {}

const AppNavigator: React.FC<AppNavigatorProps> = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#4A90E2',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ title: 'Receipt Tracker' }}
          />
          <Stack.Screen
            name="InnerPage"
            component={InnerPageTemplate}
            options={({ route }) => ({ title: route.params.title })}
          />
        </Stack.Navigator>
        <StatusBar style="light" />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default AppNavigator;