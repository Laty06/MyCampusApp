import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function CourseStudentsScreen({ route }) {
  const { courseId, courseName } = route.params;
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudentsWithGrades();
  }, []);

  const fetchStudentsWithGrades = async () => {
    // 🔹 Récupérer le cours
    const courseRef = doc(db, 'courses', courseId);
    const courseSnap = await getDoc(courseRef);
    const studentIds = courseSnap.data().students || [];

    if (studentIds.length === 0) return;

    // 🔹 Récupérer les utilisateurs étudiants
    const usersSnap = await getDocs(
      query(collection(db, 'users'), where('__name__', 'in', studentIds))
    );

    // 🔹 Récupérer les notes du cours
    const gradesSnap = await getDocs(
      query(
        collection(db, 'grades'),
        where('courseId', '==', courseId)
      )
    );

    const gradesMap = {};
    gradesSnap.docs.forEach(d => {
      gradesMap[d.data().studentId] = d.data().grade;
    });

    const result = usersSnap.docs.map(u => ({
      id: u.id,
      name: u.data().name || u.data().email,
      grade: gradesMap[u.id] ?? '—'
    }));

    setStudents(result);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Étudiants – {courseName}</Text>

      <FlatList
        data={students}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.grade}>Note : {item.grade}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2
  },
  name: { fontSize: 16, fontWeight: '600' },
  grade: { marginTop: 4, color: '#555' }
});
