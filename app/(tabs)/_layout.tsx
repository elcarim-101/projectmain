import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { MaterialIcons } from "@expo/vector-icons";


import Home from "./Home";
import Form from "./Form";
import History from "./History";
import Predictions from "./Prediction";
import Suggestions from "./Suggestions";
import Signupscreen from "./Signupscreen";
import Loginscreen from "./Loginscreen";



const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#6200EE",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 5,
          backgroundColor: "#fff",
          borderTopWidth: 0,
          elevation: 10,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: any;
          if (route.name === "Home") iconName = "home";
          else if (route.name === "Insights") iconName = "insights";
          else if (route.name === "History") iconName = "history";
          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Insights" component={Form} />
      <Tab.Screen name="History" component={History} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
         <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Tabs" component={Tabs} />
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Form" component={Form} />
            <Stack.Screen name="Loginscreen" component={ Loginscreen} />
            <Stack.Screen name="History" component={History} />
            <Stack.Screen name="Predictions" component={Predictions} />
            <Stack.Screen name="Suggestions" component={Suggestions} />
            <Stack.Screen name="Signupscreen" component={Signupscreen} />
          
        </Stack.Navigator>

    </SafeAreaProvider>
  );
}



