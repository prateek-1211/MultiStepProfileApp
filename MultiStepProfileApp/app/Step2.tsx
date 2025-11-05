import React, { useState } from 'react';
import { View, Button, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { setAddressInfo } from '../src/redux/profileSlice';
import InputField from '../src/components/InputField';
import { useRouter } from 'expo-router';

export default function Step2Screen() {
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [country, setCountry] = useState('');
  const dispatch = useDispatch();
  const router = useRouter();

  const handleNext = () => {
    if (!city || !stateName || !country) {
      Alert.alert('Error', 'All fields are required');
      return;
    }
    dispatch(setAddressInfo({ city, stateName, country }));
    router.push('./Step3');
  };

  return (
    <View style={styles.container}>
      <InputField label="City" value={city} onChangeText={setCity} />
      <InputField label="State" value={stateName} onChangeText={setStateName} />
      <InputField label="Country" value={country} onChangeText={setCountry} />
      <View style={styles.row}>
        <Button title="Back" onPress={() => router.back()} />
        <Button title="Next" onPress={handleNext} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
});
