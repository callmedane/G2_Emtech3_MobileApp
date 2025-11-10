import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Image,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function Home({ user, onLogout, onShowHistory, onShowAbout }) {
  const [inputA, setInputA] = useState('');
  const [inputB, setInputB] = useState('');
  const [gate, setGate] = useState('');
  const [result, setResult] = useState('');
  const [solution, setSolution] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);

  const appendHistory = async (entry) => {
    try {
      const historyKey = `history_${user.email}`;
      const historyData = await AsyncStorage.getItem(historyKey);
      const history = historyData ? JSON.parse(historyData) : [];
      history.push(entry);
      await AsyncStorage.setItem(historyKey, JSON.stringify(history));
    } catch (err) {
      console.error('Failed to save history', err);
    }
  };

  const handleCompute = (type) => {
    if (inputA !== '0' && inputA !== '1') {
      alert('Input A must be 0 or 1!');
      return;
    }

    if (type !== 'NOT' && inputB !== '0' && inputB !== '1') {
      alert('Input B must be 0 or 1!');
      return;
    }

    const a = inputA === '1';
    const b = inputB === '1';
    let res;
    let exp;

    let table = [];
    switch (type) {
      case 'AND':
        res = a && b;
        table = [
          [0, 0, 0],
          [0, 1, 0],
          [1, 0, 0],
          [1, 1, 1],
        ];
        break;
      case 'OR':
        res = a || b;
        table = [
          [0, 0, 0],
          [0, 1, 1],
          [1, 0, 1],
          [1, 1, 1],
        ];
        break;
      case 'XOR':
        res = a !== b;
        table = [
          [0, 0, 0],
          [0, 1, 1],
          [1, 0, 1],
          [1, 1, 0],
        ];
        break;
      case 'NAND':
        res = !(a && b);
        table = [
          [0, 0, 1],
          [0, 1, 1],
          [1, 0, 1],
          [1, 1, 0],
        ];
        break;
      case 'NOR':
        res = !(a || b);
        table = [
          [0, 0, 1],
          [0, 1, 0],
          [1, 0, 0],
          [1, 1, 0],
        ];
        break;
      default:
        res = false;
        table = [];
    }

    const out = res ? '1' : '0';
    setGate(type);
    setResult(out);
    setSolution({ gate: type, table });

    appendHistory({
      when: new Date().toLocaleString(),
      summary: `${type}: A=${inputA} B=${inputB} => ${out}`,
    });
  };

  const handleReset = () => {
    setInputA('');
    setInputB('');
    setGate('');
    setResult('');
    setSolution('');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleSection}>
          <Image
            source={require('../assets/LogiKit Logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        
        <View style={styles.profileRow}>
          <View style={styles.profileInfo}>
            <Image 
              source={{ uri: user?.avatarUrl || `https://api.dicebear.com/6.x/croodles/png?seed=${encodeURIComponent(user?.email||Date.now().toString())}` }} 
              style={styles.avatar} 
            />
            <Text style={styles.userName}>{user?.name || user?.email}</Text>
          </View>
          
          <View style={styles.actionButtons}>
            <TouchableOpacity style={styles.historyBtn} onPress={() => onShowHistory()}>
              <Text style={styles.historyText}>History</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.menuButton}>
              <Text style={styles.menuIcon}>☰</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Input A:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          maxLength={1}
          value={inputA}
          onChangeText={setInputA}
          placeholder="0 or 1"
          placeholderTextColor="#ccc"
        />

        <Text style={styles.label}>Input B:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          maxLength={1}
          value={inputB}
          onChangeText={setInputB}
          placeholder="0 or 1"
          placeholderTextColor="#ccc"
        />

        <Text style={styles.subHeader}>Choose Logic Gate:</Text>
        <View style={styles.gateContainer}>
          {['AND', 'OR', 'XOR', 'NAND', 'NOR'].map((type) => (
            <TouchableOpacity key={type} style={styles.button} onPress={() => handleCompute(type)}>
              <Text style={styles.buttonText}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.resultTitle}>Selected Gate: {gate || '-'}</Text>
        <Text style={styles.result}>Output: {result || '-'}</Text>

        <View style={styles.solutionBox}>
          <Text style={styles.solutionHeader}>🧩 How it Works</Text>
          {solution ? (
            <>
              <Text style={styles.solutionText}>
                {solution.gate === 'AND' && 'AND gate: Output is 1 only if both inputs are 1.\nFormula: A • B'}
                {solution.gate === 'OR' && 'OR gate: Output is 1 if at least one input is 1.\nFormula: A + B'}
                {solution.gate === 'XOR' && 'XOR gate: Output is 1 if inputs are different.\nFormula: A ⊕ B'}
                {solution.gate === 'NAND' && 'NAND gate: Inverse of AND. Output is 0 only if both are 1.\nFormula: ¬(A • B)'}
                {solution.gate === 'NOR' && 'NOR gate: Inverse of OR. Output is 1 only if both are 0.\nFormula: ¬(A + B)'}
              </Text>
              <Text style={styles.tableHeader}>Truth Table:</Text>
              <View style={styles.tableContainer}>
                <View style={styles.tableRowHeader}>
                  <Text style={styles.tableHeaderCell}>A</Text>
                  <Text style={styles.tableHeaderCell}>B</Text>
                  <Text style={styles.tableHeaderCell}>Output</Text>
                </View>
                {solution.table.map((row, index) => (
                  <View key={index} style={styles.tableRow}>
                    <Text style={styles.tableCell}>{row[0]}</Text>
                    <Text style={styles.tableCell}>{row[1]}</Text>
                    <Text style={styles.tableCell}>{row[2]}</Text>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.solutionText}>Select a gate and enter 0 or 1 for Input A and B to see the output and explanation here.</Text>
          )}
        </View>
      </View>

      <Text style={styles.footer}>© 2025 Group 2 | CPE Mobile App Project</Text>

      <Modal visible={menuVisible} transparent animationType="fade" onRequestClose={() => setMenuVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Menu</Text>
              <TouchableOpacity style={styles.modalButton} onPress={handleReset}>
                <Text style={styles.modalBtnText}>Reset Inputs</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButton} onPress={() => { setMenuVisible(false); onShowAbout && onShowAbout(); }}>
                <Text style={styles.modalBtnText}>About Us</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButton} onPress={() => { setMenuVisible(false); onLogout(); }}>
                <Text style={styles.modalBtnText}>Log out</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.modalButton} onPress={() => setMenuVisible(false)}>
                <Text style={styles.modalBtnText}>Close</Text>
              </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  header: {
    width: '100%',
    marginBottom: 10,
  },
  titleSection: {
    alignItems: 'center',
    marginBottom: 2,
    marginTop: 25,
    paddingVertical: 10,
  },
  logo: {
    width: Dimensions.get('window').width * 0.7,
    height: 120,
    marginBottom: 10,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 12,
    padding: 10,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: { 
    width: 48, 
    height: 48, 
    borderRadius: 24,
    borderWidth: 2, 
    borderColor: '#00ff88', 
    backgroundColor: '#ddd',
  },
  userName: { 
    color: '#fff', 
    fontSize: 14,
    fontWeight: '500',
  },
  menuButton: { 
    width: 40, 
    height: 40, 
    borderRadius: 20,
    backgroundColor: 'rgba(0,255,136,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: { 
    fontSize: 24, 
    color: '#00ff88',
  },
  historyBtn: { 
    backgroundColor: 'rgba(0,255,136,0.12)', 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 8,
  },
  historyText: { 
    color: '#00ff88', 
    fontWeight: '600',
  },
  header: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 3,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subHeaderWhite: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 2,
    fontWeight: '600',
  },
  menuBtn: { fontSize: 16, color: '#00ff88', paddingHorizontal: 10 },
  card: {
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.85)',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  label: { color: '#fff', fontSize: 14, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#00ff88',
    color: '#fff',
    borderRadius: 10,
    padding: 8,
    width: '60%',
    textAlign: 'center',
    marginVertical: 5,
    fontWeight: 'bold',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  subHeader: { color: '#00ff88', fontSize: 16, marginTop: 15, marginBottom: 8 },
  gateContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  button: {
    backgroundColor: '#00ff88',
    margin: 5,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: { color: '#000', fontWeight: 'bold' },
  resultTitle: { color: '#fff', marginTop: 20, fontSize: 14 },
  result: { color: '#00ff88', fontSize: 26, fontWeight: 'bold', marginTop: 5 },
  solutionBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 15,
    padding: 15,
    marginTop: 15,
    width: '100%',
  },
  solutionHeader: { color: '#00ff88', fontWeight: 'bold', marginBottom: 5 },
  solutionText: { color: '#fff', fontSize: 13, textAlign: 'justify' },
  tableHeader: { color: '#00ff88', fontSize: 14, fontWeight: 'bold', marginTop: 10, marginBottom: 5 },
  tableContainer: {
    borderWidth: 1,
    borderColor: '#00ff88',
    borderRadius: 8,
    marginTop: 10,
    width: '100%',
  },
  tableRowHeader: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,255,136,0.2)',
  },
  tableHeaderCell: {
    flex: 1,
    paddingVertical: 6,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#00ff88',
  },
  tableRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#00ff88',
  },
  tableCell: {
    flex: 1,
    paddingVertical: 6,
    textAlign: 'center',
    color: '#fff',
  },
  footer: { color: '#000', marginTop: 20, fontSize: 12, textAlign: 'center' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#0b0c10',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00ff88',
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#00ff88', marginBottom: 15 },
  modalButton: {
    backgroundColor: '#00ff88',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginVertical: 5,
    width: '100%',
    alignItems: 'center',
  },
  modalBtnText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});
