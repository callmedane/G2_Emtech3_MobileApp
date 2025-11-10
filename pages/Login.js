import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Login({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Missing', 'Please enter your email and password.');
      return;
    }

    try {
      // Retrieve users from AsyncStorage
      const usersData = await AsyncStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];

      // Find user with matching email and password
      const user = users.find(u => u.email === email && u.password === password);

      if (!user) {
        Alert.alert('Error', 'Invalid credentials');
        return;
      }

      // Set current user
      await AsyncStorage.setItem('user', JSON.stringify(user));
      onLogin(user);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not log in.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#aaa" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#aaa" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity style={styles.button} onPress={handleLogin}><Text style={styles.buttonText}>Log in</Text></TouchableOpacity>
      <TouchableOpacity onPress={onSwitchToSignup}><Text style={styles.linkText}>Don't have an account? Sign up</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#00ff88', marginBottom: 20 },
  input: { width: '90%', borderWidth: 1, borderColor: '#00ff88', borderRadius: 8, padding: 10, color: '#fff', marginTop: 8, backgroundColor: 'rgba(255,255,255,0.06)' },
  button: { marginTop: 16, backgroundColor: '#00ff88', paddingVertical: 12, paddingHorizontal: 40, borderRadius: 10 },
  buttonText: { fontWeight: 'bold', textAlign: 'center' },
  linkText: { color: '#fff', textDecorationLine: 'underline', marginTop: 12 },
});
