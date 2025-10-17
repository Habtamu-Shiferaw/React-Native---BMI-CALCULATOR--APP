// Import necessary libraries
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
} from 'react-native';

export default function BMICalculatorApp() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBMI] = useState(null);
  const [category, setCategory] = useState('');

  // Function to calculate BMI
  const calculateBMI = () => {
    if (!weight || !height) {
        setBMI('Please insert weight and height to calculate your BMI.');
      return;
    }

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height) / 100; // Convert height to meters

    if (isNaN(weightNum) || isNaN(heightNum) || heightNum <= 0) {
      alert('Please enter valid weight and height.');
      return;
    }

    const bmiValue = weightNum / (heightNum * heightNum);
    setBMI(bmiValue.toFixed(2));

    // Determine BMI category
    if (bmiValue < 18.5) setCategory('Underweight');
    else if (bmiValue >= 18.5 && bmiValue < 24.9) setCategory('Normal weight');
    else if (bmiValue >= 25 && bmiValue < 29.9) setCategory('Overweight');
    else setCategory('Obesity');
  };

  // Function to clear input fields and results
  const clearInputs = () => {
    setWeight('');
    setHeight('');
    setBMI(null);
    setCategory('');
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <Text style={styles.title}>BMI Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="please insert your Weight (kg)"
        keyboardType="numeric"
        value={weight}
        onChangeText={setWeight}
      />

      <TextInput
        style={styles.input}
        placeholder="please enter your Height (cm)"
        keyboardType="numeric"
        value={height}
        onChangeText={setHeight}
      />

      <TouchableOpacity style={styles.button} onPress={calculateBMI}>
        <Text style={styles.buttonText}>Calculate</Text>
      </TouchableOpacity>

      {bmi && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>BMI: {bmi}</Text>
          <Text style={styles.resultText}>Category: {category}</Text>
        </View>
      )}

      <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={clearInputs}>
        <Text style={styles.buttonText}>Clear</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    width: '80%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  button: {
    width: '80%',
    height: 50,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  clearButton: {
    backgroundColor: '#6c757d',
  },
  resultContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    color: '#333',
    marginVertical: 5,
  },
});
