import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";

import MaterialIcons from "@expo/vector-icons/build/MaterialIcons";

export default function LoginScreen({ navigation }: any) {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword,
    setShowPassword] =
    useState(false);

  const onLogin =
  async () => {

    if (
      !email.trim() ||
      !password.trim()
    ) {

      Alert.alert(
        "Error",
        "Email and password are required."
      );

      return;
    }

    try {

      const raw =
        await AsyncStorage.getItem(
          "users"
        );

      const users =
        raw ? JSON.parse(raw) : [];

      const existing =
        users.find(
          (u: any) =>
            u.email === email
        );

      if (existing) {

        if (
          existing.password !== password
        ) {

          Alert.alert(
            "Error",
            "Incorrect password."
          );

          return;

        }

      } else {

        users.push({
          email,
          password
        });

        await AsyncStorage.setItem(
          "users",
          JSON.stringify(users)
        );

      }

      await AsyncStorage.setItem(
        "currentUser",
        email
      );

      navigation.replace("Home");

    } catch (e) {

      console.error(e);

      Alert.alert(
        "Error",
        "Could not sign in."
      );

    }

  };

  const onGuest =
  async () => {

    await AsyncStorage.setItem(
      "currentUser",
      "guest"
    );

    navigation.replace(
      "Home"
    );

  };

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Log in
      </Text>

      {/* EMAIL */}

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      {/* PASSWORD WITH TOGGLE */}

      <View style={styles.passwordContainer}>

        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
        />

        <TouchableOpacity
          onPress={() =>
            setShowPassword(
              !showPassword
            )
          }
        >

          <MaterialIcons
            name={
              showPassword
                ? "visibility"
                : "visibility-off"
            }
            size={24}
            color="#6200EE"
          />

        </TouchableOpacity>

      </View>

      {/* LOGIN BUTTON */}

      <TouchableOpacity
        style={styles.button}
        onPress={onLogin}
      >

        <Text style={styles.buttonText}>
          Login
        </Text>

      </TouchableOpacity>

      {/* GUEST BUTTON */}

      <TouchableOpacity
        style={[
          styles.button,
          styles.guestButton
        ]}
        onPress={onGuest}
      >

        <Text style={styles.buttonText}>
          Continue as Guest
        </Text>

      </TouchableOpacity>

    </View>

  );

}

const styles = StyleSheet.create({

container:{
  flex:1,
  justifyContent:"center",
  padding:20,
  backgroundColor:"#fff"
},

title:{
  fontSize:24,
  fontWeight:"bold",
  textAlign:"center",
  marginBottom:20
},

input:{
  borderWidth:1,
  borderColor:"#ccc",
  borderRadius:10,
  padding:12,
  marginBottom:12
},

passwordContainer:{
  flexDirection:"row",
  alignItems:"center",
  borderWidth:1,
  borderColor:"#ccc",
  borderRadius:10,
  paddingHorizontal:12,
  marginBottom:12
},

passwordInput:{
  flex:1,
  paddingVertical:12
},

button:{
  backgroundColor:"#6200EE",
  padding:14,
  borderRadius:10,
  alignItems:"center",
  marginBottom:10,
},

guestButton:{
  backgroundColor:"#777"
},

buttonText:{
  color:"#fff",
  fontWeight:"700"
}

});