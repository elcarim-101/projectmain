import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";
import * as Animatable from "react-native-animatable";
import { SafeAreaView } from "react-native-safe-area-context";

import * as DocumentPicker from "expo-document-picker";

export default function SuggestionsScreen({ navigation }: any) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [pdf, setPdf] = useState<any>(null);

  // Pick PDF
  const pickPDF = async () => {

    try {

      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setPdf(result.assets[0]);
      }

    } catch (error) {
      Alert.alert("Error", "Could not select PDF.");
    }

  };

  // Save Suggestion
  const handleSubmit = async () => {

    if (!title || !description) {
      Alert.alert("Error", "Please fill in both fields.");
      return;
    }

    const newEntry = {
      id: Date.now().toString(),
      title,
      description,
      pdfName: pdf ? pdf.name : null,
      pdfUri: pdf ? pdf.uri : null,
      timestamp: new Date().toISOString(),
    };

    try {

      const raw = await AsyncStorage.getItem("suggestions");
      const data = raw ? JSON.parse(raw) : [];

      await AsyncStorage.setItem(
        "suggestions",
        JSON.stringify([newEntry, ...data])
      );

      setTitle("");
      setDescription("");
      setPdf(null);

      setSubmitted(true);

      setTimeout(() => setSubmitted(false), 2000);

    } catch (e) {

      Alert.alert("Error", "Could not save suggestion.");

    }

  };

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView contentContainerStyle={styles.scroll}>

        <Text style={styles.title}>
          Submit a Suggestion
        </Text>

        <Text style={styles.subtitle}>
          Share your insight with the system
        </Text>

        {/* Title */}

        <View style={styles.inputGroup}>

          <MaterialIcons
            name="title"
            size={24}
            color="#6a0dad"
          />

          <TextInput
            style={styles.input}
            placeholder="Business title"
            value={title}
            onChangeText={setTitle}
          />

        </View>

        {/* Description */}

        <View style={styles.inputGroup}>

          <MaterialIcons
            name="description"
            size={24}
            color="#6a0dad"
          />

          <TextInput
            style={[styles.input, { height: 100 }]}
            placeholder="Describe your suggestion"
            value={description}
            onChangeText={setDescription}
            multiline
          />

        </View>

        {/* Upload PDF */}

        <TouchableOpacity
          style={styles.button}
          onPress={pickPDF}
        >

          <MaterialIcons
            name="picture-as-pdf"
            size={24}
            color="white"
          />

          <Text style={styles.buttonText}>
            Upload PDF
          </Text>

        </TouchableOpacity>

        {/* Show File */}

        {pdf && (

          <Text style={styles.fileName}>
            Selected: {pdf.name}
          </Text>

        )}

        {/* Submit */}

        <Animatable.View animation="bounceIn">

          <TouchableOpacity
            style={styles.button}
            onPress={handleSubmit}
          >

            <MaterialIcons
              name="send"
              size={24}
              color="white"
            />

            <Text style={styles.buttonText}>
              Submit
            </Text>

          </TouchableOpacity>

        </Animatable.View>

        {/* Success */}

        {submitted && (

          <Animatable.View
            animation="fadeInDown"
            style={styles.successBox}
          >

            <MaterialIcons
              name="check-circle"
              size={24}
              color="#4CAF50"
            />

            <Text style={styles.successText}>
              Suggestion Saved!
            </Text>

          </Animatable.View>

        )}

      </ScrollView>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: { flex: 1, backgroundColor: "#fff" },

  scroll: { padding: 20 },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#6a0dad",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
    textAlign: "center",
  },

  inputGroup: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  input: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 10,
  },

  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#6a0dad",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "600",
    marginLeft: 8,
  },

  fileName: {
    textAlign: "center",
    marginTop: 10,
    color: "#555",
  },

  successBox: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },

  successText: {
    marginLeft: 8,
    color: "#4CAF50",
  },

});