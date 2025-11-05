import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../src/redux/store';
import { saveProfile } from '../src/redux/profileSlice';
import { useRouter } from 'expo-router';

export default function Step3SummaryScreen() {
  const draft = useSelector((state: RootState) => state.profile.draft);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleSubmit = () => {
    dispatch(saveProfile());
    router.push('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Summary</Text>
      {Object.entries(draft).map(([key, value]) => (
        <Text key={key}>{`${key}: ${value}`}</Text>
      ))}
      <View style={styles.row}>
        <Button title="Edit" onPress={() => router.push('./Step1')} />
        <Button title="Submit" onPress={handleSubmit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
});
