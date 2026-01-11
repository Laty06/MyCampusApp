import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function SelectStudentScreen({ route, navigation }) {
  const { courseId } = route.params;
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const courseRef = doc(db, 'courses', courseId);
    const courseSnap = await getDoc(courseRef);

    if (courseSnap.exists()) {
      const studentIds = courseSnap.data().students || [];

      const list = studentIds.map(uid => ({
        id: uid,
      }));

      setStudents(list);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sélectionner un étudiant</Text>

      <FlatList
        data={students}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Text>Étudiant ID : {item.id}</Text>

            <Button
              mode="contained"
              onPress={() =>
                navigation.navigate('AddGradeScreen', {
                  studentId: item.id,
                  courseId,
                })
              }
            >
              Ajouter une note
            </Button>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { marginBottom: 12, padding: 12 },
});
