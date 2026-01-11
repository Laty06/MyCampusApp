import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';
import InfoCard from '../components/InfoCard';
import { signOut } from 'firebase/auth';
import { auth } from '../services/firebase';
import Header from '../components/Header';

export default function AdminDashboard({ navigation }) {
  const [usersCount, setUsersCount] = useState(0);
  const [coursesCount, setCoursesCount] = useState(0);
  const [professorsCount, setProfessorsCount] = useState(0);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const usersSnap = await getDocs(collection(db, 'users'));
    const coursesSnap = await getDocs(collection(db, 'courses'));

    const users = usersSnap.docs.map(d => ({
  id: d.id,
  ...d.data(),
}));

    setUsersCount(users.length);
    setCoursesCount(coursesSnap.size);
    setProfessorsCount(users.filter(u => u.role === 'professor').length);
  };
  const handleLogout = async () => {
  await signOut(auth);
  navigation.replace('Login');
  };

  return (
    <>
    <Header title="Tableau de bord Admin" />
    <ScrollView style={styles.container}>
      <InfoCard
        title="Utilisateurs"
        content={`${usersCount} inscrits`}
        icon="account-group"
      />

      <InfoCard
        title="Professeurs"
        content={`${professorsCount} enseignants`}
        icon="school"
      />

      <InfoCard
        title="Cours"
        content={`${coursesCount} cours actifs`}
        icon="book-open"
      />

      <InfoCard
        title="Statistiques"
        content={`${usersCount} users • ${coursesCount} cours`}
        icon="chart-bar"
      />

      <Button
        mode="contained"
        style={styles.btn}
        onPress={() => navigation.navigate('ManageUsers')}
      >
        Gérer les utilisateurs
      </Button>

      <Button
        mode="outlined"
        style={styles.btn}
        onPress={() => navigation.navigate('ManageCourses')}
      >
        Gérer les cours
      </Button>
      <Button
        mode="outlined"
        style={{ marginTop: 10 }}
         onPress={handleLogout}
      >
        Déconnexion
      </Button>
    </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    marginBottom: 20,
    fontWeight: 'bold',
  },
  btn: {
    marginTop: 12,
  },
});
