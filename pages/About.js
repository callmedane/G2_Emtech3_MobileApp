import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function About({ onBack }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Us</Text>
      <Text style={styles.text}>
        Members:
        {'\n'}Ballesteros, Angelo
        {'\n'}Delloson, Angelo Dan Renz
        {'\n'}Gura, Cristine
        {'\n'}Layco, Dwayne Ybrik
        {'\n'}Roldan, John Era
        {'\n'}Sembrero, Christian Dane
        {'\n'}Verdejo, Cedric
      </Text>

      <Text style={[styles.text, { marginTop: 12 }]}>Instructor:{'\n'}Engr. Maria Rizette Sayo</Text>

      <TouchableOpacity style={styles.btn} onPress={onBack}>
        <Text style={styles.btnText}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', color: '#00ff88', marginBottom: 12 },
  text: { color: '#fff', fontSize: 14, textAlign: 'center' },
  btn: { marginTop: 20, backgroundColor: '#00ff88', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8 },
  btnText: { color: '#000', fontWeight: '700' }
});
