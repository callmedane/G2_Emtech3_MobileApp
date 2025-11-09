import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function App() {
  const [inputA, setInputA] = useState("");
  const [inputB, setInputB] = useState("");
  const [gate, setGate] = useState("");
  const [result, setResult] = useState("");
  const [solution, setSolution] = useState("");
  const [menuVisible, setMenuVisible] = useState(false);

  // Compute logic gate result with validation
  const handleCompute = (type) => {
    if (inputA !== "0" && inputA !== "1") {
      alert("Input A must be 0 or 1!");
      return;
    }

    if (type !== "NOT" && (inputB !== "0" && inputB !== "1")) {
      alert("Input B must be 0 or 1!");
      return;
    }

    const a = inputA === "1";
    const b = inputB === "1";
    let res;
    let exp;

    switch (type) {
      case "AND":
        res = a && b;
        exp = `AND gate: Output is 1 only if both inputs are 1.\nFormula: A • B\nTruth Table: 
A B | Output
0 0 | 0
0 1 | 0
1 0 | 0
1 1 | 1`;
        break;
      case "OR":
        res = a || b;
        exp = `OR gate: Output is 1 if at least one input is 1.\nFormula: A + B\nTruth Table:
A B | Output
0 0 | 0
0 1 | 1
1 0 | 1
1 1 | 1`;
        break;
      case "XOR":
        res = a !== b;
        exp = `XOR gate: Output is 1 if inputs are different.\nFormula: A ⊕ B\nTruth Table:
A B | Output
0 0 | 0
0 1 | 1
1 0 | 1
1 1 | 0`;
        break;
      case "NAND":
        res = !(a && b);
        exp = `NAND gate: Inverse of AND. Output is 0 only if both are 1.\nFormula: ¬(A • B)`;
        break;
      case "NOR":
        res = !(a || b);
        exp = `NOR gate: Inverse of OR. Output is 1 only if both are 0.\nFormula: ¬(A + B)`;
        break;
      default:
        res = false;
        exp = "Unknown gate.";
    }

    setGate(type);
    setResult(res ? "1" : "0");
    setSolution(exp);
  };

  const handleReset = () => {
    setInputA("");
    setInputB("");
    setGate("");
    setResult("");
    setSolution("");
  };

  return (
    <LinearGradient
      colors={["#001a00", "#003300", "#00ff88"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.background}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.header}>GROUP 2</Text>
            <Text style={styles.subHeaderWhite}>LOGIC GATES SOLVER</Text>
            <Text style={styles.subHeaderWhite}>CPE 026-CPE41S3 - Emerging Technologies 3</Text>
            <Text style={styles.subHeaderWhite}> </Text>
          </View>
          <TouchableOpacity onPress={() => setMenuVisible(true)}>
            <Text style={styles.menuBtn}>☰</Text>
          </TouchableOpacity>
        </View>

        {/* MAIN CARD */}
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
            {["AND", "OR", "XOR", "NAND", "NOR"].map((type) => (
              <TouchableOpacity
                key={type}
                style={styles.button}
                onPress={() => handleCompute(type)}
              >
                <Text style={styles.buttonText}>{type}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.resultTitle}>Selected Gate: {gate || "-"}</Text>
          <Text style={styles.result}>Output: {result || "-"}</Text>

          <View style={styles.solutionBox}>
            <Text style={styles.solutionHeader}>🧩 How it Works</Text>
            <Text style={styles.solutionText}>
              {solution ||
                "Select a gate and enter 0 or 1 for Input A and B to see the output and explanation here."}
            </Text>
          </View>
        </View>

        {/* FOOTER */}
        <Text style={styles.footer}>© 2025 Group 2 | CPE Mobile App Project</Text>

        {/* MENU MODAL */}
        <Modal
          visible={menuVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setMenuVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>About Us</Text>
              <Text style={styles.modalText}>
                Members:
                {"\n"}Ballesteros, Angelo
                {"\n"}Delloson, Angelo Dan Renz
                {"\n"}Gura, Cristine
                {"\n"}Layco, Dwayne Ybrik
                {"\n"}Roldan, John Era
                {"\n"}Sembrero, Christian Dane
                {"\n"}Verdejo, Cedric
                {"\n\n"}Instructor:
                {"\n"}Engr. Maria Rizette Sayo
              </Text>
              <TouchableOpacity style={styles.modalButton} onPress={handleReset}>
                <Text style={styles.modalBtnText}>Reset Inputs</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setMenuVisible(false)}
              >
                <Text style={styles.modalBtnText}>Close Menu</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </ScrollView>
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
