import React, { useState } from 'react';
import { View, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { setBasicInfo } from '../src/redux/profileSlice';
import InputField from '../src/components/InputField';
import { useRouter } from 'expo-router';

export default function Step1Screen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const dispatch = useDispatch();
  const router = useRouter();

  const handleNext = () => {
    if (!fullName || !email || !age) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    dispatch(setBasicInfo({ fullName, email, age }));
    router.push('./Step2');
  };

  return (
    <View style={styles.container}>
      <InputField label="Full Name" value={fullName} onChangeText={setFullName} />
      <InputField label="Email" value={email} onChangeText={setEmail} />
      <InputField label="Age" value={age} onChangeText={setAge} />
      <Button title="Next" onPress={handleNext} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 20 } });
