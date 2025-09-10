import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { student } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirmation</Text>
      <Text>Name: {student.name}</Text>
      <Text>Age: {student.age}</Text>
      <Text>Course: {student.course}</Text>
      <Text>Email: {student.email}</Text>

      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, marginBottom: 20, fontWeight: 'bold' }
});
