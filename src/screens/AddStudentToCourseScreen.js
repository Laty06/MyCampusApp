import React, { useEffect, useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { Button } from 'react-native-paper';
import { collection, getDocs, updateDoc, doc, arrayUnion } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function AddStudentToCourseScreen({ route, navigation }) {
  const { courseId } = route.params;
  const [students, setStudents] = useState([]);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const snapshot = await getDocs(collection(db, 'users'));

    const studentsOnly = snapshot.docs
      .filter(doc => doc.data().role === 'student')
      .map(doc => ({
        id: doc.id,
        email: doc.data().email,
      }));

    setStudents(studentsOnly);
  };

  const addStudent = async (studentId) => {
    await updateDoc(doc(db, 'courses', courseId), {
      students: arrayUnion(studentId),
    });

    alert('Étudiant ajouté au cours');
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
        Ajouter un étudiant
      </Text>

      <FlatList
        data={students}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 10 }}>
            <Text>{item.email}</Text>

            <Button
              mode="contained"
              onPress={() => addStudent(item.id)}
            >
              Ajouter
            </Button>
          </View>
        )}
      />
    </View>
  );
}
