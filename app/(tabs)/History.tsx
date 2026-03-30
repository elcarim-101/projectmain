import React, { useEffect, useState } from "react";

import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
  TextInput,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import { MaterialIcons } from "@expo/vector-icons";

import * as Animatable from "react-native-animatable";

import { SafeAreaView } from "react-native-safe-area-context";

interface BusinessEntry {
  id: string;
  sales: number;
  expenses: number;
  stock: number;
  timestamp: string;
}

type FilterType =
  | "all"
  | "lowStock"
  | "highRisk";

export default function HistoryScreen(
  { navigation }: any
) {

  const [history,
    setHistory] =
    useState<BusinessEntry[]>([]);

  const [filter,
    setFilter] =
    useState<FilterType>("all");

  const [unlocked,
    setUnlocked] =
    useState(false);

  const [password,
    setPassword] =
    useState("");

  const [showPassword,
    setShowPassword] =
    useState(false);

  const [isGuest,
    setIsGuest] =
    useState(false);

  useEffect(() => {

    const unsubscribe =
      navigation.addListener(
        "focus",
        () => {

          checkUserMode();

          if (unlocked) {
            fetchHistory();
          }

        }
      );

    return unsubscribe;

  }, [navigation, unlocked]);

  // Check guest or user

  const checkUserMode =
  async () => {

    const currentUser =
      await AsyncStorage.getItem(
        "currentUser"
      );

    if (currentUser === "guest") {

      setIsGuest(true);

      Alert.alert(
        "Guest Mode",
        "History is not available in guest mode."
      );

    }

  };

  

  const unlockHistory =
  async () => {

    try {

      const email =
        await AsyncStorage.getItem(
          "currentUser"
        );

      const raw =
        await AsyncStorage.getItem(
          "users"
        );

      const users =
        raw ? JSON.parse(raw) : [];

      const user =
        users.find(
          (u: any) =>
            u.email === email
        );

      if (
        user &&
        user.password === password
      ) {

        setUnlocked(true);

        fetchHistory();

      } else {

        Alert.alert(
          "Incorrect Password"
        );

      }

    } catch (e) {

      console.log(
        "Unlock failed:",
        e
      );

    }

  };

  

  const fetchHistory =
  async () => {

    try {

      const email =
        await AsyncStorage.getItem(
          "currentUser"
        );

      if (!email) return;

      const raw =
        await AsyncStorage.getItem(
          `history_${email}`
        );

      const data:
        BusinessEntry[] =
        raw ? JSON.parse(raw) : [];

      setHistory(data);

    } catch (e) {

      console.error(
        "Failed to load history:",
        e
      );

    }

  };

  // Clear history

  const clearHistory =
  () => {

    Alert.alert(
      "Confirm",
      "Are you sure you want to clear all history?",
      [
        {
          text:"Cancel",
          style:"cancel"
        },
        {
          text:"Clear",
          style:"destructive",

          onPress:
          async () => {

            try {

              const email =
                await AsyncStorage.getItem(
                  "currentUser"
                );

              if (!email) return;

              await AsyncStorage.removeItem(
                `history_${email}`
              );

              setHistory([]);

            } catch (e) {

              console.error(
                "Failed to clear history:",
                e
              );

            }

          }
        }
      ]
    );

  };

  // Filters

  const filteredData =
  history.filter((item) => {

    if (filter === "lowStock")
      return item.stock < 50;

    if (filter === "highRisk")

      return (
        item.sales -
          item.expenses <
          0 ||

        (item.stock > 1000 &&
          item.sales < 500000)
      );

    return true;

  });

  

  const formatTimestamp =
  (ts: string) => {

    try {

      const date =
        new Date(ts);

      return date.toLocaleString();

    } catch {

      return ts;

    }

  };

  

  const getIcon =
  (entry: BusinessEntry) => {

    const profit =
      entry.sales -
      entry.expenses;

    if (profit < 0)

      return (
        <MaterialIcons
          name="error"
          size={28}
          color="#FF3B30"
        />
      );

    if (
      profit < 100000
    )

      return (
        <MaterialIcons
          name="warning"
          size={28}
          color="#FF9500"
        />
      );

    if (profit >= 100000)

      return (
        <MaterialIcons
          name="check-circle"
          size={28}
          color="#4CAF50"
        />
      );

    return (
      <MaterialIcons
        name="info"
        size={28}
        color="#999"
      />
    );

  };

  // Guest restriction

  if (isGuest) {

    return (

      <SafeAreaView
        style={styles.container}
      >

        <View
          style={{
            flex:1,
            justifyContent:"center",
            alignItems:"center"
          }}
        >

          <MaterialIcons
            name="lock"
            size={50}
            color="#6200EE"
          />

          <Text
            style={{
              marginTop:10,
              fontSize:16
            }}
          >

            History unavailable in Guest Mode

          </Text>

        </View>

      </SafeAreaView>

    );

  }

  // Locked screen

  if (!unlocked) {

    return (

      <SafeAreaView
        style={styles.container}
      >

        <View
          style={{
            flex:1,
            justifyContent:"center",
            padding:20
          }}
        >

          <Text
            style={styles.title}
          >

            Enter Password to View History

          </Text>

          {/* PASSWORD FIELD */}

          <View
            style={{
              flexDirection:"row",
              alignItems:"center",
              borderWidth:1,
              borderColor:"#ccc",
              borderRadius:10,
              paddingHorizontal:10,
              marginVertical:15
            }}
          >

            <TextInput
              secureTextEntry={!showPassword}
              placeholder="Password"
              style={{
                flex:1,
                paddingVertical:12
              }}
              value={password}
              onChangeText={
                setPassword
              }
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

          <TouchableOpacity
            style={styles.clearButton}
            onPress={unlockHistory}
          >

            <Text
              style={styles.clearText}
            >

              Unlock

            </Text>

          </TouchableOpacity>

        </View>

      </SafeAreaView>

    );

  }

  return (

    <SafeAreaView
      style={styles.container}
    >

      <ScrollView
        contentContainerStyle={
          styles.scroll
        }
      >

        <Text style={styles.title}>
          Business History
        </Text>

        <Text style={styles.subtitle}>
          Past insights and suggestions
        </Text>

        {/* Filters */}

        <View style={styles.filterBar}>

          {(
            [
              "all",
              "lowStock",
              "highRisk"
            ] as FilterType[]
          ).map((f) => (

            <TouchableOpacity
              key={f}
              style={[
                styles.filterPill,
                filter === f &&
                  styles.activePill
              ]}
              onPress={() =>
                setFilter(f)
              }
            >

              <Text
                style={[
                  styles.filterText,
                  filter === f &&
                    styles.activeText
                ]}
              >

                {f === "all"
                  ? "All"
                  : f === "lowStock"
                  ? "Low Stock"
                  : "High Risk"}

              </Text>

            </TouchableOpacity>

          ))}

        </View>

        {/* Clear Button */}

        <TouchableOpacity
          style={styles.clearButton}
          onPress={clearHistory}
        >

          <MaterialIcons
            name="delete"
            size={20}
            color="white"
          />

          <Text style={styles.clearText}>
            Clear All History
          </Text>

        </TouchableOpacity>

        {/* Entries */}

        {filteredData.length === 0 ? (

          <Text style={styles.noHistory}>
            No entries match this filter.
          </Text>

        ) : (

          filteredData.map(
            (entry, i) => (

              <Animatable.View
                key={entry.id}
                animation="fadeInUp"
                delay={i * 100}
                style={styles.card}
              >

                <View
                  style={styles.cardHeader}
                >

                  {getIcon(entry)}

                  <Text
                    style={
                      styles.cardTimestamp
                    }
                  >

                    {formatTimestamp(
                      entry.timestamp
                    )}

                  </Text>

                </View>

                <Text style={styles.cardLabel}>
                  Sales: {entry.sales} FCFA
                </Text>

                <Text style={styles.cardLabel}>
                  Expenses: {entry.expenses} FCFA
                </Text>

                <Text
                  style={[
                    styles.cardLabel,
                    entry.stock < 50
                      ? { color:"#FF3B30" }
                      : null
                  ]}
                >
                  Stock: {entry.stock} units
                </Text>

              </Animatable.View>

            )
          )

        )}

        <MaterialIcons.Button
          name="arrow-back"
          backgroundColor="#6200EE"
          onPress={() =>
            navigation.goBack()
          }
        >
          Back
        </MaterialIcons.Button>

      </ScrollView>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

container:{ flex:1, backgroundColor:"#fff" },

scroll:{ padding:20, paddingBottom:40 },

title:{ fontSize:26, fontWeight:"bold", color:"#6200EE", marginBottom:4, textAlign:"center" },

subtitle:{ fontSize:14, color:"#555", marginBottom:16, textAlign:"center" },

filterBar:{ flexDirection:"row", justifyContent:"space-between", marginBottom:15 },

filterPill:{ paddingVertical:8, paddingHorizontal:15, borderRadius:20, backgroundColor:"#E0E0E0" },

activePill:{ backgroundColor:"#6200EE" },

filterText:{ fontSize:12, fontWeight:"700", color:"#666" },

activeText:{ color:"#FFF" },

clearButton:{ flexDirection:"row", alignItems:"center", backgroundColor:"#FF3B30", padding:10, borderRadius:10, marginBottom:15, justifyContent:"center" },

clearText:{ color:"white", fontWeight:"600", marginLeft:6 },

card:{ backgroundColor:"#f7f7f7", padding:14, borderRadius:12, marginBottom:12 },

cardHeader:{ flexDirection:"row", alignItems:"center", marginBottom:6 },

cardTimestamp:{ marginLeft:8, fontSize:12, color:"#6200EE", fontWeight:"bold" },

cardLabel:{ fontSize:14, color:"#333", marginBottom:2 },

noHistory:{ textAlign:"center", color:"#999", fontStyle:"italic", marginTop:30 }

});