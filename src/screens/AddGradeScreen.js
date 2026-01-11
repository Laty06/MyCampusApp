import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Card, Text } from 'react-native-paper';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function AddGradeScreen({ route, navigation }) {
  const { studentId, courseId } = route.params;
  const [grade, setGrade] = useState('');

  const handleSave = async () => {
    if (!grade) {
      alert('Veuillez entrer une note');
      return;
    }

    // 1️⃣ Enregistrer la note
    await addDoc(collection(db, 'grades'), {
      studentId,
      courseId,
      grade: Number(grade),
      createdAt: serverTimestamp(),
    });

    // 2️⃣ Envoyer notification
    await addDoc(collection(db, 'notifications'), {
      userId: studentId,
      message: 'Une nouvelle note a été ajoutée',
      createdAt: serverTimestamp(),
    });

    alert('Note enregistrée et notification envoyée');
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Text variant="headlineMedium">Ajouter une note</Text>

        <TextInput
          label="Note"
          keyboardType="numeric"
          value={grade}
          onChangeText={setGrade}
          style={styles.input}
        />

        <Button mode="contained" onPress={handleSave}>
          Enregistrer
        </Button>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    padding: 20,
  },
  input: {
    marginVertical: 12,
  },
});
