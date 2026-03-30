import React, { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { MaterialIcons } from "@expo/vector-icons";
import * as Animatable from "react-native-animatable";
import { SafeAreaView } from "react-native-safe-area-context";

interface BusinessEntry {
  id?: string;
  sales: number;
  expenses: number;
  stock: number;
  timestamp?: string;
}

interface DetailedAdvice {
  category: string;
  explanation: string;
  suggestion: string;
}

const formatCurrency = (num: number) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " FCFA";
};

function generateDetailedAdvice({ sales, expenses, stock }: BusinessEntry): DetailedAdvice[] {

  const advice: DetailedAdvice[] = [];
  const profit = sales - expenses;

  if (profit < 0)
    advice.push({
      category: "High Risk – Loss",
      explanation: `Loss of ${formatCurrency(Math.abs(profit))}`,
      suggestion: "Reduce expenses or increase sales immediately."
    });

  if (stock > 1000 && sales < 500000)
    advice.push({
      category: "High Risk – Overstock",
      explanation: `Stock is high (${stock} units) but sales are below 500k`,
      suggestion: "Promote products or manage inventory."
    });

  if (profit >= 0 && profit < 100000)
    advice.push({
      category: "Medium Risk – Low Profit",
      explanation: `Profit is low (${formatCurrency(profit)})`,
      suggestion: "Monitor expenses and increase sales."
    });

  if (profit >= 100000 && profit < 1000000)
    advice.push({
      category: "Low Risk – Stable",
      explanation: `Profit is stable (${formatCurrency(profit)})`,
      suggestion: "Operations are stable."
    });

  if (profit >= 1000000)
    advice.push({
      category: "Profit Opportunity",
      explanation: `Excellent profit (${formatCurrency(profit)})`,
      suggestion: "Consider reinvesting or expanding."
    });

  if (stock < 50)
    advice.push({
      category: "Stock Alert",
      explanation: `Stock is critical (${stock} units)`,
      suggestion: "Restock to meet demand."
    });

  if (sales < 100000)
    advice.push({
      category: "Sales Improvement",
      explanation: `Sales are low`,
      suggestion: "Launch marketing campaigns."
    });

  if (advice.length === 0)
    advice.push({
      category: "All Clear",
      explanation: "No risks detected",
      suggestion: "Business is running smoothly."
    });

  return advice;
}

export default function PredictionsScreen({ route, navigation }: any) {

  const entry = route.params?.entry as BusinessEntry;

  const [adviceList, setAdviceList] =
    useState<DetailedAdvice[]>([]);

  const [isSaving, setIsSaving] =
    useState(true);

  useEffect(() => {

    if (entry) {

      generateAdviceAndSave();

    } else {

      setIsSaving(false);

    }

  }, [entry]);

  const generateAdviceAndSave =
  async () => {

    try {

      const advice =
        generateDetailedAdvice(entry);

      setAdviceList(advice);

      const newEntry: BusinessEntry = {

        ...entry,

        id: Date.now().toString(),

        timestamp:
          new Date().toISOString(),

      };

      // USER-BASED STORAGE

      const email =
        await AsyncStorage.getItem(
          "currentUser"
        );

      if (!email || email === "guest") {

        setIsSaving(false);
        return;

      }

      const historyKey =
        `history_${email}`;

      const historyRaw =
        await AsyncStorage.getItem(
          historyKey
        );

      const history:
        BusinessEntry[] =
        historyRaw
          ? JSON.parse(historyRaw)
          : [];

      const updatedHistory = [

        newEntry,

        ...history

      ];

      const trimmedHistory =
        updatedHistory.slice(0, 20);

      await AsyncStorage.setItem(

        historyKey,

        JSON.stringify(
          trimmedHistory
        )

      );

      setIsSaving(false);

    } catch (e) {

      console.error(
        "Error saving history:",
        e
      );

      Alert.alert(
        "Error",
        "Failed to save prediction."
      );

      setIsSaving(false);

    }

  };

  const getIcon = (category: string) => {

    if (category.includes("High Risk"))
      return <MaterialIcons name="error" size={28} color="#FF3B30" />;

    if (category.includes("Medium Risk"))
      return <MaterialIcons name="warning" size={28} color="#FF9500" />;

    if (category.includes("Low Risk"))
      return <MaterialIcons name="check-circle" size={28} color="#4CAF50" />;

    if (category.includes("Profit Opportunity"))
      return <MaterialIcons name="trending-up" size={28} color="#6200EE" />;

    return <MaterialIcons name="lightbulb" size={28} color="#999" />;

  };

  if (!entry || isSaving) {

    return (

      <SafeAreaView style={styles.container}>

        <View style={styles.centered}>

          <ActivityIndicator
            size="large"
            color="#6200EE"
          />

          <Text style={{ marginTop: 10 }}>
            Saving prediction...
          </Text>

        </View>

      </SafeAreaView>

    );

  }

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView contentContainerStyle={styles.scroll}>

        <Animatable.Text
          animation="fadeInDown"
          style={styles.title}
        >

          Business Insights

        </Animatable.Text>

        <Animatable.View
          animation="fadeIn"
          delay={100}
          style={styles.infoBox}
        >

          <Text style={styles.label}>
            Sales:
            <Text style={styles.boldText}>
              {formatCurrency(entry.sales)}
            </Text>
          </Text>

          <Text style={styles.label}>
            Expenses:
            <Text style={styles.boldText}>
              {formatCurrency(entry.expenses)}
            </Text>
          </Text>

          <Text style={styles.label}>
            Stock:
            <Text style={styles.boldText}>
              {entry.stock} units
            </Text>
          </Text>

        </Animatable.View>

        {adviceList.map((a, i) => (

          <Animatable.View
            key={i}
            animation="fadeInUp"
            delay={i * 150}
            style={styles.adviceBox}
          >

            <View style={styles.adviceHeaderRow}>

              {getIcon(a.category)}

              <Text style={styles.adviceCategory}>
                {a.category}
              </Text>

            </View>

            <Text style={styles.explanation}>
              {a.explanation}
            </Text>

            <Text style={styles.suggestion}>
              {a.suggestion}
            </Text>

          </Animatable.View>

        ))}

        <MaterialIcons.Button
          name="arrow-back"
          backgroundColor="#6200EE"
          onPress={() =>
            navigation.navigate("Home")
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

centered:{ flex:1, justifyContent:"center", alignItems:"center" },

scroll:{ padding:20 },

title:{ fontSize:26, fontWeight:"bold", color:"#6200EE", marginBottom:20, textAlign:"center" },

infoBox:{ marginBottom:20, backgroundColor:"#f7f7f7", padding:15, borderRadius:12 },

label:{ fontSize:17, marginBottom:5 },

boldText:{ fontWeight:"bold" },

adviceBox:{ padding:14, backgroundColor:"#f9f9f9", borderRadius:12, marginBottom:12 },

adviceHeaderRow:{ flexDirection:"row", alignItems:"center", marginBottom:6 },

adviceCategory:{ fontSize:16, fontWeight:"bold", marginLeft:8 },

explanation:{ fontSize:14, marginLeft:36 },

suggestion:{ fontSize:14, fontWeight:"600", marginLeft:36 }

});