import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Form({ navigation }: any) {
  const [businessName, setBusinessName] = useState("");
  const [sales, setSales] = useState("");
  const [expenses, setExpenses] = useState("");
  const [stock, setStock] = useState("");

  const submit = async () => {
    if (!businessName || !sales || !expenses || !stock) {
      Alert.alert("Error", "All fields are required!");
      return;
    }

    const entry = {
      businessName,
      sales: String(sales),
      expenses: String(expenses),
      stock: String(stock),
      timestamp: new Date().toISOString(),
    };

    const existing = await AsyncStorage.getItem("business_history");
    const data = existing ? JSON.parse(existing) : [];
    data.unshift(entry);
    await AsyncStorage.setItem("business_history", JSON.stringify(data));

    navigation.navigate("Predictions", { entry });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Enter Business Info</Text>
      <TextInput placeholder="Business Name" style={styles.input} value={businessName} onChangeText={setBusinessName} />
      <TextInput placeholder="Sales" style={styles.input} value={sales} keyboardType="numeric" onChangeText={setSales} />
      <TextInput placeholder="Expenses" style={styles.input} value={expenses} keyboardType="numeric" onChangeText={setExpenses} />
      <TextInput placeholder="Stock" style={styles.input} value={stock} keyboardType="numeric" onChangeText={setStock} />

      <TouchableOpacity style={styles.button} onPress={submit}>
        <Text style={styles.buttonText}>Predict</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F5F5", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#6a0dad", marginBottom: 20, textAlign: "center" },
  input: { backgroundColor: "#fff", borderRadius: 12, padding: 15, fontSize: 16, marginBottom: 15 },
  button: { backgroundColor: "#6a0dad", padding: 15, borderRadius: 12, alignItems: "center" },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});