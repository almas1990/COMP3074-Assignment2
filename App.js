import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { Alert, Keyboard, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const Drawer = createDrawerNavigator();
const STUDENT_NAME = 'Almas Sultana';
const STUDENT_ID = '101568934';

function MainScreen() {
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [result, setResult] = useState(null);

  function calculatePay() {
    const h = Number(hours.trim());
    const r = Number(hourlyRate.trim());
    const t = Number(taxRate.trim());
    if ([hours, hourlyRate, taxRate].some(v => !v.trim()) ||
        ![h, r, t].every(Number.isFinite) || h < 0 || r < 0 || t < 0 || t > 1) {
      setResult(null);
      Alert.alert('Invalid input', 'Enter non-negative hours and hourly rate, and a tax rate between 0 and 1 (e.g., 0.20 for 20%).');
      return;
    }
    const pay = Math.min(h, 40) * r;
    const overtimePay = Math.max(h - 40, 0) * r * 1.5;
    const totalPay = pay + overtimePay;
    const tax = pay * t; // Exact formula required by Assignment 2.
    setResult({ pay, overtimePay, totalPay, tax });
    Keyboard.dismiss();
  }

  const field = (label, value, setter, placeholder) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} keyboardType="decimal-pad" value={value}
        onChangeText={text => { setter(text); setResult(null); }}
        placeholder={placeholder} placeholderTextColor="#8390a3" />
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Pay Calculator</Text>
      <Text style={styles.subheading}>Enter your work details below.</Text>
      {field('Hours worked', hours, setHours, 'e.g., 45')}
      {field('Hourly rate ($)', hourlyRate, setHourlyRate, 'e.g., 20')}
      {field('Tax rate (decimal)', taxRate, setTaxRate, 'e.g., 0.20 for 20%')}
      <TouchableOpacity style={styles.button} onPress={calculatePay} accessibilityRole="button">
        <Text style={styles.buttonText}>Calculate Pay</Text>
      </TouchableOpacity>
      {result && (
        <View style={styles.results}>
          <Text style={styles.resultsHeading}>Calculation Results</Text>
          {[
            ['Pay', result.pay],
            ['Overtime pay', result.overtimePay],
            ['Total pay', result.totalPay],
            ['Tax', result.tax],
          ].map(([label, amount]) => (
            <View style={styles.resultRow} key={label}>
              <Text style={styles.resultLabel}>{label}</Text>
              <Text style={styles.resultAmount}>${amount.toFixed(2)}</Text>
            </View>
          ))}
        </View>
      )}
      <Text style={styles.note}>Overtime applies after 40 hours at 1.5× the hourly rate.</Text>
    </ScrollView>
  );
}

function AboutScreen({ navigation }) {
  return (
    <View style={styles.aboutContainer}>
      <Text style={styles.heading}>About</Text>
      <Text style={styles.aboutText}>Student: {STUDENT_NAME}</Text>
      <Text style={styles.aboutText}>Student ID: {STUDENT_ID}</Text>
      <Text style={styles.aboutText}>Course: COMP3074</Text>
      <Text style={styles.aboutText}>Assignment 2 – React Native Pay Calculator</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Main')}>
        <Text style={styles.buttonText}>Back to Main</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Drawer.Navigator initialRouteName="Main" screenOptions={{ headerStyle: { backgroundColor: '#193b70' }, headerTintColor: '#fff', drawerActiveTintColor: '#193b70' }}>
          <Drawer.Screen name="Main" component={MainScreen} options={{ title: 'Pay Calculator', drawerLabel: 'Main' }} />
          <Drawer.Screen name="About" component={AboutScreen} />
        </Drawer.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 22, backgroundColor: '#f5f7fb' },
  heading: { fontSize: 28, fontWeight: 'bold', color: '#193b70', marginBottom: 8 },
  subheading: { fontSize: 15, color: '#556273', marginBottom: 22 },
  field: { marginBottom: 16 },
  label: { fontSize: 15, fontWeight: '600', color: '#253247', marginBottom: 7 },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 10, backgroundColor: '#fff', padding: 13, fontSize: 16, color: '#14233a' },
  button: { backgroundColor: '#193b70', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  results: { backgroundColor: '#fff', padding: 18, borderRadius: 12, marginTop: 25, borderWidth: 1, borderColor: '#dce3ec' },
  resultsHeading: { fontSize: 20, fontWeight: 'bold', color: '#193b70', marginBottom: 12 },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eef1f5' },
  resultLabel: { fontSize: 15, color: '#334155' },
  resultAmount: { fontSize: 16, fontWeight: '600', color: '#193b70' },
  note: { color: '#64748b', fontSize: 13, marginTop: 18 },
  aboutContainer: { flex: 1, padding: 24, backgroundColor: '#f5f7fb' },
  aboutText: { fontSize: 17, color: '#253247', marginBottom: 14 },
});
