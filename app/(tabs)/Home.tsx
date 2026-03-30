import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import { SafeAreaView }
from "react-native-safe-area-context";

import { Ionicons }
from "@expo/vector-icons";

export default function Home({ navigation }: any) {

  return (

    <SafeAreaView style={styles.container}>

      

      <View style={styles.topBar}>

        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Signupscreen")
          }
          style={styles.loginIcon}
        >

          <Ionicons
            name="person-circle"
            size={26}
            color="#6a0dad"
          />

        </TouchableOpacity>

      </View>

      {/* Title */}

      <Text style={styles.title}>
        Welcome to our Decision Support System
      </Text>

      <Text style={styles.subtitle}>
        Smart insights for smarter businesses
      </Text>

      <Text style={styles.question}>
        What do you want to do today?
      </Text>

      {/* Buttons */}

      <View style={styles.buttonContainer}>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("Form")
          }
        >

          <Ionicons
            name="document-text-outline"
            size={24}
            color="white"
          />

          <Text style={styles.buttonText}>
            Business Insights
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("History")
          }
        >

          <Ionicons
            name="time-outline"
            size={24}
            color="white"
          />

          <Text style={styles.buttonText}>
            View History
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            navigation.navigate("Suggestions")
          }
        >

          <Ionicons
            name="cloud-upload-outline"
            size={24}
            color="white"
          />

          <Text style={styles.buttonText}>
            Upload Insight
          </Text>

        </TouchableOpacity>

      </View>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"white",
    alignItems:"center",
    padding:20
  },

  /* Top Right Icon */

  topBar:{
    width:"100%",
    alignItems:"flex-end"
  },

  loginIcon:{
    padding:6
  },

  title:{
    fontSize:24,
    fontWeight:"bold",
    color:"#6a0dad",
    textAlign:"center",
    marginTop:10
  },

  subtitle:{
    fontSize:16,
    color:"#6a0dad",
    marginTop:8,
    textAlign:"center"
  },

  question:{
    fontSize:18,
    fontWeight:"600",
    marginTop:30
  },

  buttonContainer:{
    marginTop:20,
    width:"100%"
  },

  button:{
    backgroundColor:"#6a0dad",
    padding:15,
    borderRadius:10,
    marginVertical:10,
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center"
  },

  buttonText:{
    color:"white",
    fontSize:16,
    marginLeft:8,
    fontWeight:"600"
  }

});