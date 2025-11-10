import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Home from './pages/Home';
import History from './pages/History';
import About from './pages/About';

export default function App() {
  const [route, setRoute] = useState('login'); // 'login' | 'signup' | 'home' | 'history'
  const [user, setUser] = useState(null);

  useEffect(() => {
    // try to auto-login if a user exists
    const load = async () => {
      try {
        const raw = await AsyncStorage.getItem('user');
        if (raw) {
          const u = JSON.parse(raw);
          // ensure avatarUrl exists for older users; use a cute non-human illustration from DiceBear
          if (!u.avatarUrl) {
            const seed = u.email || Date.now().toString();
            u.avatarUrl = `https://api.dicebear.com/6.x/croodles/png?seed=${encodeURIComponent(seed)}&size=120`;
            await AsyncStorage.setItem('user', JSON.stringify(u));
          }
          setUser(u);
          setRoute('home');
        }
      } catch (err) {
        console.error('Failed to read user', err);
      }
    };
    load();
  }, []);

  const handleLogin = (u) => {
    setUser(u);
    setRoute('home');
  };

  const handleSignup = (u) => {
    setUser(u);
    setRoute('home');
  };

  const handleLogout = async () => {
    setUser(null);
    // keep the account stored; for a true logout you may want to clear user key
    setRoute('login');
  };

  return (
    <LinearGradient colors={["#001a00", "#003300", "#00ff88"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.background}>
      {route === 'login' && <Login onLogin={handleLogin} onSwitchToSignup={() => setRoute('signup')} />}
      {route === 'signup' && <Signup onSignup={handleSignup} onSwitchToLogin={() => setRoute('login')} />}
      {route === 'home' && (
        <Home
          user={user}
          onLogout={handleLogout}
          onShowHistory={() => setRoute('history')}
          onShowAbout={() => setRoute('about')}
        />
      )}
      {route === 'history' && <History onBack={() => setRoute('home')} user={user} />}
      {route === 'about' && <About onBack={() => setRoute('home')} />}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  headerRow: { flexDirection: "row", justifyContent: "space-between", width: "100%" },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 3,
    textShadowColor: "#000",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  subHeaderWhite: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 2,
    fontWeight: "600",
  },
  menuBtn: { fontSize: 28, color: "#00ff88", paddingHorizontal: 10 },
  card: {
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.85)",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  label: { color: "#fff", fontSize: 14, marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#00ff88",
    color: "#fff",
    borderRadius: 10,
    padding: 8,
    width: "60%",
    textAlign: "center",
    marginVertical: 5,
    fontWeight: "bold",
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  subHeader: { color: "#00ff88", fontSize: 16, marginTop: 15, marginBottom: 8 },
  gateContainer: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  button: {
    backgroundColor: "#00ff88",
    margin: 5,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    elevation: 3,
  },
  buttonText: { color: "#000", fontWeight: "bold" },
  resultTitle: { color: "#fff", marginTop: 20, fontSize: 14 },
  result: { color: "#00ff88", fontSize: 26, fontWeight: "bold", marginTop: 5 },
  solutionBox: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 15,
    padding: 15,
    marginTop: 15,
    width: "100%",
  },
  solutionHeader: { color: "#00ff88", fontWeight: "bold", marginBottom: 5 },
  solutionText: { color: "#fff", fontSize: 13, textAlign: "justify" },
  footer: { color: "#fff", marginTop: 20, fontSize: 12, textAlign: "center" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#0b0c10",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00ff88",
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: "#00ff88", marginBottom: 15 },
  modalText: { color: "#fff", fontSize: 14, marginBottom: 15, textAlign: "center" },
  modalButton: {
    backgroundColor: "#00ff88",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginVertical: 5,
    width: "100%",
    alignItems: "center",
  },
  modalBtnText: { color: "#000", fontWeight: "bold", fontSize: 16 },
});
