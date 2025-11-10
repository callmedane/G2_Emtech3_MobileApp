import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Signup({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async () => {
    if (!email || !password) {
      Alert.alert('Missing', 'Please enter an email and password');
      return;
    }

    try {
      // Retrieve existing users
      const usersData = await AsyncStorage.getItem('users');
      const users = usersData ? JSON.parse(usersData) : [];

      // Check if email already exists
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        Alert.alert('Error', 'Email already registered.');
        return;
      }

      // Generate avatar URL
      const seed = email ? email : Date.now().toString();
      const avatarUrl = `https://api.dicebear.com/6.x/croodles/png?seed=${encodeURIComponent(seed)}&size=120`;

      const user = { name, email, password, avatarUrl };

      // Add to users array
      users.push(user);
      await AsyncStorage.setItem('users', JSON.stringify(users));

      // Set current user
      await AsyncStorage.setItem('user', JSON.stringify(user));
      onSignup(user);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not save account.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        style={styles.input}
        placeholder="Name (optional)"
        placeholderTextColor="#aaa"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#aaa"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onSwitchToLogin} style={{ marginTop: 12 }}>
        <Text style={styles.linkText}>Already have an account? Log in</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#00ff88' },
  input: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#00ff88',
    borderRadius: 8,
    padding: 10,
    color: '#fff',
    marginTop: 8,
    backgroundColor: 'rgba(255,255,255,0.06)'
  },
  button: {
    marginTop: 16,
    backgroundColor: '#00ff88',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: { fontWeight: 'bold' },
  linkText: { color: '#fff', textDecorationLine: 'underline' }
});
