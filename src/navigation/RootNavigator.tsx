import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/Auth/LoginScreen';
import SignupScreen from '../screens/Auth/SignupScreen';
import TaskListScreen from '../screens/Tasks/TaskListScreen';
import { useAppSelector } from '../redux/store';

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Tasks: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const isAuthenticated = useAppSelector(s => s.auth.isAuthenticated);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {isAuthenticated ? (
          <Stack.Screen name="Tasks" component={TaskListScreen} options={{ headerTitle: 'Your Tasks' }} />
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerTitle: 'Welcome' }} />
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
