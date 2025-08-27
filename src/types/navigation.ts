import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  // Add other screen types here as needed
};

export type AuthScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;
