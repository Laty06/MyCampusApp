import React, { useEffect, useState, useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { AuthContext } from '../context/AuthContext';

export default function ManageCourses({ navigation }) {
  const { user, role } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const snapshot = await getDocs(collection(db, 'courses'));

    const data = snapshot.docs
      .map(d => ({ id: d.id, ...d.data() }))
      .filter(course =>
        role === 'admin' || course.professorId === user.uid
      );

    setCourses(data);
  };

  const deleteCourse = async (id) => {
    await deleteDoc(doc(db, 'courses', id));
    fetchCourses();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestion des cours</Text>

      <FlatList
        data={courses}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Text style={styles.courseName}>{item.name}</Text>

            <Button
              mode="contained"
              onPress={() =>
                navigation.navigate('SelectStudentScreen', {
                  courseId: item.id,
                })
              }
            >
              Ajouter une note
            </Button>
            <Button
              onPress={() =>
             navigation.navigate('AddStudentToCourseScreen', {
              courseId: item.id,
              })
              }
            >
              Ajouter étudiant
             </Button>
            <Button
           onPress={() =>
            navigation.navigate('CourseStudentsScreen', {
  courseId: item.id,
  courseName: item.name,
             })
            }
            >
              Voir étudiants
           </Button>
            {role === 'admin' && (
              <Button
                mode="outlined"
                textColor="red"
                style={{ marginTop: 8 }}
                onPress={() => deleteCourse(item.id)}
              >
                Supprimer
              </Button>
            )}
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
  courseName: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
});
