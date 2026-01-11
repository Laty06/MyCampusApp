import React, { useContext, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Card, Text } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import { createCourse } from '../services/courseService';


export default function CreateCourseScreen({ navigation }) {
  const { user, role } = useContext(AuthContext);
  const [name, setName] = useState('');

  if (role !== 'professor' && role !== 'admin') return null;

  const handleCreate = async () => {
    if (!name) return alert('Nom du cours requis');
  await createCourse(name, user.uid);
  alert('Cours créé');
  navigation.goBack();
   };


  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="headlineMedium">Créer un cours</Text>

        <TextInput
          label="Nom du cours"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <Button mode="contained" onPress={handleCreate}>
          Créer
        </Button>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  card: { padding: 20 },
  input: { marginVertical: 12 },
});
