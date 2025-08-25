import React from 'react';
import { View, Text, Button, StyleSheet, TextInput } from 'react-native';
import { useAppDispatch } from '../../redux/store';
import { login } from '../../redux/slices/authSlice';

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const [email, setEmail] = React.useState('user@example.com');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <Button title="Login (stub)" onPress={() => dispatch(login({ email }))} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { fontSize: 24, marginBottom: 16 },
  input: { width: '100%', borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 12 },
});
