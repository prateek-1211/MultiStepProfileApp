import React from 'react';
import { View, Text, Button, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../src/redux/store';
import { deleteProfile, editProfile } from '../src/redux/profileSlice';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const dispatch = useDispatch();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Button title="+ Add Profile" onPress={() => router.push('./Step1')} />
      <FlatList
        data={profiles}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.fullName}</Text>
            <Text>{item.email}</Text>
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => {
                  dispatch(editProfile(index));
                  router.push('./Step1');
                }}
              >
                <Text style={styles.edit}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => dispatch(deleteProfile(index))}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  card: { backgroundColor: '#f2f2f2', marginVertical: 10, padding: 15, borderRadius: 10 },
  name: { fontSize: 18, fontWeight: 'bold' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  edit: { color: 'blue' },
  delete: { color: 'red' },
});
