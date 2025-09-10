import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function FormScreen({ navigation }) {
  const [student, setStudent] = useState({
    name: '',
    age: '',
    course: '',
    email: ''
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name:</Text>
      <TextInput
        style={styles.input}
        value={student.name}
        onChangeText={(text) => setStudent({ ...student, name: text })}
      />

      <Text style={styles.label}>Age:</Text>
      <TextInput
        style={styles.input}
        value={student.age}
        keyboardType="numeric"
        onChangeText={(text) => setStudent({ ...student, age: text })}
      />

      <Text style={styles.label}>Course:</Text>
      <TextInput
        style={styles.input}
        value={student.course}
        onChangeText={(text) => setStudent({ ...student, course: text })}
      />

      <Text style={styles.label}>Email:</Text>
      <TextInput
        style={styles.input}
        value={student.email}
        keyboardType="email-address"
        onChangeText={(text) => setStudent({ ...student, email: text })}
      />

      <Button
        title="Submit"
        onPress={() => navigation.navigate('Confirmation', { student })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 16, marginTop: 10 },
  input: { borderWidth: 1, padding: 8, marginTop: 5, borderRadius: 5 }
});