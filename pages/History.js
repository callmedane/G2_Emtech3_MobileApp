import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function History({ user, onBack }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const historyKey = `history_${user.email}`;
      const historyData = await AsyncStorage.getItem(historyKey);
      const data = historyData ? JSON.parse(historyData) : [];
      setHistory(data);
    } catch (err) {
      console.error('Error fetching history:', err);
      Alert.alert('Error', 'Could not load history.');
    }
  };

  const clearHistory = async () => {
    try {
      const historyKey = `history_${user.email}`;
      await AsyncStorage.setItem(historyKey, JSON.stringify([]));
      setHistory([]);
      Alert.alert('Success', 'History cleared.');
    } catch (err) {
      console.error('Error clearing history:', err);
      Alert.alert('Error', 'Could not clear history.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>History</Text>
      {history.length === 0 ? (
        <Text style={styles.noHistory}>No history available.</Text>
      ) : (
        history.map((item, index) => (
          <View key={index} style={styles.historyItem}>
            <Text style={styles.when}>{item.when}</Text>
            <Text style={styles.summary}>{item.summary}</Text>
          </View>
        ))
      )}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={clearHistory}>
          <Text style={styles.buttonText}>Clear History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onBack}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00ff88',
    marginBottom: 20,
    marginTop: 50,
  },
  noHistory: {
    color: '#fff',
    fontSize: 16,
  },
  historyItem: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 10,
    padding: 15,
    marginVertical: 5,
    width: '100%',
  },
  when: {
    color: '#00ff88',
    fontSize: 14,
    fontWeight: 'bold',
  },
  summary: {
    color: '#fff',
    fontSize: 16,
    marginTop: 5,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
  },
  button: {
    backgroundColor: '#00ff88',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
  },
});
