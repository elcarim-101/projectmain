import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { validateEmail, registerUser } from "./auth";

interface Props {
  navigation: any;
}

const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [secure, setSecure] = useState<boolean>(true);

  const handleSignup = async (): Promise<void> => {
    if (!name || !email || !password) {
      Alert.alert("Error", "All fields required");
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert("Error", "Invalid Email");
      return;
    }

    // This calls your backend/logic and effectively ends 'Guest' status
    const result = await registerUser(name, email, password);

    if (result === "EmailExists") {
      Alert.alert("Error", "Email already exists");
      return;
    }

    Alert.alert("Success", "Account Created");
    
    // Redirect to Login so they can sign in with their new credentials
    navigation.replace("Home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      {/* Name Input */}
      <View style={styles.inputBox}>
        <Icon name="person" size={22} color="#7b2ff7" />
        <TextInput
          placeholder="Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
      </View>

      {/* Email Input */}
      <View style={styles.inputBox}>
        <Icon name="email" size={22} color="#7b2ff7" />
        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputBox}>
        <Icon name="lock" size={22} color="#7b2ff7" />
        <TextInput
          placeholder="Password"
          secureTextEntry={secure}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setSecure(!secure)}>
          <Icon
            name={secure ? "visibility-off" : "visibility"}
            size={22}
            color="#7b2ff7"
          />
        </TouchableOpacity>
      </View>

      {/* FIXED: The Button now calls handleSignup */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleSignup}
      >
        <Text style={styles.btnText}>CREATE ACCOUNT</Text>
      </TouchableOpacity>

      {/* Back to Login */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Loginscreen")}
      >
        <Text style={styles.link}>
          Already have an account?
          <Text style={styles.loginText}> Login</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 25,
    justifyContent: "center"
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#7b2ff7",
    alignSelf: "center",
    marginBottom: 30
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 30,
    paddingHorizontal: 15,
    marginBottom: 15
  },
  input: {
    flex: 1,
    padding: 12,
    marginLeft: 8
  },
  button: {
    backgroundColor: "#7b2ff7",
    padding: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold"
  },
  link: {
    marginTop: 20,
    textAlign: "center"
  },
  loginText: {
    color: "#7b2ff7",
    fontWeight: "bold"
  }
});